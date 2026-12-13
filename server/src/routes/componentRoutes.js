import express from 'express';
import { getComponents, getComponentBySlug, incrementCopyCount } from '../models/dataService.js';
import { copyRateLimiter } from '../middleware/security.js';

const router = express.Router();

/**
 * GET /api/components
 * Query params: category, search, tag, sort, page, limit
 */
router.get('/', async (req, res) => {
  try {
    const { category, search, tag, sort, page, limit } = req.query;
    const result = await getComponents({ category, search, tag, sort, page, limit });

    res.json({
      success: true,
      data: result.items,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
        hasMore: result.hasMore,
      },
    });
  } catch (error) {
    console.error('Error fetching components:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching components' });
  }
});

/**
 * GET /api/components/:slug
 * Fetch single component by slug or ID
 */
router.get('/:slug', async (req, res) => {
  try {
    const { slug } = req.params;
    if (!slug || !/^[a-zA-Z0-9_-]{1,100}$/.test(slug)) {
      return res.status(400).json({ success: false, message: 'Invalid component identifier' });
    }
    const component = await getComponentBySlug(slug);

    if (!component) {
      return res.status(404).json({ success: false, message: 'Component not found' });
    }

    res.json({ success: true, data: component });
  } catch (error) {
    console.error('Error fetching component:', error.message);
    res.status(500).json({ success: false, message: 'Server error while fetching component' });
  }
});

/**
 * PATCH /api/components/:id/copy
 * Increment anonymous copy count (rate-limited & validated)
 */
router.patch('/:id/copy', copyRateLimiter, async (req, res) => {
  try {
    const { id } = req.params;
    if (!id || !/^[a-zA-Z0-9_-]{1,100}$/.test(id)) {
      return res.status(400).json({ success: false, message: 'Invalid component identifier' });
    }
    const count = await incrementCopyCount(id);
    if (count === null) {
      return res.status(404).json({ success: false, message: 'Component not found' });
    }

    res.json({
      success: true,
      message: 'Copy count incremented successfully',
      copyCount: count,
    });
  } catch (error) {
    console.error('Error updating copy count:', error.message);
    res.status(500).json({ success: false, message: 'Server error updating copy count' });
  }
});

export default router;

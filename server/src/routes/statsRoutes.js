import express from 'express';
import { getStats, getPopularTags } from '../models/dataService.js';

const router = express.Router();

/**
 * GET /api/stats
 * Returns totals and breakdown per category
 */
router.get('/stats', async (req, res) => {
  try {
    const stats = await getStats();
    res.json({
      success: true,
      ...stats,
    });
  } catch (error) {
    console.error('Error calculating stats:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving stats', error: error.message });
  }
});

/**
 * GET /api/tags
 * Returns list of popular tags with counts
 */
router.get('/tags', async (req, res) => {
  try {
    const tags = await getPopularTags();
    res.json({
      success: true,
      tags,
    });
  } catch (error) {
    console.error('Error fetching tags:', error);
    res.status(500).json({ success: false, message: 'Server error retrieving tags', error: error.message });
  }
});

export default router;

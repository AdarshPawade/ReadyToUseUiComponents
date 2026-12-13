import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import Component from './Component.js';
import { escapeRegex } from '../middleware/security.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const jsonFilePath = path.resolve(__dirname, '../../data/components.json');

const ALLOWED_CATEGORIES = new Set([
  'buttons',
  'loaders',
  'animations',
  'forms',
  'cards',
  'inputs',
  'navigation',
]);

// In-memory cache loaded from JSON if DB is not active
let memoryComponents = [];

function loadMemoryData() {
  if (fs.existsSync(jsonFilePath)) {
    try {
      const raw = fs.readFileSync(jsonFilePath, 'utf-8');
      memoryComponents = JSON.parse(raw);
    } catch (err) {
      console.warn('Failed to parse components.json:', err.message);
    }
  }
}

loadMemoryData();

export const isDbConnected = () => {
  return mongoose.connection.readyState === 1;
};

export const getComponents = async ({ category, tag, search, sort = 'copies', page = 1, limit = 24 }) => {
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 24));
  const skip = (pageNum - 1) * limitNum;

  const safeCategory =
    typeof category === 'string' && ALLOWED_CATEGORIES.has(category.toLowerCase())
      ? category.toLowerCase()
      : null;

  const safeTag =
    typeof tag === 'string' && tag.trim()
      ? tag.trim().slice(0, 50)
      : null;

  const safeSearch =
    typeof search === 'string' && search.trim()
      ? search.trim().slice(0, 100)
      : null;

  if (isDbConnected()) {
    try {
      const query = {};
      if (safeCategory) {
        query.category = safeCategory;
      }
      if (safeTag) {
        const escapedTag = escapeRegex(safeTag);
        query.tags = { $in: [new RegExp(`^${escapedTag}$`, 'i')] };
      }
      if (safeSearch) {
        const escapedSearch = escapeRegex(safeSearch);
        const searchRegex = new RegExp(escapedSearch, 'i');
        query.$or = [
          { title: searchRegex },
          { description: searchRegex },
          { tags: { $in: [searchRegex] } },
          { category: searchRegex },
        ];
      }

      let sortOptions = { copyCount: -1, createdAt: -1 };
      if (sort === 'newest') sortOptions = { createdAt: -1 };
      else if (sort === 'az') sortOptions = { title: 1 };
      else if (sort === 'copies') sortOptions = { copyCount: -1, createdAt: -1 };

      const [items, total] = await Promise.all([
        Component.find(query).sort(sortOptions).skip(skip).limit(limitNum).lean(),
        Component.countDocuments(query),
      ]);

      if (total > 0 || safeCategory || safeTag || safeSearch) {
        return {
          items,
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
          hasMore: pageNum < Math.ceil(total / limitNum),
        };
      }
    } catch (err) {
      console.warn('Mongoose query failed, falling back to memory data:', err.message);
    }
  }

  // Fallback to in-memory JSON data
  if (memoryComponents.length === 0) {
    loadMemoryData();
  }

  let filtered = [...memoryComponents];

  if (safeCategory) {
    filtered = filtered.filter((c) => c.category === safeCategory);
  }

  if (safeTag) {
    const targetTag = safeTag.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        Array.isArray(c.tags) &&
        c.tags.some((t) => t.toLowerCase() === targetTag)
    );
  }

  if (safeSearch) {
    const s = safeSearch.toLowerCase();
    filtered = filtered.filter(
      (c) =>
        (c.title && c.title.toLowerCase().includes(s)) ||
        (c.description && c.description.toLowerCase().includes(s)) ||
        (Array.isArray(c.tags) && c.tags.some((t) => t.toLowerCase().includes(s))) ||
        (c.category && c.category.toLowerCase().includes(s))
    );
  }

  if (sort === 'newest') {
    filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  } else if (sort === 'az') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else {
    filtered.sort((a, b) => (b.copyCount || 0) - (a.copyCount || 0));
  }

  const total = filtered.length;
  const paginated = filtered.slice(skip, skip + limitNum);
  const totalPages = Math.ceil(total / limitNum);

  return {
    items: paginated,
    total,
    page: pageNum,
    limit: limitNum,
    totalPages,
    hasMore: pageNum < totalPages,
  };
};

export const getComponentBySlug = async (slug) => {
  const target = String(slug).toLowerCase();
  if (isDbConnected()) {
    try {
      const doc = await Component.findOne({ slug: target }).lean();
      if (doc) return doc;
    } catch (err) {
      console.warn('Mongoose lookup failed, trying fallback:', err.message);
    }
  }

  if (memoryComponents.length === 0) loadMemoryData();
  return memoryComponents.find((c) => c.slug?.toLowerCase() === target || c._id === target) || null;
};

export const incrementCopyCount = async (idOrSlug) => {
  let count = null;

  if (isDbConnected()) {
    try {
      const query = idOrSlug.match(/^[0-9a-fA-F]{24}$/) ? { _id: idOrSlug } : { slug: idOrSlug };
      const doc = await Component.findOneAndUpdate(query, { $inc: { copyCount: 1 } }, { new: true });
      if (doc) count = doc.copyCount;
    } catch (err) {
      console.warn('Failed to increment in Mongo:', err.message);
    }
  }

  if (memoryComponents.length === 0) loadMemoryData();
  const item = memoryComponents.find((c) => c._id === idOrSlug || c.slug === idOrSlug);
  if (item) {
    item.copyCount = (item.copyCount || 0) + 1;
    count = count ?? item.copyCount;
    try {
      fs.writeFileSync(jsonFilePath, JSON.stringify(memoryComponents, null, 2), 'utf-8');
    } catch (e) {
      // Ignore disk write error in read-only environments
    }
  }

  return count;
};

export const getStats = async () => {
  if (isDbConnected()) {
    try {
      const [countsByCategory, totalComponents, totalCopies] = await Promise.all([
        Component.aggregate([
          { $group: { _id: '$category', count: { $sum: 1 }, copies: { $sum: '$copyCount' } } },
        ]),
        Component.countDocuments(),
        Component.aggregate([
          { $group: { _id: null, totalCopies: { $sum: '$copyCount' } } },
        ]),
      ]);

      if (totalComponents > 0) {
        const categories = {
          buttons: 0,
          loaders: 0,
          animations: 0,
          forms: 0,
          cards: 0,
          inputs: 0,
          navigation: 0,
        };
        countsByCategory.forEach((item) => {
          if (item._id && Object.prototype.hasOwnProperty.call(categories, item._id)) {
            categories[item._id] = item.count;
          }
        });
        return {
          total: totalComponents,
          totalCopies: totalCopies[0]?.totalCopies || 0,
          categories,
        };
      }
    } catch (err) {
      console.warn('Mongo stats aggregate failed, falling back:', err.message);
    }
  }

  if (memoryComponents.length === 0) loadMemoryData();
  const categories = {
    buttons: 0,
    loaders: 0,
    animations: 0,
    forms: 0,
    cards: 0,
    inputs: 0,
    navigation: 0,
  };

  let totalCopies = 0;
  memoryComponents.forEach((c) => {
    if (c.category && Object.prototype.hasOwnProperty.call(categories, c.category)) {
      categories[c.category]++;
    }
    totalCopies += c.copyCount || 0;
  });

  return {
    total: memoryComponents.length,
    totalCopies,
    categories,
  };
};

export const getPopularTags = async () => {
  if (isDbConnected()) {
    try {
      const tags = await Component.aggregate([
        { $unwind: '$tags' },
        { $group: { _id: '$tags', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 40 },
        { $project: { _id: 0, tag: '$_id', count: 1 } },
      ]);
      if (tags.length > 0) return tags;
    } catch (err) {
      // fallback
    }
  }

  if (memoryComponents.length === 0) loadMemoryData();
  const tagCounts = {};
  memoryComponents.forEach((c) => {
    (c.tags || []).forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1;
    });
  });

  return Object.entries(tagCounts)
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 40);
};

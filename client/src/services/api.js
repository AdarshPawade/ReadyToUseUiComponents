const API_BASE = '/api';

export const fetchComponents = async ({ category, search, tag, sort = 'copies', page = 1, limit = 24 }) => {
  const params = new URLSearchParams();
  if (category && category !== 'all') params.append('category', category);
  if (search) params.append('search', search);
  if (tag) params.append('tag', tag);
  if (sort) params.append('sort', sort);
  if (page) params.append('page', page.toString());
  if (limit) params.append('limit', limit.toString());

  const response = await fetch(`${API_BASE}/components?${params.toString()}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch components: ${response.statusText}`);
  }
  return response.json();
};

export const fetchComponentBySlug = async (slug) => {
  const response = await fetch(`${API_BASE}/components/${slug}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch component: ${response.statusText}`);
  }
  return response.json();
};

export const incrementComponentCopy = async (idOrSlug) => {
  try {
    const response = await fetch(`${API_BASE}/components/${idOrSlug}/copy`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.json();
  } catch (err) {
    console.warn('Could not increment copy count on server:', err);
    return { success: false };
  }
};

export const fetchStats = async () => {
  const response = await fetch(`${API_BASE}/stats`);
  if (!response.ok) {
    throw new Error(`Failed to fetch stats: ${response.statusText}`);
  }
  return response.json();
};

export const fetchTags = async () => {
  const response = await fetch(`${API_BASE}/tags`);
  if (!response.ok) {
    throw new Error(`Failed to fetch tags: ${response.statusText}`);
  }
  return response.json();
};

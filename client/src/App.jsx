import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  useInfiniteQuery,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  ArrowDown,
  ArrowUpDown,
  Filter,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  fetchComponents,
  fetchStats,
  fetchTags,
  incrementComponentCopy,
} from './services/api';
import { usePreferencesStore } from './store/usePreferencesStore';
import Navbar from './components/Navbar';
import CategorySidebar, { CATEGORY_ITEMS } from './components/CategorySidebar';
import ComponentCard from './components/ComponentCard';
import CodePlaygroundModal from './components/CodePlaygroundModal';
import BookmarksDrawer from './components/BookmarksDrawer';
import Toast from './components/Toast';

function readUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  return {
    category: params.get('category') || 'all',
    tag: params.get('tag') || '',
    search: params.get('search') || '',
    sort: params.get('sort') || 'copies',
  };
}

export default function App() {
  const queryClient = useQueryClient();
  const { appTheme } = usePreferencesStore();
  const initialFilters = useRef(readUrlFilters());

  const [selectedCategory, setSelectedCategory] = useState(
    initialFilters.current.category
  );
  const [selectedTag, setSelectedTag] = useState(initialFilters.current.tag);
  const [searchInput, setSearchInput] = useState(initialFilters.current.search);
  const [debouncedSearch, setDebouncedSearch] = useState(
    initialFilters.current.search
  );
  const [sortBy, setSortBy] = useState(initialFilters.current.sort);

  const [activeComponent, setActiveComponent] = useState(null);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const loadMoreRef = useRef(null);
  const gridTopRef = useRef(null);

  // Sync Dark (Primary) / Light (Secondary) class onto root HTML element
  useEffect(() => {
    const root = document.documentElement;
    if (appTheme === 'light') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  }, [appTheme]);

  // Sync URL query params so tag & category redirects work cleanly and are shareable
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory && selectedCategory !== 'all') {
      params.set('category', selectedCategory);
    }
    if (selectedTag) {
      params.set('tag', selectedTag);
    }
    if (debouncedSearch) {
      params.set('search', debouncedSearch);
    }
    if (sortBy && sortBy !== 'copies') {
      params.set('sort', sortBy);
    }
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
  }, [selectedCategory, selectedTag, debouncedSearch, sortBy]);

  // Support browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = readUrlFilters();
      setSelectedCategory(next.category);
      setSelectedTag(next.tag);
      setSearchInput(next.search);
      setDebouncedSearch(next.search);
      setSortBy(next.sort);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 220);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 2600);
  }, []);

  // Tag redirect handler: clears conflicting category so clicking any tag always shows matching results
  const handleSelectTagRedirect = useCallback((tag) => {
    setSelectedTag(tag);
    if (tag) {
      setSelectedCategory('all');
    }
    setActiveComponent(null);
    gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const { data: statsData } = useQuery({
    queryKey: ['stats'],
    queryFn: fetchStats,
  });

  const { data: tagsData } = useQuery({
    queryKey: ['tags'],
    queryFn: fetchTags,
  });

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery({
    queryKey: [
      'components',
      selectedCategory,
      selectedTag,
      debouncedSearch,
      sortBy,
    ],
    queryFn: ({ pageParam = 1 }) =>
      fetchComponents({
        category: selectedCategory,
        tag: selectedTag,
        search: debouncedSearch,
        sort: sortBy,
        page: pageParam,
        limit: 24,
      }),
    getNextPageParam: (lastPage) => {
      if (lastPage?.pagination?.hasMore) {
        return lastPage.pagination.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  });

  useEffect(() => {
    const sentinel = loadMoreRef.current;
    if (!sentinel || !hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: '300px' }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleCopyComponent = useCallback(
    async (component, codeString) => {
      try {
        await navigator.clipboard.writeText(codeString || '');
        showToast(`Copied "${component.title}" to clipboard!`);

        const targetId = component._id || component.slug;
        const res = await incrementComponentCopy(targetId);
        if (res?.success) {
          queryClient.invalidateQueries({ queryKey: ['components'] });
          if (activeComponent?.slug === component.slug) {
            setActiveComponent((prev) =>
              prev ? { ...prev, copyCount: res.copyCount } : prev
            );
          }
        }
      } catch (err) {
        showToast('Unable to copy automatically — please copy from code panel.', 'info');
      }
    },
    [queryClient, activeComponent, showToast]
  );

  const components =
    data?.pages?.flatMap((page) => page?.data || []) || [];
  const totalMatching = data?.pages?.[0]?.pagination?.total ?? 0;

  const currentCategoryLabel =
    CATEGORY_ITEMS.find((c) => c.id === selectedCategory)?.label ||
    'Components';

  const clearFilters = () => {
    setSelectedCategory('all');
    setSelectedTag('');
    setSearchInput('');
    setDebouncedSearch('');
  };

  return (
    <div className="min-h-screen bg-page text-ink flex flex-col transition-colors">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.12),transparent_65%)] z-0" />

      <Navbar
        searchQuery={searchInput}
        onSearchChange={setSearchInput}
        totalCount={statsData?.total || 0}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        onResetHome={clearFilters}
      />

      <main className="relative z-10 flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Hero / Intro Strip */}
        <div className="mb-6 sm:mb-8 rounded-2xl border border-subtle bg-gradient-to-r from-indigo-500/10 via-card to-cyan-500/10 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-[11px] font-semibold text-brand-fg">
                <Sparkles className="w-3 h-3" />
                Zero-Auth • Gen-Z &amp; Modern UI Primitives
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-semibold text-semantic-success">
                <ShieldCheck className="w-3 h-3" />
                Sandboxed &amp; CSP Hardened
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink">
              Ship stunning UI components in seconds.
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-1 max-w-2xl">
              Browse {statsData?.total || 525}+ isolated buttons, loaders, Bento grids, AI prompts, forms, and navbars.
              Inspect in Dark/Light/Custom canvases and copy React + Tailwind or pure HTML/CSS instantly.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-card border border-subtle text-center">
              <div className="text-lg font-bold font-mono text-ink">
                {statsData?.total || 525}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted">
                Components
              </div>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-card border border-subtle text-center">
              <div className="text-lg font-bold font-mono text-brand-fg">
                {(statsData?.totalCopies || 0).toLocaleString()}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-muted">
                Total Copies
              </div>
            </div>
          </div>
        </div>

        {/* Layout: Sidebar + Grid */}
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          <CategorySidebar
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              gridTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            selectedTag={selectedTag}
            onSelectTag={handleSelectTagRedirect}
            stats={statsData}
            popularTags={tagsData?.tags || []}
          />

          <section ref={gridTopRef} className="flex-1 min-w-0 scroll-mt-20">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-subtle">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-base font-bold text-ink">
                  {selectedTag ? `#${selectedTag}` : currentCategoryLabel}
                </h2>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono bg-elevated border border-subtle text-muted">
                  {totalMatching}
                </span>

                {selectedTag && (
                  <button
                    onClick={() => setSelectedTag('')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-cyan-500/15 border border-cyan-500/35 text-brand-accentFg hover:bg-cyan-500/25 transition-colors"
                  >
                    <span>Tag: #{selectedTag}</span>
                    <X className="w-3 h-3" />
                  </button>
                )}

                {debouncedSearch && (
                  <button
                    onClick={() => setSearchInput('')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-indigo-500/15 border border-indigo-500/35 text-brand-fg hover:bg-indigo-500/25 transition-colors"
                  >
                    <span>&ldquo;{debouncedSearch}&rdquo;</span>
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-muted" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-subtle bg-card px-3 py-1.5 text-xs font-medium text-ink focus:border-brand-primary focus:outline-none cursor-pointer"
                >
                  <option value="copies">Most Copied</option>
                  <option value="newest">Newest First</option>
                  <option value="az">Alphabetical (A–Z)</option>
                </select>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {[...Array(9)].map((_, idx) => (
                  <div
                    key={idx}
                    className="h-72 rounded-2xl border border-subtle bg-card animate-pulse"
                  />
                ))}
              </div>
            ) : isError ? (
              <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-8 text-center">
                <p className="text-sm font-semibold text-semantic-error">
                  Unable to load components: {error?.message}
                </p>
                <button
                  onClick={() => refetch()}
                  className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Retry Request
                </button>
              </div>
            ) : components.length === 0 ? (
              <div className="rounded-2xl border border-subtle bg-card p-12 text-center">
                <Filter className="w-8 h-8 text-muted mx-auto mb-3" />
                <h3 className="text-base font-semibold text-ink">
                  No matching components found
                </h3>
                <p className="text-xs text-muted mt-1 max-w-md mx-auto">
                  Try clearing your search query or switching to another category or tag.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-4 px-4 py-2 rounded-xl bg-brand-primary hover:bg-brand-hover text-xs font-semibold text-white transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                  {components.map((component) => (
                    <ComponentCard
                      key={component.slug}
                      component={component}
                      onInspect={setActiveComponent}
                      onCopy={handleCopyComponent}
                      onTagClick={handleSelectTagRedirect}
                    />
                  ))}
                </div>

                <div
                  ref={loadMoreRef}
                  className="mt-10 flex flex-col items-center justify-center py-4"
                >
                  {isFetchingNextPage ? (
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <Loader2 className="w-4 h-4 animate-spin text-brand-fg" />
                      <span>Loading more components...</span>
                    </div>
                  ) : hasNextPage ? (
                    <button
                      onClick={() => fetchNextPage()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-subtle bg-card hover:bg-elevated hover:border-brand-primary/40 text-xs font-semibold text-ink transition-all"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                      Load More Components
                    </button>
                  ) : (
                    <p className="text-xs text-muted font-mono">
                      Showing all {components.length} matching components
                    </p>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      <CodePlaygroundModal
        component={activeComponent}
        onClose={() => setActiveComponent(null)}
        onCopy={handleCopyComponent}
        onTagClick={handleSelectTagRedirect}
      />

      <BookmarksDrawer
        isOpen={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        onInspect={setActiveComponent}
        onCopy={handleCopyComponent}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

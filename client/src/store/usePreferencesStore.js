import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const usePreferencesStore = create(
  persist(
    (set, get) => ({
      appTheme: 'dark', // 'dark' (primary) | 'light' (secondary)
      preferredFramework: 'reactTailwind', // 'reactTailwind' | 'htmlCss'
      globalPreviewBg: 'dark', // 'dark' | 'light' | 'checkerboard'
      bookmarks: [],

      setAppTheme: (theme) => set({ appTheme: theme === 'light' ? 'light' : 'dark' }),
      toggleAppTheme: () =>
        set((state) => ({ appTheme: state.appTheme === 'dark' ? 'light' : 'dark' })),
      setPreferredFramework: (framework) => set({ preferredFramework: framework }),
      setGlobalPreviewBg: (bg) => set({ globalPreviewBg: bg }),

      toggleBookmark: (component) => {
        const current = get().bookmarks;
        const exists = current.some((b) => b.slug === component.slug);
        if (exists) {
          set({ bookmarks: current.filter((b) => b.slug !== component.slug) });
          return false;
        } else {
          set({ bookmarks: [component, ...current] });
          return true;
        }
      },

      isBookmarked: (slug) => {
        return get().bookmarks.some((b) => b.slug === slug);
      },

      clearBookmarks: () => set({ bookmarks: [] }),
    }),
    {
      name: 'readyui-preferences-v1',
    }
  )
);

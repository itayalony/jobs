import { ThemeStore, getInitialThemeMode, THEME_MODE_STORAGE_KEY } from './ThemeStore';

const mockMatchMedia = (prefersDark: boolean) => {
    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        configurable: true,
        value: (query: string) => ({
            matches: prefersDark && query === '(prefers-color-scheme: dark)',
            media: query,
            addListener: () => {},
            removeListener: () => {}
        })
    });
};

describe('ThemeStore', () => {
    beforeEach(() => {
        window.localStorage.clear();
        mockMatchMedia(false);
    });

    it('defaults to light mode without a saved choice or OS preference', () => {
        expect(getInitialThemeMode()).toBe('light');
        expect(new ThemeStore().mode).toBe('light');
    });

    it('follows the OS dark preference on first visit', () => {
        mockMatchMedia(true);
        expect(new ThemeStore().mode).toBe('dark');
    });

    it('prefers the saved choice over the OS preference', () => {
        mockMatchMedia(true);
        window.localStorage.setItem(THEME_MODE_STORAGE_KEY, 'light');
        expect(new ThemeStore().mode).toBe('light');
    });

    it('ignores invalid saved values', () => {
        window.localStorage.setItem(THEME_MODE_STORAGE_KEY, 'purple');
        expect(new ThemeStore().mode).toBe('light');
    });

    it('toggles the mode and saves it', () => {
        const store = new ThemeStore();
        store.toggleMode();
        expect(store.mode).toBe('dark');
        expect(store.isDarkMode).toBe(true);
        expect(window.localStorage.getItem(THEME_MODE_STORAGE_KEY)).toBe('dark');

        store.toggleMode();
        expect(store.mode).toBe('light');
        expect(window.localStorage.getItem(THEME_MODE_STORAGE_KEY)).toBe('light');
    });
});

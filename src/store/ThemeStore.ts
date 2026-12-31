import { observable, decorate, action, computed } from 'mobx';

export type ThemeMode = 'light' | 'dark';

export const THEME_MODE_STORAGE_KEY = 'themeMode';

const isThemeMode = (value: any): value is ThemeMode => value === 'light' || value === 'dark';

export const getInitialThemeMode = (): ThemeMode => {
    try {
        const savedMode = window.localStorage.getItem(THEME_MODE_STORAGE_KEY);
        if (isThemeMode(savedMode)) {
            return savedMode;
        }
    } catch (error) {
        // localStorage may be unavailable (private mode etc.), fall back to OS preference
    }

    if (typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
    }

    return 'light';
};

export class ThemeStore {
    mode: ThemeMode = getInitialThemeMode();

    get isDarkMode(): boolean {
        return this.mode === 'dark';
    }

    setMode = (mode: ThemeMode): void => {
        this.mode = mode;
        try {
            window.localStorage.setItem(THEME_MODE_STORAGE_KEY, mode);
        } catch (error) {
            // Ignore persistence errors, the mode still changes for this session
        }
    }

    toggleMode = (): void => {
        this.setMode(this.isDarkMode ? 'light' : 'dark');
    }
}

decorate(ThemeStore, {
    mode: observable,
    isDarkMode: computed,
    setMode: action,
    toggleMode: action
});

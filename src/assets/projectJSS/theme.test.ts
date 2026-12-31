import { buildTheme, cardBackground, mainTextColor } from './theme';
import { DARK_TEXT_COLOR, TEXT_AND_ICONS_ADS_BACKGROUND_COLOR, DARK_MODE_TEXT,
         DARK_BACKGROUND, DARK_MODE_CARD_BACKGROUND, THEME_COLOR } from './Colors';

describe('buildTheme', () => {
    it('keeps the original light theme colors', () => {
        const theme = buildTheme('light');
        expect(theme.palette.type).toBe('light');
        expect(theme.direction).toBe('rtl');
        expect((theme.typography.body1 as any).color).toBe(DARK_TEXT_COLOR);
        expect(mainTextColor(theme)).toBe(DARK_TEXT_COLOR);
        expect(cardBackground(theme)).toBe(TEXT_AND_ICONS_ADS_BACKGROUND_COLOR);
        expect((theme.overrides as any).MuiSelect.select.backgroundColor).toBe(TEXT_AND_ICONS_ADS_BACKGROUND_COLOR);
    });

    it('uses a dark palette with readable text in dark mode', () => {
        const theme = buildTheme('dark');
        expect(theme.palette.type).toBe('dark');
        expect(theme.direction).toBe('rtl');
        expect(theme.palette.background.default).toBe(DARK_BACKGROUND);
        expect(theme.palette.text.primary).toBe(DARK_MODE_TEXT);
        expect(theme.palette.primary.main).toBe(THEME_COLOR);
        expect((theme.typography.body1 as any).color).toBe(DARK_MODE_TEXT);
        expect(mainTextColor(theme)).toBe(DARK_MODE_TEXT);
        expect(cardBackground(theme)).toBe(DARK_MODE_CARD_BACKGROUND);
        expect((theme.overrides as any).MuiSelect.select.backgroundColor).toBe(DARK_MODE_CARD_BACKGROUND);
    });

    it('keeps the Hebrew locale', () => {
        const theme = buildTheme('dark');
        expect((theme.props as any).MuiTablePagination.labelRowsPerPage).toBeDefined();
    });
});

import createMuiTheme from '@material-ui/core/styles/createMuiTheme';
import { Theme } from '@material-ui/core/styles';
import { heIL } from '@material-ui/core/locale';

import { THEME_COLOR, DARK_TEXT_COLOR, BOX_SHADOW, TEXT_AND_ICONS_ADS_BACKGROUND_COLOR,
         TOOLTIP_OR_SCROLLER_COLOR, DARK_BACKGROUND, DARK_PAPER, DARK_MODE_TEXT,
         DARK_MODE_SECONDARY_TEXT, DARK_MODE_CARD_BACKGROUND, DARK_MODE_SHADOW_COLOR,
         DARK_MODE_BORDER_COLOR } from './Colors';
import { ASSISTANT_FONT, ITALIC_FONT } from './Fonts';
import { ThemeMode } from '../../store/ThemeStore';

const MINI_TEXT_INPUT_PADDING = '1ch';

export const isDarkTheme = (theme: Theme): boolean => theme.palette.type === 'dark';

// Picks the light or dark value of a color according to the theme mode.
// Light values are the original project colors, so light mode stays as it was.
export const byMode = <T>(theme: Theme, light: T, dark: T): T => isDarkTheme(theme) ? dark : light;

// Background of ads cards, selects and inputs (#F8F9FC in light mode)
export const cardBackground = (theme: Theme): string =>
    byMode(theme, TEXT_AND_ICONS_ADS_BACKGROUND_COLOR, DARK_MODE_CARD_BACKGROUND);

// Main text color of ads and headlines (#595959 in light mode)
export const mainTextColor = (theme: Theme): string =>
    byMode(theme, DARK_TEXT_COLOR, DARK_MODE_TEXT);

// Secondary details of ads, like location and candidates (#a59e9e in light mode)
export const secondaryTextColor = (theme: Theme): string =>
    byMode(theme, '#a59e9e', DARK_MODE_SECONDARY_TEXT);

// Descriptions in the personal zone (#686868 in light mode)
export const contentTextColor = (theme: Theme): string =>
    byMode(theme, '#686868', DARK_MODE_SECONDARY_TEXT);

// Shadow around ads cards and search bars (#bbbbbb in light mode)
export const cardShadowColor = (theme: Theme): string =>
    byMode(theme, '#bbbbbb', DARK_MODE_SHADOW_COLOR);

// Borders of steppers and dividers (#d6d6d6 in light mode)
export const borderColor = (theme: Theme): string =>
    byMode(theme, '#d6d6d6', DARK_MODE_BORDER_COLOR);

// Background of white buttons (#FFFFFF in light mode)
export const lightButtonBackground = (theme: Theme): string =>
    byMode(theme, '#FFFFFF', DARK_PAPER);

export const buildTheme = (mode: ThemeMode): Theme => {
    const isDark = mode === 'dark';
    const inputBackground = isDark ? DARK_MODE_CARD_BACKGROUND : TEXT_AND_ICONS_ADS_BACKGROUND_COLOR;

    const palette: any = {
        type: mode,
        background: isDark
            ? { default: DARK_BACKGROUND, paper: DARK_PAPER }
            : { default: '#FFFFFF', paper: '#FFFFFF' }
    };
    if (isDark) {
        // Light mode keeps the Material default primary, so focus colors etc. stay as they were
        palette.primary = {
            main: THEME_COLOR
        };
        palette.text = {
            primary: DARK_MODE_TEXT,
            secondary: DARK_MODE_SECONDARY_TEXT
        };
    }

    // Typed as any: the project uses a few custom keys and @material-ui/pickers overrides
    const options: any = {
        direction: 'rtl',
        palette,
        textArea: {
            "&::placeholder": {
                fontStyle: ITALIC_FONT
            }
        },
        typography: {
            fontFamily: ASSISTANT_FONT,
            body1: {
                fontWeight: "900",
                color: isDark ? DARK_MODE_TEXT : DARK_TEXT_COLOR
            }
        },
        fontFamily: ASSISTANT_FONT,
        span: {
            fontFamily: ASSISTANT_FONT,
            color: 'red'
        },
        overrides: {
            MuiTypography: {
                root: {
                    fontStyle: ASSISTANT_FONT
                }
            },
            MuiTooltip: {
                tooltip: {
                    backgroundColor: TOOLTIP_OR_SCROLLER_COLOR,
                    color: 'white',
                    fontSize: "100%"
                }
            },
            MuiPickersYear: {
                yearSelected: {
                    color: THEME_COLOR,
                },
            },
            MuiPickersToolbar: {
                toolbar: {
                    backgroundColor: THEME_COLOR
                },
            },
            MuiPickersCalendarHeader: {
                switchHeader: {
                    backgroundColor: THEME_COLOR
                }
            },
            MuiPickersMonth: {
                monthSelected: {
                    color: THEME_COLOR,
                },
            },
            MuiInput: {
                input: {
                    "&::placeholder": {
                        fontStyle: ITALIC_FONT
                    },
                },
                formControl: {
                    "label + &": {
                        marginTop: 'auto'
                    }
                }
            },
            MuiInputLabel: {
                formControl: {
                    left: "unset"
                },
                root: {
                    fontWeight: "bold"
                },
                shrink: {
                    transformOrigin: 'top right'
                }
            },
            MuiButton: {
                contained: {
                    ...BOX_SHADOW,
                    '&:hover': {
                        ...BOX_SHADOW
                    },
                    '&:focus': {
                        ...BOX_SHADOW
                    }
                },
                startIcon: {
                    marginLeft: 0,
                    marginRight: 0
                }
            },
            MuiRadio: {
                colorSecondary: {
                    '&$checked': {
                        color: THEME_COLOR
                    }
                },
                root: {
                    padding: 'unset'
                }
            },
            MuiCheckbox: {
                colorSecondary: {
                    '&$checked': {
                        color: THEME_COLOR
                    }
                }
            },
            MuiSwitch: {
                color: THEME_COLOR,
                colorSecondary: {
                    '&$checked': {
                        color: THEME_COLOR,
                    },
                    '&$checked + $track': {
                        backgroundColor: THEME_COLOR
                    }
                }
            },
            MuiInputBase: {
                root: {
                    paddingRight: MINI_TEXT_INPUT_PADDING,
                    "&::placeholder": {
                        fontStyle: ITALIC_FONT
                    },
                    borderRadius: '4px',
                    ...BOX_SHADOW
                },
            },
            MuiSelect: {
                select: {
                    '&$disabled': {
                        boxShadow: 'unset'
                    },
                    borderRadius: '4px',
                    paddingLeft: "24px", // Reverse to Hebrew
                    paddingRight: "1ch !important",
                    backgroundColor: inputBackground
                },
                icon: {
                    right: "unset", // Reverse to Hebrew
                    left: 0
                }
            },
            MuiFormHelperText: {
                root: {
                    textAlign: 'right'
                }
            }
        }
    };

    return createMuiTheme(options, heIL);
};

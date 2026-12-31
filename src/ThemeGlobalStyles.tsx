import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';

import { isDarkTheme } from './assets/projectJSS/theme';

// Only the page background and text color follow the theme.
// MUI CssBaseline is not used on purpose: its resets would change the existing light mode look.
const useGlobalStyles = makeStyles((theme: Theme) =>
    createStyles({
        '@global': {
            body: isDarkTheme(theme)
                ? {
                    backgroundColor: theme.palette.background.default,
                    color: theme.palette.text.primary
                }
                : {}
        }
    })
);

const ThemeGlobalStyles = (): null => {
    useGlobalStyles();
    return null;
}

export default ThemeGlobalStyles;

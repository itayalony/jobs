import * as React from 'react';
import { useMemo } from 'react';
import { observer, inject } from 'mobx-react';

import { ThemeProvider as MuiThemeProvider } from '@material-ui/core/styles'; // Warning of M-ui, import like for private module
import ThemeGlobalStyles from './ThemeGlobalStyles';
import { buildTheme } from './assets/projectJSS/theme';
import { ThemeStore } from './store/ThemeStore';

interface ThemedAppOwnProps {
    themeStore?: ThemeStore;
}

// Rebuilds the Material-UI theme whenever the theme mode changes
const ThemedApp: React.FC<ThemedAppOwnProps> = (props) => {
    const themeStore: ThemeStore = props.themeStore!;
    const mode = themeStore.mode;
    const theme = useMemo(() => buildTheme(mode), [mode]);

    return (
        <MuiThemeProvider theme={theme}>
            <ThemeGlobalStyles />
            {props.children}
        </MuiThemeProvider>
    );
}

export default inject('themeStore')(observer(ThemedApp));

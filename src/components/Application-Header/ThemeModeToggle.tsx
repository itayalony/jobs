import * as React from 'react';

import { observer, inject } from 'mobx-react';

import IconButton from '@material-ui/core/IconButton';
import Tooltip from '@material-ui/core/Tooltip';
import Brightness4Icon from '@material-ui/icons/Brightness4';
import Brightness7Icon from '@material-ui/icons/Brightness7';

import { ThemeStore } from '../../store/ThemeStore';
import { LIGHT_COLOR_TEXT } from '../../assets/projectJSS/Colors';

export const DARK_MODE_TITLE = 'מצב כהה';
export const LIGHT_MODE_TITLE = 'מצב בהיר';

interface ThemeModeToggleOwnProps {
    themeStore?: ThemeStore;
}

const ThemeModeToggle: React.FC<ThemeModeToggleOwnProps> = (props): JSX.Element => {
    const themeStore: ThemeStore = props.themeStore!;
    const title: string = themeStore.isDarkMode ? LIGHT_MODE_TITLE : DARK_MODE_TITLE;

    return (
        <Tooltip title={title}>
            <IconButton
                aria-label={title}
                style={{ color: LIGHT_COLOR_TEXT }}
                onClick={themeStore.toggleMode}
            >
                {themeStore.isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
            </IconButton>
        </Tooltip>
    );
}

export default inject('themeStore')(observer(ThemeModeToggle));

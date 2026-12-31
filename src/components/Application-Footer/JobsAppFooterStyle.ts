import { createStyles } from '@material-ui/core';
import { LIGHT_COLOR_TEXT, NAV_BAR_COLOR } from '../../assets/projectJSS/Colors';

const styles = () => createStyles({
    root: {
        backgroundColor: NAV_BAR_COLOR,
        color: LIGHT_COLOR_TEXT,
        textAlign: 'center',
        height: '4vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0.5vh 0',
        boxSizing: 'border-box'
    },
    text: {
        fontSize: '0.85rem',
        margin: 0
    }
});

export default styles;

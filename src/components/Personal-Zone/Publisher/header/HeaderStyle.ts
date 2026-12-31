import makeStyles from "@material-ui/core/styles/makeStyles";
import { createStyles, Theme } from "@material-ui/core/styles";
import { LIGHT_COLOR_TEXT, THEME_COLOR, AVATAR_COLOR } from "../../../../assets/projectJSS/Colors";
import { cardShadowColor } from '../../../../assets/projectJSS/theme';

const styles = makeStyles((theme: Theme) => createStyles({
    root: {
        display: 'flex',
        justifyContent: 'space-between',
        height: '5vh'
    },
    headerTitleName: {
        fontWeight: 'bolder'
    },
    headerTitle: {
        display: 'flex',
        flexDirection: 'row'
    },
    avatar: {
        backgroundColor: AVATAR_COLOR,
        margin: '0 1ch',
        height: '6vh',
        width: '6vh',
        fontSize: '3vh'
    },
    searchBar: {
        width: '50vw',
        fontSize: '1.3em',
        boxShadow: `0.5ch 0px 8px 2px ${cardShadowColor(theme)}, -0.5ch 0px 8px 2px ${cardShadowColor(theme)}`,
    },
    searchBarText: {
        fontSize: '100%'
    }
}));

export default styles;
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import {  THEME_COLOR, THEME_HOVER_COLOR, DARK_MODE_CARD_BACKGROUND } from '../../../assets/projectJSS/Colors';
import { byMode, contentTextColor, lightButtonBackground, mainTextColor } from '../../../assets/projectJSS/theme';

const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        root: {
            padding: '2vh 2vw',
            display: 'flex',
            flexDirection: 'column',
            height: '82vh'
        },
        header: {
            display: 'flex',
            justifyContent: 'space-between'
        },
        introduction: {
            display: 'flex',
            flexDirection: 'row',
        },
        introductionContent: {
            display: 'flex',
            flexDirection: 'column',
            lineHeight: 1.4,
            fontSize: '16pt',
            fontWeight: 500,
            color: contentTextColor(theme)
        },
        avatar: {
            color: '#fafafa',
            backgroundColor: '#bdbdbd',
            width: '55px',
            height: '55px',
            fontSize: '1.5rem',
            marginLeft: '15px',
            alignSelf: 'center'
        },
        headline: {
            color: mainTextColor(theme),
            fontSize: '24pt',
            fontWeight: 'bold'
        },
        resumeLink: {
            backgroundColor: lightButtonBackground(theme),
            color: THEME_COLOR,
            '&:hover': {
                backgroundColor: byMode(theme, '#fffefe', DARK_MODE_CARD_BACKGROUND),
                color: THEME_HOVER_COLOR
            },
            width: '12vw',
            height: '5vh',
            fontSize: '17pt',
            borderRadius: 0,
            margin: '8px',
            boxShadow: 'rgb(153, 153, 153) 0px 0px 4px 1px'
        }
    }),
);

export default useStyles;
import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import {  THEME_COLOR, THEME_HOVER_COLOR, DARK_MODE_CARD_BACKGROUND } from '../../../../assets/projectJSS/Colors';
import { byMode, contentTextColor, lightButtonBackground, mainTextColor } from '../../../../assets/projectJSS/theme';

const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        noResumeContainer: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '2vh 33vw',
            lineHeight: 2
        },
        headline: {
            color: mainTextColor(theme),
            fontSize: '24pt',
            fontWeight: 'bold'
        },
        content: {
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'center',
            lineHeight: 1.4,
            fontSize: '16pt',
            fontWeight: 500,
            color: contentTextColor(theme),
            marginBottom: '15px'
        },
        userBtn: {
            width: '14vw',
            height: '7vh',
            fontSize: '14pt',
            borderRadius: 0,
            margin: '8px',
            boxShadow: 'rgb(153, 153, 153) 0px 0px 4px 1px'
        },
        addResumeBtn: {
            backgroundColor: THEME_COLOR,
            color: '#FFFFFF',
            '&:hover': {
                backgroundColor: THEME_HOVER_COLOR
            }
        },
        savedJobsBtn: {
            backgroundColor: lightButtonBackground(theme),
            color: THEME_COLOR,
            '&:hover': {
                backgroundColor: byMode(theme, '#fffefe', DARK_MODE_CARD_BACKGROUND),
                color: THEME_HOVER_COLOR
            }
        },
        btnIcon: {
            marginLeft: "5px"
        }
    }),
);

export default useStyles;
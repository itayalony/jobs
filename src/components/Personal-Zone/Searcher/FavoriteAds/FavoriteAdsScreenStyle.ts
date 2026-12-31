import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import { mainTextColor } from '../../../../assets/projectJSS/theme';

const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        adList: {
            display: "flex",
            flexDirection: "column",
            width: "85%",
            '&::-webkit-scrollbar': {
                width: '12px',
                backgroundColor: 'transparent'
            },
            '&::-webkit-scrollbar-thumb': {
                borderRadius: '10px',
                WebkitBoxShadow: 'inset 0 0 6px rgba(0,0,0,.3)',
                backgroundColor: 'rgb(127, 140, 157)'
            },
            direction: 'ltr',
            marginTop: '20px',
            height: '72vh',
            overflowX: "scroll",
            padding: "34px",
            paddingRight: '100px'
        },
        favoriteTitle: {
            color: mainTextColor(theme),
            fontSize: '30px',
            fontWeight: 'bold',
            margin: '33px 79px 0px 0px'
        }
    }),
);

export default useStyles;
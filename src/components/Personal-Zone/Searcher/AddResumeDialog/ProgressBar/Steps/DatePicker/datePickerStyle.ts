import { makeStyles, createStyles, Theme } from '@material-ui/core/styles';
import { ITALIC_FONT } from '../../../../../../../assets/projectJSS/Fonts';
import { cardBackground } from '../../../../../../../assets/projectJSS/theme';

const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        datePicker: {
            width: "14ch",
            height: "4ch",
            backgroundColor: cardBackground(theme)
        },
        datePickerInput: {
            textAlign: "center"
        },
        datePickerLabel: {
            fontStyle: ITALIC_FONT
        },
    }),
);

export default useStyles;
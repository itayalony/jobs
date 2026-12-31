import * as React from 'react';

import { withStyles, WithStyles } from '@material-ui/core';
import Typography from '@material-ui/core/Typography';

import styles from './JobsAppFooterStyle';

export const COPYRIGHT_HOLDER = 'Team 401';

interface AppFooterProps extends WithStyles<typeof styles> {}

const JobsAppFooter: React.FC<AppFooterProps> = (props): JSX.Element => {
    const { classes } = props;
    const currentYear: number = new Date().getFullYear();

    return (
        <footer className={classes.root}>
            <Typography variant='caption' component='p' dir='ltr' className={classes.text}>
                © {currentYear} {COPYRIGHT_HOLDER}. All rights reserved.
            </Typography>
        </footer>
    );
}

export default withStyles(styles)(JobsAppFooter);

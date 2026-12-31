import * as React from 'react';
import { render } from '@testing-library/react';

import JobsAppFooter from './JobsAppFooter';

describe('JobsAppFooter', () => {
    it('renders the copyright notice with the current year', () => {
        const { container } = render(<JobsAppFooter />);
        const year = String(new Date().getFullYear());

        const footer = container.querySelector('footer');
        expect(footer).not.toBeNull();
        expect(footer!.textContent).toBe(`© ${year} Team 401. All rights reserved.`);
    });

    it('renders the notice left to right on the RTL page', () => {
        const { container } = render(<JobsAppFooter />);
        expect(container.querySelector('[dir="ltr"]')).not.toBeNull();
    });
});

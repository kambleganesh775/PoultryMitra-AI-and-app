import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';
import { AppLogo } from './AppLogo';

describe('AppLogo Component', () => {
    it('renders with correct size prop', () => {
        const { container } = render(<AppLogo size={42} />);
        const images = container.getElementsByTagName('img');
        expect(images.length).toBe(1);
        expect(images[0].style.width).toBe('42px');
    });
});

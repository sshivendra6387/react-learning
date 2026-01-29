/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🧪 TESTING FORM COMPONENTS - Input.test.tsx
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * This file demonstrates how to test form input components.
 * 
 * KEY CONCEPTS:
 * 1. Testing controlled inputs
 * 2. Testing accessibility (labels, error messages)
 * 3. Testing user typing
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '@/components/ui/atoms/Input';

describe('Input Component', () => {

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 BASIC RENDERING
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('Rendering', () => {

        it('should render an input element', () => {
            render(<Input />);

            // textbox is the role for input elements
            expect(screen.getByRole('textbox')).toBeInTheDocument();
        });

        it('should render with label when provided', () => {
            render(<Input label="Email Address" />);

            // getByLabelText finds input by its associated label
            // This is great for accessibility testing!
            const input = screen.getByLabelText('Email Address');
            expect(input).toBeInTheDocument();
        });

        it('should render label text correctly', () => {
            render(<Input label="Username" />);

            expect(screen.getByText('Username')).toBeInTheDocument();
        });
    });

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 USER INTERACTION TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('User Interactions', () => {

        it('should accept user typing', async () => {
            const handleChange = vi.fn();

            render(<Input onChange={handleChange} />);

            const user = userEvent.setup();
            const input = screen.getByRole('textbox');

            // Type into the input
            await user.type(input, 'Hello World');

            // The input should have received each keystroke
            expect(handleChange).toHaveBeenCalled();
            expect(input).toHaveValue('Hello World');
        });

        it('should clear input with clear method', async () => {
            render(<Input />);

            const user = userEvent.setup();
            const input = screen.getByRole('textbox');

            await user.type(input, 'Some text');
            expect(input).toHaveValue('Some text');

            await user.clear(input);
            expect(input).toHaveValue('');
        });

        it('should be focusable', async () => {
            render(<Input label="Focus me" />);

            const user = userEvent.setup();
            await user.tab();

            expect(screen.getByRole('textbox')).toHaveFocus();
        });
    });

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 ERROR STATE TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('Error Handling', () => {

        it('should display error message when error prop is provided', () => {
            render(<Input error="This field is required" />);

            expect(screen.getByText('This field is required')).toBeInTheDocument();
        });

        it('should apply error styling when error exists', () => {
            render(<Input error="Invalid email" />);

            const input = screen.getByRole('textbox');
            expect(input).toHaveClass('border-red-500');
        });

        it('should have aria-invalid attribute when error exists', () => {
            render(<Input error="Error!" />);

            const input = screen.getByRole('textbox');
            expect(input).toHaveAttribute('aria-invalid', 'true');
        });

        it('should NOT have aria-invalid when no error', () => {
            render(<Input />);

            const input = screen.getByRole('textbox');
            expect(input).toHaveAttribute('aria-invalid', 'false');
        });

        it('should link error message to input via aria-describedby', () => {
            render(<Input id="email-input" error="Invalid email format" />);

            const input = screen.getByRole('textbox');
            const errorMessage = screen.getByText('Invalid email format');

            // The input's aria-describedby should point to the error's id
            expect(input).toHaveAttribute('aria-describedby', 'email-input-error');
            expect(errorMessage).toHaveAttribute('id', 'email-input-error');
        });
    });

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 DISABLED STATE TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('Disabled State', () => {

        it('should be disabled when disabled prop is true', () => {
            render(<Input disabled />);

            expect(screen.getByRole('textbox')).toBeDisabled();
        });

        it('should have disabled styles', () => {
            render(<Input disabled />);

            expect(screen.getByRole('textbox')).toHaveClass('disabled:bg-gray-100');
        });

        it('should not accept input when disabled', async () => {
            const handleChange = vi.fn();

            render(<Input disabled onChange={handleChange} />);

            const user = userEvent.setup();

            // Try to type in disabled input
            await user.type(screen.getByRole('textbox'), 'test');

            // Should not trigger change
            expect(handleChange).not.toHaveBeenCalled();
        });
    });

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 PROPS PASSING TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('Props Passing', () => {

        it('should accept placeholder prop', () => {
            render(<Input placeholder="Enter your email" />);

            expect(screen.getByPlaceholderText('Enter your email')).toBeInTheDocument();
        });

        it('should accept type prop', () => {
            render(<Input type="email" />);

            // Note: email inputs still have textbox role
            expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
        });

        it('should merge custom className', () => {
            render(<Input className="custom-class" />);

            expect(screen.getByRole('textbox')).toHaveClass('custom-class');
        });
    });
});

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 WHAT YOU LEARNED:
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * FORM-SPECIFIC QUERIES:
 * - getByLabelText - Find by label (accessibility best practice!)
 * - getByPlaceholderText - Find by placeholder
 * - getByDisplayValue - Find by current value
 * 
 * USER EVENT METHODS:
 * - user.type(element, text) - Type text
 * - user.clear(element) - Clear input
 * - user.tab() - Tab navigation
 * 
 * FORM ASSERTIONS:
 * - toHaveValue() - Check input value
 * - toBeDisabled() - Check disabled state
 * - toHaveAttribute() - Check aria attributes
 * 
 * ACCESSIBILITY TESTING:
 * - aria-invalid for error states
 * - aria-describedby links input to error message
 * - Labels properly associated with inputs
 * 
 * RUN THIS TEST:
 * npm test -- components/ui/atoms/Input.test.tsx
 */

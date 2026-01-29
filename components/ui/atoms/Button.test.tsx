/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 🧪 TESTING REACT COMPONENTS - Button.test.tsx
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * This file demonstrates how to test React components using React Testing Library.
 * 
 * KEY CONCEPTS:
 * 1. render() - Renders a component for testing
 * 2. screen - Query the rendered output
 * 3. userEvent - Simulate real user interactions
 * 4. Test what users see, not implementation details!
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '@/components/ui/atoms/Button';

describe('Button Component', () => {

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 BASIC RENDERING TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('Rendering', () => {

        it('should render with children text', () => {
            // render() puts the component in a virtual DOM
            render(<Button>Click me</Button>);

            // screen.getByRole() finds elements by their accessibility role
            // This is the RECOMMENDED way to query elements!
            const button = screen.getByRole('button', { name: /click me/i });

            // toBeInTheDocument() comes from @testing-library/jest-dom
            expect(button).toBeInTheDocument();
        });

        it('should apply correct variant classes', () => {
            const { rerender } = render(<Button variant="primary">Primary</Button>);

            let button = screen.getByRole('button');
            expect(button).toHaveClass('bg-blue-600');

            // rerender with different props
            rerender(<Button variant="danger">Danger</Button>);
            button = screen.getByRole('button');
            expect(button).toHaveClass('bg-red-600');

            rerender(<Button variant="secondary">Secondary</Button>);
            button = screen.getByRole('button');
            expect(button).toHaveClass('bg-gray-200');
        });

        it('should apply correct size classes', () => {
            const { rerender } = render(<Button size="sm">Small</Button>);

            expect(screen.getByRole('button')).toHaveClass('px-3', 'py-1.5', 'text-sm');

            rerender(<Button size="lg">Large</Button>);
            expect(screen.getByRole('button')).toHaveClass('px-6', 'py-3', 'text-lg');
        });

        it('should merge custom className with default classes', () => {
            render(<Button className="my-custom-class">Custom</Button>);

            const button = screen.getByRole('button');
            expect(button).toHaveClass('my-custom-class');
            expect(button).toHaveClass('bg-blue-600'); // Default variant
        });
    });

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 INTERACTION TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('Interactions', () => {

        it('should call onClick handler when clicked', async () => {
            // vi.fn() creates a mock function that tracks calls
            const handleClick = vi.fn();

            render(<Button onClick={handleClick}>Click me</Button>);

            // userEvent.setup() is the recommended way to use userEvent
            const user = userEvent.setup();

            // Simulate a real user click
            await user.click(screen.getByRole('button'));

            // Check the mock function was called
            expect(handleClick).toHaveBeenCalledTimes(1);
        });

        it('should NOT call onClick when disabled', async () => {
            const handleClick = vi.fn();

            render(<Button disabled onClick={handleClick}>Disabled</Button>);

            const user = userEvent.setup();

            // Try to click the disabled button
            await user.click(screen.getByRole('button'));

            // Click should NOT have worked
            expect(handleClick).not.toHaveBeenCalled();
        });

        it('should NOT call onClick when loading', async () => {
            const handleClick = vi.fn();

            render(<Button isLoading onClick={handleClick}>Loading</Button>);

            const user = userEvent.setup();
            await user.click(screen.getByRole('button'));

            expect(handleClick).not.toHaveBeenCalled();
        });
    });

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 STATE TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('States', () => {

        it('should be disabled when disabled prop is true', () => {
            render(<Button disabled>Disabled</Button>);

            expect(screen.getByRole('button')).toBeDisabled();
        });

        it('should be disabled when isLoading is true', () => {
            render(<Button isLoading>Loading</Button>);

            expect(screen.getByRole('button')).toBeDisabled();
        });

        it('should show loading text when isLoading', () => {
            render(<Button isLoading>Submit</Button>);

            // The button should now show "Loading..." instead of "Submit"
            expect(screen.getByText(/loading/i)).toBeInTheDocument();
            expect(screen.queryByText('Submit')).not.toBeInTheDocument();
        });

        it('should have disabled styles when disabled', () => {
            render(<Button disabled>Disabled</Button>);

            expect(screen.getByRole('button')).toHaveClass('disabled:opacity-50');
        });
    });

    /**
     * ═══════════════════════════════════════════════════════════════════════
     * 📌 ACCESSIBILITY TESTS
     * ═══════════════════════════════════════════════════════════════════════
     */
    describe('Accessibility', () => {

        it('should have correct button role', () => {
            render(<Button>Accessible</Button>);

            // This test passes if we can find it by role
            expect(screen.getByRole('button')).toBeInTheDocument();
        });

        it('should be focusable with keyboard', async () => {
            render(<Button>Focus me</Button>);

            const user = userEvent.setup();

            // Tab to focus the button
            await user.tab();

            expect(screen.getByRole('button')).toHaveFocus();
        });

        it('should support passing through native button attributes', () => {
            render(
                <Button type="submit" aria-label="Submit form">
                    Submit
                </Button>
            );

            const button = screen.getByRole('button');
            expect(button).toHaveAttribute('type', 'submit');
            expect(button).toHaveAttribute('aria-label', 'Submit form');
        });
    });
});

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 📚 WHAT YOU LEARNED:
 * ═══════════════════════════════════════════════════════════════════════════
 * 
 * QUERYING ELEMENTS (in order of preference):
 * 1. getByRole - Best! Uses accessibility roles
 * 2. getByLabelText - For form fields
 * 3. getByText - For text content
 * 4. getByTestId - Last resort, requires data-testid attribute
 * 
 * QUERY VARIANTS:
 * - getBy... - Throws if not found (use when element should exist)
 * - queryBy... - Returns null if not found (use for checking absence)
 * - findBy... - Returns promise, waits for element (async operations)
 * 
 * ASSERTIONS (from @testing-library/jest-dom):
 * - toBeInTheDocument() - Element exists
 * - toHaveClass() - Has CSS class
 * - toBeDisabled() - Is disabled
 * - toHaveAttribute() - Has HTML attribute
 * - toHaveFocus() - Has keyboard focus
 * 
 * MOCK FUNCTIONS:
 * - vi.fn() - Creates a mock/spy function
 * - toHaveBeenCalledTimes(n) - Check call count
 * - not.toHaveBeenCalled() - Was never called
 * 
 * RUN THIS TEST:
 * npm test -- components/ui/atoms/Button.test.tsx
 */

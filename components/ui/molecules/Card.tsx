/**
 * Card Component - Atomic Design: Molecule
 * 
 * Demonstrates:
 * 1. Compound Component Pattern
 * 2. Flexible composition
 * 3. Semantic HTML
 */

import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

// ============================================
// Compound Component Pattern Example
// ============================================

interface CardProps {
    children: ReactNode;
    className?: string;
    variant?: 'default' | 'outlined' | 'elevated';
}

function Card({ children, className, variant = 'default' }: CardProps) {
    const variants = {
        default: 'bg-white border border-gray-200',
        outlined: 'bg-transparent border-2 border-gray-300',
        elevated: 'bg-white shadow-lg',
    };

    return (
        <article
            className={cn(
                'rounded-xl overflow-hidden',
                variants[variant],
                className
            )}
        >
            {children}
        </article>
    );
}

// Sub-components for composition
function CardHeader({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <header className={cn('px-6 py-4 border-b border-gray-100', className)}>
            {children}
        </header>
    );
}

function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <h3 className={cn('text-lg font-semibold text-gray-900', className)}>
            {children}
        </h3>
    );
}

function CardDescription({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <p className={cn('text-sm text-gray-500 mt-1', className)}>
            {children}
        </p>
    );
}

function CardContent({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <div className={cn('px-6 py-4', className)}>
            {children}
        </div>
    );
}

function CardFooter({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <footer className={cn('px-6 py-4 bg-gray-50 border-t border-gray-100', className)}>
            {children}
        </footer>
    );
}

// Attach sub-components to Card
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Content = CardContent;
Card.Footer = CardFooter;

export { Card };

// Usage:
// <Card variant="elevated">
//   <Card.Header>
//     <Card.Title>Card Title</Card.Title>
//     <Card.Description>Optional description</Card.Description>
//   </Card.Header>
//   <Card.Content>
//     Main content goes here
//   </Card.Content>
//   <Card.Footer>
//     <Button>Action</Button>
//   </Card.Footer>
// </Card>

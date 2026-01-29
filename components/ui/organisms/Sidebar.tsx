/**
 * Sidebar - Atomic Design: Organism
 * 
 * Demonstrates:
 * 1. Render Props Pattern
 * 2. Context for state management
 * 3. Compound components
 */

'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { cn } from '@/utils/cn';

// ============================================
// Sidebar Context - for internal state sharing
// ============================================

interface SidebarContextValue {
    isOpen: boolean;
    toggle: () => void;
    close: () => void;
}

const SidebarContext = createContext<SidebarContextValue | undefined>(undefined);

function useSidebarContext() {
    const context = useContext(SidebarContext);
    if (!context) {
        throw new Error('Sidebar components must be used within Sidebar');
    }
    return context;
}

// ============================================
// Main Sidebar Component
// ============================================

interface SidebarProps {
    children: ReactNode;
    defaultOpen?: boolean;
    className?: string;
}

function Sidebar({ children, defaultOpen = true, className }: SidebarProps) {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    const toggle = () => setIsOpen((prev) => !prev);
    const close = () => setIsOpen(false);

    return (
        <SidebarContext.Provider value={{ isOpen, toggle, close }}>
            <aside
                className={cn(
                    'flex flex-col bg-gray-900 text-white transition-all duration-300',
                    isOpen ? 'w-64' : 'w-16',
                    className
                )}
            >
                {children}
            </aside>
        </SidebarContext.Provider>
    );
}

// ============================================
// Sub-components
// ============================================

function SidebarHeader({ children }: { children: ReactNode }) {
    return (
        <div className="p-4 border-b border-gray-700">
            {children}
        </div>
    );
}

function SidebarContent({ children }: { children: ReactNode }) {
    return (
        <nav className="flex-1 p-4 overflow-y-auto">
            {children}
        </nav>
    );
}

function SidebarFooter({ children }: { children: ReactNode }) {
    return (
        <div className="p-4 border-t border-gray-700">
            {children}
        </div>
    );
}

// Render Props Pattern Example
interface SidebarToggleProps {
    children: (props: { isOpen: boolean; toggle: () => void }) => ReactNode;
}

function SidebarToggle({ children }: SidebarToggleProps) {
    const { isOpen, toggle } = useSidebarContext();
    return <>{children({ isOpen, toggle })}</>;
}

interface SidebarItemProps {
    icon: ReactNode;
    label: string;
    href?: string;
    onClick?: () => void;
}

function SidebarItem({ icon, label, href, onClick }: SidebarItemProps) {
    const { isOpen } = useSidebarContext();

    const content = (
        <>
            <span className="flex-shrink-0">{icon}</span>
            {isOpen && <span className="ml-3">{label}</span>}
        </>
    );

    const className = cn(
        'flex items-center p-3 rounded-lg',
        'hover:bg-gray-800 transition-colors',
        'cursor-pointer'
    );

    if (href) {
        return (
            <a href={href} className={className}>
                {content}
            </a>
        );
    }

    return (
        <button onClick={onClick} className={cn(className, 'w-full text-left')}>
            {content}
        </button>
    );
}

// Attach sub-components
Sidebar.Header = SidebarHeader;
Sidebar.Content = SidebarContent;
Sidebar.Footer = SidebarFooter;
Sidebar.Toggle = SidebarToggle;
Sidebar.Item = SidebarItem;

export { Sidebar, useSidebarContext };

// Usage Example:
// <Sidebar>
//   <Sidebar.Header>
//     <Sidebar.Toggle>
//       {({ isOpen, toggle }) => (
//         <button onClick={toggle}>{isOpen ? '←' : '→'}</button>
//       )}
//     </Sidebar.Toggle>
//   </Sidebar.Header>
//   <Sidebar.Content>
//     <Sidebar.Item icon={<HomeIcon />} label="Home" href="/" />
//     <Sidebar.Item icon={<SettingsIcon />} label="Settings" href="/settings" />
//   </Sidebar.Content>
// </Sidebar>

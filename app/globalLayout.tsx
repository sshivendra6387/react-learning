'use client';

import { Provider } from 'react-redux';
import { store } from '@/redux/store';
import { QueryProvider } from '@/lib/react-query/providers/QueryProvider';

interface GlobalLayoutProps {
    children: React.ReactNode;
}

const GlobalLayout = ({ children }: GlobalLayoutProps) => {
    return (
        <Provider store={store}>
            <QueryProvider>
                {children}
            </QueryProvider>
        </Provider>
    );
};

export default GlobalLayout;
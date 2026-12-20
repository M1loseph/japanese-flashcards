import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom';
import './index.css';
import BagPage, { CultureNotesTab, WordsTab } from './pages/BagPage/index.ts';
import { DrawerLayout } from './pages/common/DrawerLayout.tsx';
import DataManagementPage from './pages/DataManagementPage/index.ts';
import MainPage from './pages/MainPage/index.ts';
import RandomShuffleGamePage from './pages/RandomShuffleGamePage/index.ts';
import SearchPage from './pages/SearchPage/index.ts';
import { SpacedRepetitionSystemPage } from './pages/SpacedRepetitionSystem/index.ts';
import SummaryPage from './pages/SummaryPage/index.ts';
import { ApplicationUserSettingProvider } from './services/ApplicationUserSetting/index.ts';
import { DrawerProvider } from './services/DrawerContext/index.ts';
import { GameContextProvider } from './services/GameContext/index.ts';
import { GameSettingsProvider } from './services/GameStateContext/index.ts';
import { HardTextProvider } from './services/HardWordsContext/index.ts';
import { StreakContextProvider } from './services/StreakContext/index.ts';
import { TimeContextProvider } from './services/Time/index.ts';

const router = createBrowserRouter([
    {
        path: '/',
        Component: DrawerLayout,
        children: [
            {
                path: '/',
                Component: MainPage,
            },
            {
                path: '/game/shuffle',
                Component: RandomShuffleGamePage,
            },
            {
                path: '/game/summary',
                Component: SummaryPage,
            },
            {
                path: '/search',
                Component: SearchPage,
            },
            {
                path: '/bags/:bagId',
                Component: BagPage,
                children: [
                    {
                        path: 'words',
                        Component: WordsTab,
                        handle: {
                            tab: 'words',
                        },
                    },
                    {
                        path: 'cultureNotes',
                        Component: CultureNotesTab,
                        handle: {
                            tab: 'cultureNotes',
                        },
                    },
                ],
            },
            {
                path: '/srs',
                Component: SpacedRepetitionSystemPage,
            },
            {
                path: '/data-management',
                Component: DataManagementPage,
            },
            {
                path: '*',
                element: <Navigate to="/" replace />,
            },
        ],
    },
]);

const root = document.getElementById('root');

if (!root) {
    throw new Error('Root element not found');
}

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: Infinity,
        },
    },
});

createRoot(root).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <TimeContextProvider>
                <DrawerProvider>
                    <HardTextProvider>
                        <StreakContextProvider>
                            <ApplicationUserSettingProvider>
                                <GameSettingsProvider>
                                    <GameContextProvider>
                                        <RouterProvider router={router} />
                                    </GameContextProvider>
                                </GameSettingsProvider>
                            </ApplicationUserSettingProvider>
                        </StreakContextProvider>
                    </HardTextProvider>
                </DrawerProvider>
            </TimeContextProvider>
        </QueryClientProvider>
    </StrictMode>,
);

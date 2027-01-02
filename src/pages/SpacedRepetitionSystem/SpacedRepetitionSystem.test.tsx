import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it } from 'vitest';
import { availableWordBags } from '../../japanese/index.ts';
import { ApplicationUserSettingProvider } from '../../services/ApplicationUserSetting/index.ts';
import { DrawerProvider } from '../../services/DrawerContext/index.ts';
import { GameContextProvider } from '../../services/GameContext/index.ts';
import { db } from '../../services/SRS/srsdb.ts';
import { StreakContextProvider } from '../../services/StreakContext/index.ts';
import { TimeContextProvider } from '../../services/Time/index.ts';
import { TranslationLanguages } from '../../types/TranslationLanguage.ts';
import { SpacedRepetitionSystemPage } from './SpacedRepetitionSystem.tsx';

const APPLICATION_USER_SETTING_KEY = 'applicationUserSetting';

const getWordBagWithMultipleWords = () => {
    const wordBag = availableWordBags.find((bag) => bag.category !== 'duolingo' && bag.words.length >= 2);

    if (!wordBag) {
        throw new Error('Expected a non-Duolingo word bag with multiple words.');
    }

    return wordBag;
};

const renderPage = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
    });

    return render(
        <MemoryRouter initialEntries={['/srs']}>
            <QueryClientProvider client={queryClient}>
                <TimeContextProvider>
                    <DrawerProvider>
                        <StreakContextProvider>
                            <ApplicationUserSettingProvider>
                                <GameContextProvider>
                                    <SpacedRepetitionSystemPage />
                                </GameContextProvider>
                            </ApplicationUserSettingProvider>
                        </StreakContextProvider>
                    </DrawerProvider>
                </TimeContextProvider>
            </QueryClientProvider>
        </MemoryRouter>,
    );
};

afterEach(async () => {
    await db.wordProgress.clear();
    localStorage.clear();
});

describe('SpacedRepetitionSystemPage', () => {
    it('blocks adding words whenever stage zero contains words, even if Sage reviews are excluded', async () => {
        const user = userEvent.setup();
        const wordBag = getWordBagWithMultipleWords();
        const [stageZeroWord, sageWord] = wordBag.words;

        await db.wordProgress.bulkAdd([
            {
                wordId: stageZeroWord.id,
                nextReview: new Date('2027-01-10T00:00:00.000Z'),
                level: 0,
            },
            {
                wordId: sageWord.id,
                nextReview: new Date('2020-01-01T00:00:00.000Z'),
                level: 9,
            },
        ]);
        localStorage.setItem(
            APPLICATION_USER_SETTING_KEY,
            JSON.stringify({
                version: 1,
                selectedLanguage: TranslationLanguages.ENGLISH,
                simplifiedMode: false,
                excludeSageFromSRSReviews: true,
            }),
        );

        renderPage();

        const wordBagSelect = await screen.findByRole('combobox');
        const [bagOption] = await screen.findAllByRole('option', { name: /\(\d+\)/ });
        await user.selectOptions(wordBagSelect, bagOption);

        expect(screen.getByRole('button', { name: 'Confirm and add 10 words to SRS queue' })).toBeDisabled();
    });
});

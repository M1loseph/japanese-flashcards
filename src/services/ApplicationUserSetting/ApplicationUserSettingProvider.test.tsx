import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { TranslationLanguages } from '../../types/TranslationLanguage.ts';
import { useApplicationUserSetting } from './ApplicationUserSettingContext.ts';
import { ApplicationUserSettingProvider } from './ApplicationUserSettingProvider.tsx';

const APPLICATION_USER_SETTING_KEY = 'applicationUserSetting';

const SettingsReader = () => {
    const {
        selectedLanguage,
        setSelectedLanguage,
        simplifiedMode,
        setSimplifiedMode,
        excludeSageFromSRSReviews,
        setExcludeSageFromSRSReviews,
    } = useApplicationUserSetting();

    return (
        <>
            <output>{`${selectedLanguage}-${simplifiedMode}-${excludeSageFromSRSReviews}`}</output>
            <button onClick={() => setSelectedLanguage(TranslationLanguages.POLISH)}>Set Polish</button>
            <button onClick={() => setSimplifiedMode(true)}>Enable simplified mode</button>
            <button onClick={() => setExcludeSageFromSRSReviews(true)}>Exclude Sage from SRS reviews</button>
        </>
    );
};

const renderProvider = () => {
    return render(
        <ApplicationUserSettingProvider>
            <SettingsReader />
        </ApplicationUserSettingProvider>,
    );
};

afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
});

describe('ApplicationUserSettingProvider', () => {
    it('uses and persists the default settings', () => {
        renderProvider();

        expect(screen.getByText('en-false-false')).toBeInTheDocument();
        expect(JSON.parse(localStorage.getItem(APPLICATION_USER_SETTING_KEY) ?? '')).toEqual({
            version: 1,
            selectedLanguage: TranslationLanguages.ENGLISH,
            simplifiedMode: false,
            excludeSageFromSRSReviews: false,
        });
    });

    it('loads valid saved settings', () => {
        localStorage.setItem(
            APPLICATION_USER_SETTING_KEY,
            JSON.stringify({ version: 1, selectedLanguage: TranslationLanguages.POLISH, simplifiedMode: true }),
        );

        renderProvider();

        expect(screen.getByText('pl-true-false')).toBeInTheDocument();
    });

    it('replaces invalid saved settings with defaults', () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        localStorage.setItem(APPLICATION_USER_SETTING_KEY, '{invalid json');

        renderProvider();

        expect(screen.getByText('en-false-false')).toBeInTheDocument();
        expect(JSON.parse(localStorage.getItem(APPLICATION_USER_SETTING_KEY) ?? '')).toEqual({
            version: 1,
            selectedLanguage: TranslationLanguages.ENGLISH,
            simplifiedMode: false,
            excludeSageFromSRSReviews: false,
        });
    });

    it('persists setting updates', async () => {
        const user = userEvent.setup();
        renderProvider();

        await user.click(screen.getByRole('button', { name: 'Set Polish' }));
        await user.click(screen.getByRole('button', { name: 'Enable simplified mode' }));
        await user.click(screen.getByRole('button', { name: 'Exclude Sage from SRS reviews' }));

        expect(screen.getByText('pl-true-true')).toBeInTheDocument();
        expect(JSON.parse(localStorage.getItem(APPLICATION_USER_SETTING_KEY) ?? '')).toEqual({
            version: 1,
            selectedLanguage: TranslationLanguages.POLISH,
            simplifiedMode: true,
            excludeSageFromSRSReviews: true,
        });
    });
});

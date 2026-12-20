import { render, screen } from '@testing-library/react';
import { MemoryRouter, Outlet, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import type { WordBag } from '../../japanese/types';
import { CultureNotesTab } from './CultureNotesTab.tsx';

const bag: WordBag = {
    id: 'ea053297-9592-45fc-be6e-6a48da0980d1',
    name: 'Test bag',
    category: 'counting',
    words: [],
    cultureNotes: [],
};

const renderCultureNotes = (wordBag: WordBag) =>
    render(
        <MemoryRouter initialEntries={[`/bags/${wordBag.id}/cultureNotes`]}>
            <Routes>
                <Route path="/bags/:bagId" element={<Outlet context={wordBag} />}>
                    <Route path="cultureNotes" element={<CultureNotesTab />} />
                    <Route path="words" element={<p>Words page</p>} />
                </Route>
            </Routes>
        </MemoryRouter>,
    );

describe('CultureNotesTab', () => {
    it('renders headings, paragraphs with inline formatting, and lists', () => {
        renderCultureNotes({
            ...bag,
            cultureNotes: [
                { type: 'h3', text: 'Floor numbering' },
                { type: 'p', text: 'A plain paragraph.' },
                { type: 'ul', text: ['First floor', 'Second floor'] },
                {
                    type: 'p',
                    text: [
                        'Before ',
                        { type: 'strong', text: 'important' },
                        ' and ',
                        { type: 'em', text: 'emphasis' },
                        ' after.',
                    ],
                },
                { type: 'ul', text: ['Basement', 'Ground floor'] },
            ],
        });

        expect(screen.getByRole('article').innerHTML).toBe(
            '<h3>Floor numbering</h3><p>A plain paragraph.</p><ul><li>First floor</li><li>Second floor</li></ul><p>Before <strong>important</strong> and <em>emphasis</em> after.</p><ul><li>Basement</li><li>Ground floor</li></ul>',
        );
    });

    it('redirects to words when culture notes are absent', async () => {
        renderCultureNotes({ ...bag, cultureNotes: undefined });

        expect(await screen.findByText('Words page')).toBeInTheDocument();
    });

    it('redirects to words when culture notes are empty', async () => {
        renderCultureNotes(bag);

        expect(await screen.findByText('Words page')).toBeInTheDocument();
    });
});

import type { TranslatedJapaneseText, WordBag } from '../types';

const usefulPhrases: TranslatedJapaneseText[] = [
    {
        id: '14085a19-9f60-4096-8ce0-eaddca4ac6d9',
        type: 'phrase',
        formality: 'formal',
        en: 'Excuse me for interrupting.',
        pl: 'Przepraszam, że przeszkadzam.',
        jp: { text: '失礼します。', pronunciation: 'しつれいします。' },
    },
];

export const usefulPhrasesBag: WordBag = {
    id: 'a030c4d2-8aed-4cb6-9f0d-6b79c17d396f',
    name: 'Useful Phrases',
    category: 'other',
    words: usefulPhrases,
};

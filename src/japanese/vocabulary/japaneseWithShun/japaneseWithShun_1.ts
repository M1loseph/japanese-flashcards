import type { TranslatedJapaneseText, WordBag } from '../../types';

const japaneseWithShun_1: TranslatedJapaneseText[] = [
    {
        id: 'fee0eb37-9530-4cfb-a1f7-ca130a5b8b9b',
        type: 'noun',
        en: 'Shade',
        pl: 'Cień',
        jp: { text: '日陰', pronunciation: 'ひかげ' },
    },
    {
        id: '617ad264-9be8-4759-9b83-c64a8fc82fd2',
        type: 'adverb',
        en: 'Continuously / The whole time / Much (more)',
        pl: 'Ciągle / Przez cały czas / O wiele (bardziej)',
        jp: { text: 'ずっと' },
    },
    {
        id: 'b999fc50-8a6b-400f-8cf2-8e8151e8dd12',
        type: 'adjective',
        adjective_type: 'i-adjective',
        en: 'Dangerous',
        pl: 'Niebezpieczny',
        jp: { text: '危ない', pronunciation: 'あぶない' },
    },
    {
        id: '841119a9-2de0-43ed-a627-550dc12c5f4c',
        type: 'adjective',
        adjective_type: 'na-adjective',
        en: 'Pleasant / Comfortable',
        pl: 'Przyjemny / Wygodny',
        jp: { text: '快適', pronunciation: 'かいてき' },
    },
];

export const japaneseWithShun_1Bag: WordBag = {
    id: 'a595d86b-c84f-4e09-9352-0c0134956a16',
    name: 'Japanese with Shun #1',
    category: 'other',
    words: japaneseWithShun_1,
};

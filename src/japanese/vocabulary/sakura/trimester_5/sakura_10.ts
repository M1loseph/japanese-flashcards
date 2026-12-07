import type { TranslatedJapaneseText, WordBag } from '../../../types';

const sakura_5_10: TranslatedJapaneseText[] = [
    {
        id: '5679dbbb-33bf-454e-b157-30e2ce507849',
        type: 'noun',
        en: 'Counter / Counter word',
        pl: 'Klasyfikator liczebnikowy',
        jp: { text: '助数詞', pronunciation: 'じょすうし' },
    },
    {
        id: '0b8e1873-c397-4d7e-8baf-52caf6fe6462',
        type: 'noun',
        en: 'Toilet paper',
        pl: 'Papier toaletowy',
        jp: { text: 'トイレットペーパー' },
    },
    {
        id: 'e4c69a1e-193f-4ce0-a827-a7c8e1c6a15d',
        type: 'noun',
        en: 'Another / Other / Other place',
        pl: 'Inny / Inne miejsce',
        jp: { text: '他', pronunciation: 'ほか' },
    },
    {
        id: '8fcfb4d3-b49e-46aa-9cc3-81532c2964b0',
        type: 'noun',
        en: 'Stuffed animal / Plush toy',
        pl: 'Pluszowa zabawka',
        jp: { text: 'ぬいぐるみ' },
    },
    {
        id: '6603d5a3-bfd4-4924-bc3e-a4b5f0a75e53',
        type: 'noun',
        en: 'Animal food / Bait',
        pl: 'Karma dla zwierząt / Przynęta',
        jp: { text: '餌', pronunciation: 'えさ' },
    },
    {
        id: 'cbf70364-2c65-4647-b918-b11521e94c5e',
        type: 'noun',
        en: 'Santa Claus',
        pl: 'Święty Mikołaj',
        jp: { text: 'サンタ' },
    },
];

export const sakura5_10Bag: WordBag = {
    id: 'e3eeb06c-2cbd-4067-a074-046b54177149',
    name: 'Sakura #5.10',
    category: 'sakura',
    words: sakura_5_10,
};

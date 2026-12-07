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
        en: 'Animal feed / Bait',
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
    {
        id: 'cef4662e-3370-496e-92d4-aa0ff18eb6ca',
        type: 'adjective',
        adjective_type: 'i-adjective',
        en: 'Correct',
        pl: 'Poprawny',
        jp: { text: '正しい', pronunciation: 'ただしい' },
    },
    {
        id: '40071165-cb1a-40d6-846b-7aad666f0224',
        type: 'noun',
        en: 'Shape / Form',
        pl: 'Kształt / Forma',
        jp: { text: '形', pronunciation: 'かたち' },
    },
    {
        id: '457b04e8-af79-4534-9b5e-d88cd40f62c3',
        type: 'noun',
        en: 'Topic / Theme',
        pl: 'Temat',
        jp: { text: 'テーマ' },
    },
    {
        id: '4aac1a53-6998-45af-b4ae-fdc66f420e83',
        type: 'noun',
        en: 'Laptop',
        pl: 'Laptop',
        jp: { text: 'ノートパソコン' },
    },
];

export const sakura5_10Bag: WordBag = {
    id: 'e3eeb06c-2cbd-4067-a074-046b54177149',
    name: 'Sakura #5.10',
    category: 'sakura',
    words: sakura_5_10,
};

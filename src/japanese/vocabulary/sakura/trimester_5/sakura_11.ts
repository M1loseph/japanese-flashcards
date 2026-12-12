import type { TranslatedJapaneseText, WordBag } from '../../../types';

const sakura_5_11: TranslatedJapaneseText[] = [
    {
        id: 'a3ca60a7-cd88-4d1a-8470-9342f02f6aa5',
        type: 'noun',
        en: 'Subject',
        pl: 'Podmiot',
        jp: { text: '主語', pronunciation: 'しゅご' },
    },
    {
        id: '6a35f962-eabb-456d-86cb-5f0a9e16bdfd',
        type: 'particle',
        en: 'I wonder (at the end of a sentence)',
        pl: 'Zastanawiam się (końcówka zdania)',
        jp: { text: 'かな' },
    },
    {
        id: '38956489-3b58-4f44-96ff-ada87fac0834',
        type: 'noun',
        en: 'Plate',
        pl: 'Talerz',
        jp: { text: '皿', pronunciation: 'さら' },
    },
    {
        id: '5567e9fd-8f0f-4220-acaf-64a1260f0498',
        type: 'phrase',
        formality: 'formal',
        en: "I'm learning kanji from a teacher.",
        pl: 'Uczę się kanji od nauczyciela.',
        jp: { text: '先生に漢字を習っています。', pronunciation: 'せんせいにかんじをならっています。' },
    },
];

export const sakura5_11Bag: WordBag = {
    id: '7e505cfe-6c03-44ff-b58a-c946115fa2e9',
    name: 'Sakura #5.11',
    category: 'sakura',
    words: sakura_5_11,
};

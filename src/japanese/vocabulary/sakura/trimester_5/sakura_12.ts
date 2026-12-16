import type { TranslatedJapaneseText, WordBag } from '../../../types';

const sakura_5_12: TranslatedJapaneseText[] = [
    {
        id: 'd2f61de0-1bbf-48fe-a335-0f1b441c9c66',
        type: 'noun',
        en: 'Composition (of music) / Writing music',
        pl: 'Kompozycja (muzyki) / Pisanie muzyki',
        jp: { text: '作曲', pronunciation: 'さっきょく' },
    },
    {
        id: 'de8356d0-f7db-4158-9f36-4f446f7ca2f3',
        type: 'verb',
        verb_type: 'suru',
        transitivity: 'ambitransitive',
        en: 'To compose (music) / To write music',
        pl: 'Komponować (muzykę) / Pisać muzykę',
        jp: { text: '作曲する', pronunciation: 'さっきょくする' },
    },
    {
        id: '260a3454-f690-4698-965a-a78a5dbc8650',
        type: 'noun',
        en: 'Gift (formal)',
        pl: 'Prezent (formalny)',
        jp: { text: '贈り物', pronunciation: 'おくりもの' },
        description: 'This is used when giving a gift to a boss, coworkers etc.',
    },
    {
        id: '2332ba33-af49-42fe-8926-609483cd15fc',
        type: 'noun',
        en: 'Trash / Garbage',
        pl: 'Śmieci / Odpady',
        jp: { text: 'ゴミ' },
    },
    {
        id: 'af746932-feb7-431c-8b94-2d6e62a09559',
        type: 'verb',
        verb_type: 'suru',
        transitivity: 'intransitive',
        en: 'To greet',
        pl: 'Pozdrawiać / Witać',
        jp: { text: '挨拶する', pronunciation: 'あいさつする' },
    },
    {
        id: '991e3950-71ad-43de-8e8c-2e4743803269',
        type: 'noun',
        en: 'Atomic bomb',
        pl: 'Bomba atomowa',
        jp: { text: '原爆', pronunciation: 'げんばく' },
    },
];

export const sakura5_12Bag: WordBag = {
    id: 'db478728-be27-43c3-a654-abd5dbbe321f',
    name: 'Sakura #5.12',
    category: 'sakura',
    words: sakura_5_12,
};

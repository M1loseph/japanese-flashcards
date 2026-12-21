import type { TranslatedJapaneseText, WordBag } from '../types';

const akikoConversations_1: TranslatedJapaneseText[] = [
    {
        id: '04a7f409-e6d6-4b1b-b505-0db08e7856bd',
        type: 'noun',
        en: 'Star',
        pl: 'Gwiazda',
        jp: { text: '星', pronunciation: 'ほし' },
    },
    {
        id: 'c8600670-ea5c-49ad-a977-086d94bd01eb',
        type: 'adjective',
        adjective_type: 'na-adjective',
        en: 'Rich / Abundant / Wealthy',
        pl: 'Bogaty / Obfity / Zamożny',
        jp: { text: '豊か', pronunciation: 'ゆたか' },
    },
    {
        id: 'b73892e8-b286-431a-b6c9-4595333955ee',
        type: 'noun',
        en: 'Castle',
        pl: 'Zamek',
        jp: { text: '城', pronunciation: 'しろ' },
    },
    {
        id: 'a5503fbe-23f9-420c-ad8d-08934949b2d6',
        type: 'noun',
        en: 'Island',
        pl: 'Wyspa',
        jp: { text: '島', pronunciation: 'しま' },
    },
];

export const akikoConversations_1Bag: WordBag = {
    id: 'cc276e82-6354-41fc-b194-9536770f6427',
    name: 'Akiko N5 #1',
    category: 'other',
    words: akikoConversations_1,
};

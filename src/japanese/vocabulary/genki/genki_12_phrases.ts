import type { TranslatedJapaneseText, WordBag } from '../../types';

const genki_12_phrases: TranslatedJapaneseText[] = [
    {
        id: 'b9861147-f69b-4a68-a508-9637f89c00d0',
        type: 'phrase',
        formality: 'formal',
        en: "I'm interested in music.",
        pl: 'Interesuję się muzyką.',
        jp: { text: '音楽に興味があります。', pronunciation: 'おんがくにきょうみがあります。' },
    },
    {
        id: '69244b18-818a-4325-8c8c-1cbf3062057a',
        type: 'phrase',
        formality: 'formal',
        en: 'I have an exam tomorrow. (explanation)',
        pl: 'Jutro mam egzamin. (wyjaśnienie)',
        jp: { text: '明日テストがあるんです。', pronunciation: 'あしたテストがあるんです。' },
    },
    {
        id: 'dc6da191-26c8-4611-9f59-edebe03031ff',
        type: 'phrase',
        formality: 'formal',
        en: "I don't feel well today. (explanation)",
        pl: 'Dziś źle się czuję. (wyjaśnienie)',
        jp: { text: '今日は具合が悪いんです。', pronunciation: 'きょうはぐあいがわるいんです。' },
    },
    {
        id: '4d50c9b9-830c-44e9-a066-1ae6d1c9d3ac',
        type: 'phrase',
        formality: 'formal',
        en: "I'm a student. (explanation)",
        pl: 'Jestem studentem. (wyjaśnienie)',
        jp: { text: '学生なんです。', pronunciation: 'がくせいなんです。' },
    },
];

export const genki12PhrasesBag: WordBag = {
    id: '62b1ce4b-5718-4ade-b821-1c0a1d27a3fa',
    name: 'Genki #12 Phrases',
    category: 'genki',
    words: genki_12_phrases,
    cultureNotes: [
        {
            type: 'h3',
            text: 'Explanation form (んです)',
        },
        {
            type: 'p',
            text: [
                'The explanation form (',
                {
                    type: 'strong',
                    text: 'んです',
                },
                ') is used to give an explanation. You create it by adding ',
                {
                    type: 'strong',
                    text: 'んです',
                },
                ' to the end of a short form verb. For adjective, you add ',
                {
                    type: 'strong',
                    text: 'んです',
                },
                'for i adjectives and ',
                {
                    type: 'strong',
                    text: 'なんです',
                },
                ' for na adjectives and nouns. So for example the following two sentences use it:',
                {
                    type: 'ul',
                    text: ['バスが来なかったんです。', '寒いんです。', '元気なんです。'],
                },
            ],
        },
    ],
};

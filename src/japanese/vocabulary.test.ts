import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { availableWordBags } from './search.ts';
import type { TranslatedJapaneseText } from './types';

const uuidSchema = z.uuidv4();

describe('vocabulary', () => {
    it('all texts should not start or end with whitespace', () => {
        availableWordBags.forEach((bag) => {
            bag.words.forEach((word) => {
                const texts = [
                    word.en,
                    word.pl,
                    word.jp.text,
                    ...(typeof word.jp.pronunciation === 'string'
                        ? [word.jp.pronunciation]
                        : (word.jp.pronunciation ?? [])),
                ];
                texts.forEach((text) => {
                    expect(text).toBe(text.trim());
                });
            });
        });
    });

    it('all word ids should be valid uuids', () => {
        availableWordBags.forEach((bag) => {
            bag.words.forEach((word) => {
                expect(uuidSchema.safeParse(word.id).success).toBe(true);
            });
        });
    });

    it('all word ids should be unique', () => {
        const allWords: TranslatedJapaneseText[] = availableWordBags.flatMap((bag) => bag.words);
        const ids = allWords.map((word) => word.id);
        const uniqueIds = new Set(ids);

        expect(uniqueIds.size).toBe(ids.length);
    });

    it('all bag ids should be valid uuids', () => {
        availableWordBags.forEach((bag) => {
            expect(uuidSchema.safeParse(bag.id).success).toBe(true);
        });
    });

    it('all bag ids should be unique', () => {
        const bagIds = availableWordBags.map((bag) => bag.id);
        const uniqueBagIds = new Set(bagIds);
        expect(uniqueBagIds.size).toBe(bagIds.length);
    });

    it('all phrases that end with period in English or Polish should also end with period in Japanese', () => {
        // TODO: Remove the exception after fixing the inconsistent punctuation in this phrase
        const exceptions = new Set([
            '87cc4b6a-27a0-4c38-847e-32d3581088c0',
            '07f1820b-31fc-4a05-a932-f6e0278a6046',
            '67b581ee-e495-4fa7-8021-f7f2c038166b',
            '274f644a-d4cc-4575-b213-d8ac8761eb44',
            'ba4a046b-20e6-4388-b82c-284c0fb19849',
            '69244b18-818a-4325-8c8c-1cbf3062057a',
            'dc6da191-26c8-4611-9f59-edebe03031ff',
            '4d50c9b9-830c-44e9-a066-1ae6d1c9d3ac',
        ]);

        const shouldBeFilteredOut = (word: TranslatedJapaneseText) =>
            word.type === 'phrase' && word.formality !== 'does-not-apply' && !exceptions.has(word.id);

        const allowedPunctuationInPl = ['.', '!', '?'];
        const allowedPunctuationInEn = ['.', '!', '?'];
        const allowedPunctuationInJp = ['。', '！', '？', '…'];

        availableWordBags.forEach((bag) => {
            bag.words.forEach((word) => {
                if (!shouldBeFilteredOut(word)) {
                    return;
                }
                const endsWithPunctuationInEn = allowedPunctuationInEn.some((p) => word.en.endsWith(p));
                const endsWithPunctuationInPl = allowedPunctuationInPl.some((p) => word.pl.endsWith(p));
                const endsWithPunctuationInJpText = allowedPunctuationInJp.some((p) => word.jp.text.endsWith(p));
                const endsWithPunctuationInJpPronunciation = (() => {
                    const pronunciation = word.jp.pronunciation;
                    if (pronunciation === undefined) return false;
                    if (typeof pronunciation === 'string') {
                        return allowedPunctuationInJp.some((p) => pronunciation.endsWith(p));
                    } else {
                        return pronunciation.some((p) => allowedPunctuationInJp.some((punct) => p.endsWith(punct)));
                    }
                })();

                expect(
                    endsWithPunctuationInEn || endsWithPunctuationInPl,
                    `Phrase ${word.id} has inconsistent punctuation`,
                ).toBe(endsWithPunctuationInJpText);

                if (word.jp.pronunciation !== undefined) {
                    expect(
                        endsWithPunctuationInEn || endsWithPunctuationInPl,
                        `Phrase ${word.id} has inconsistent punctuation in pronunciation`,
                    ).toBe(endsWithPunctuationInJpPronunciation);
                }
            });
        });
    });

    it('all verbs in English should start with "To "', () => {
        const exceptions = new Set([
            'ec13d53d-740c-4f5d-a355-768e5412f4d4',
            '14193bce-f6e9-4f1d-8349-6ec9a819f378',
            '8127265d-70a6-410c-b9aa-5988577ee9ee',
        ]);
        availableWordBags.forEach((bag) => {
            bag.words.forEach((word) => {
                if (word.type !== 'verb' || exceptions.has(word.id)) {
                    return;
                }
                const translations = word.en.split('/');
                translations.forEach((translation) => {
                    expect(
                        translation.trim().startsWith('To '),
                        `Verb ${word.id} translation "${translation.trim()}" should start with "To "`,
                    ).toBe(true);
                });
            });
        });
    });

    it('all counting bags must have a question word', () => {
        const knownExceptions = new Set(['05253d28-8ebf-4793-bcb2-11b117a36f86']);
        const allowedQuestionWords = ['何', 'いくつ'];
        availableWordBags.forEach((bag) => {
            if (bag.category !== 'counting' || knownExceptions.has(bag.id)) {
                return;
            }
            const hasQuestionWord = bag.words.some((word) =>
                allowedQuestionWords.some((qw) => word.jp.text.includes(qw)),
            );
            expect(hasQuestionWord, `Counting bag ${bag.name} should have a question word`).toBe(true);
        });
    });
});

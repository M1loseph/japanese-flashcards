import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { type ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { availableWordBags } from '../../japanese/index.ts';
import { MINIMUM_LEVEL } from './Stages.ts';
import {
    useAddNewWordsToSRS,
    useAllSRSWords,
    useMarkWordsAsReviewedBatch,
    useMergeSRSWords,
    useReplaceSRSWords,
    useSRSWord,
    useSRSWords,
} from './srsHooks.ts';
import { db } from './srsdb.ts';
import { WordLearningProgress, WordLearningProgressEntity } from './types.ts';

const createQueryClient = () =>
    new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    });

const createWrapper = (queryClient: QueryClient) => {
    return ({ children }: { children: ReactNode }) => {
        return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
    };
};

const createProgress = (
    wordId: string,
    overrides: Partial<WordLearningProgressEntity> = {},
): WordLearningProgressEntity => ({
    wordId,
    lastReviewed: new Date('2026-01-01T00:00:00.000Z'),
    nextReview: new Date('2026-01-02T00:00:00.000Z'),
    level: 2,
    ...overrides,
});

const getWordBag = (minimumWords = 1) => {
    const wordBag = availableWordBags.find((bag) => bag.words.length >= minimumWords);

    if (!wordBag) {
        throw new Error(`Expected a word bag with at least ${minimumWords} words.`);
    }

    return wordBag;
};

beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-01-01T00:00:00.000Z'));
});

afterEach(async () => {
    vi.useRealTimers();
    await db.wordProgress.clear();
});

describe('SRS hooks', () => {
    describe('addWordsToSRS', () => {
        it('creates minimum-level progress records and returns the number added', async () => {
            const wordBag = getWordBag(2);
            const wordIds = wordBag.words.slice(0, 2).map((word) => word.id);
            const now = new Date('2026-01-01T00:00:00.000Z');

            const queryClient = createQueryClient();
            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), {
                wrapper: createWrapper(queryClient),
            });
            const srsWords = renderHook(() => useSRSWords(), { wrapper: createWrapper(queryClient) });

            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync(wordIds);
            });

            await waitFor(() => expect(addNewWordstoSRS.result.current.isSuccess).toBe(true));
            await waitFor(() => expect(srsWords.result.current.isSuccess).toBe(true));

            const records = await srsWords.result.current.data;

            expect(records).toBeDefined();
            expect(records).toHaveLength(2);
            expect(records?.map((record) => record.wordId)).toEqual(wordIds);
            expect(records?.every((record) => record instanceof WordLearningProgress)).toBe(true);
            expect(records?.map((record) => record.toEntity())).toEqual(
                wordIds.map((wordId) => ({
                    wordId,
                    lastReviewed: undefined,
                    nextReview: now,
                    level: MINIMUM_LEVEL,
                })),
            );
        });

        it('does nothing for an empty list', async () => {
            const queryClient = createQueryClient();
            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), { wrapper: createWrapper(queryClient) });
            const srsWords = renderHook(() => useSRSWords(), { wrapper: createWrapper(queryClient) });
            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync([]);
            });
            await waitFor(() => expect(addNewWordstoSRS.result.current.isSuccess).toBe(true));
            await waitFor(() => expect(srsWords.result.current.isSuccess).toBe(true));

            expect(srsWords.result.current.data).toEqual([]);
        });

        it('propagates duplicate word ID failures', async () => {
            const wordId = getWordBag().words[0].id;
            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), {
                wrapper: createWrapper(createQueryClient()),
            });
            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync([wordId]);
            });
            await waitFor(() => expect(addNewWordstoSRS.result.current.isSuccess).toBe(true));
            await expect(
                act(async () => {
                    await addNewWordstoSRS.result.current.mutateAsync([wordId]);
                }),
            ).rejects.toThrow();
        });
    });

    describe('useSRSWords', () => {
        it('returns all valid progress records', async () => {
            const queryClient = createQueryClient();
            const wordBag = getWordBag(2);
            const insertedWords = wordBag.words.slice(0, 2);

            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), { wrapper: createWrapper(queryClient) });
            const sRSWords = renderHook(() => useSRSWords(), { wrapper: createWrapper(queryClient) });
            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync(insertedWords.map((word) => word.id));
            });
            await waitFor(() => expect(sRSWords.result.current.isSuccess).toBe(true));

            expect(sRSWords.result.current.data?.map((record) => record.toEntity())).toEqual([
                {
                    wordId: insertedWords[0].id,
                    level: MINIMUM_LEVEL,
                    lastReviewed: undefined,
                    nextReview: new Date('2026-01-01T00:00:00.000Z'),
                },
                {
                    wordId: insertedWords[1].id,
                    level: MINIMUM_LEVEL,
                    lastReviewed: undefined,
                    nextReview: new Date('2026-01-01T00:00:00.000Z'),
                },
            ]);
            expect(
                queryClient.getQueryCache().find({ queryKey: ['databaseWords', 'filtered'] })?.observers[0]?.options
                    .staleTime,
            ).toBe(5 * 60 * 1000);
        });

        it('filters out unavailable progress records without deleting or changing them', async () => {
            const validWordId = getWordBag().words[0].id;
            const unavailableRecord = createProgress('missing-vocabulary-word');
            const validRecord = createProgress(validWordId);
            await db.wordProgress.bulkAdd([validRecord, unavailableRecord]);

            const srsWords = renderHook(() => useSRSWords(), { wrapper: createWrapper(createQueryClient()) });

            await waitFor(() => expect(srsWords.result.current.isSuccess).toBe(true));

            expect(srsWords.result.current.data?.map((record) => record.wordId)).toEqual([validWordId]);
            expect(await db.wordProgress.get({ wordId: unavailableRecord.wordId })).toEqual(unavailableRecord);
            expect(await db.wordProgress.count()).toBe(2);
        });
    });

    describe('useAllSRSWords', () => {
        it('returns all stored progress records, including unavailable words', async () => {
            const validRecord = createProgress(getWordBag().words[0].id);
            const unavailableRecord = createProgress('missing-vocabulary-word');
            await db.wordProgress.bulkAdd([validRecord, unavailableRecord]);

            const allSrsWords = renderHook(() => useAllSRSWords(), { wrapper: createWrapper(createQueryClient()) });

            await waitFor(() => expect(allSrsWords.result.current.isSuccess).toBe(true));

            expect(allSrsWords.result.current.data).toHaveLength(2);
            expect(allSrsWords.result.current.data?.map((record) => record.toEntity())).toEqual(
                expect.arrayContaining([
                    expect.objectContaining(validRecord),
                    expect.objectContaining(unavailableRecord),
                ]),
            );
        });
    });

    describe('useAddNewWordsToSRS', () => {
        it('adds only missing words from the preferred bags and invalidates the words query', async () => {
            const wordBag = getWordBag(3);
            const existingWordId = wordBag.words[0].id;
            const queryClient = createQueryClient();
            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), {
                wrapper: createWrapper(queryClient),
            });
            const srsWords = renderHook(() => useSRSWords(), { wrapper: createWrapper(queryClient) });
            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync([existingWordId]);
            });

            const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');
            const addNewWordsToSRS = renderHook(() => useAddNewWordsToSRS(), {
                wrapper: createWrapper(queryClient),
            });

            await act(async () => {
                await addNewWordsToSRS.result.current.mutateAsync([wordBag.words[1].id, wordBag.words[2].id]);
            });
            await waitFor(() => expect(addNewWordsToSRS.result.current.isSuccess).toBe(true));
            await waitFor(() => expect(srsWords.result.current.isSuccess).toBe(true));

            const records = srsWords.result.current.data;
            const preferredWordIds = new Set(wordBag.words.map((word) => word.id));

            expect(records).toHaveLength(3);
            expect(records?.map((record) => record.wordId)).toContain(existingWordId);
            expect(records?.every((record) => preferredWordIds.has(record.wordId))).toBe(true);
            expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: ['databaseWords'] });
        });
    });

    describe('useReplaceSRSWords', () => {
        it('replaces all records and invalidates the words query', async () => {
            const wordBag = getWordBag(3);
            const queryClient = createQueryClient();
            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), { wrapper: createWrapper(queryClient) });
            const sRSWords = renderHook(() => useSRSWords(), { wrapper: createWrapper(queryClient) });
            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync([wordBag.words[0].id]);
            });
            await waitFor(() => expect(addNewWordstoSRS.result.current.isSuccess).toBe(true));

            const replacementRecords = wordBag.words
                .slice(1, 3)
                .map((word, index) => createProgress(word.id, { level: index + 3 }))
                .map((progress) => new WordLearningProgress(progress));
            const replaceSRSWords = renderHook(() => useReplaceSRSWords(), {
                wrapper: createWrapper(queryClient),
            });

            await act(async () => {
                await replaceSRSWords.result.current.mutateAsync(replacementRecords);
            });
            await waitFor(() => expect(replaceSRSWords.result.current.isSuccess).toBe(true));
            await waitFor(() => expect(sRSWords.result.current.isSuccess).toBe(true));

            expect(sRSWords.result.current.data).toEqual(replacementRecords);
        });

        it('stores the exact UTC review time from a read model', async () => {
            const wordId = getWordBag().words[0].id;
            const progress = createProgress(wordId, { nextReview: new Date('2026-01-02T10:31:45.678Z') });
            const review = new WordLearningProgress(progress);
            const replaceSRSWords = renderHook(() => useReplaceSRSWords(), {
                wrapper: createWrapper(createQueryClient()),
            });

            await act(async () => {
                await replaceSRSWords.result.current.mutateAsync([review]);
            });

            await waitFor(() => expect(replaceSRSWords.result.current.isSuccess).toBe(true));

            expect(await db.wordProgress.get({ wordId })).toEqual(progress);
        });

        it('clears all records when given an empty replacement', async () => {
            const wordBag = getWordBag(1);
            const queryClient = createQueryClient();
            const sRSWords = renderHook(() => useSRSWords(), { wrapper: createWrapper(queryClient) });
            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), { wrapper: createWrapper(queryClient) });
            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync([wordBag.words[0].id]);
            });
            const replaceSRSWords = renderHook(() => useReplaceSRSWords(), {
                wrapper: createWrapper(queryClient),
            });

            await act(async () => {
                await replaceSRSWords.result.current.mutateAsync([]);
            });
            await waitFor(() => expect(replaceSRSWords.result.current.isSuccess).toBe(true));
            await waitFor(() => expect(sRSWords.result.current.isSuccess).toBe(true));

            expect(sRSWords.result.current.data).toEqual([]);
        });
    });

    describe('useMergeSRSWords', () => {
        it('keeps unchanged entries, upgrades higher imported levels, and adds missing entries', async () => {
            const existingRecords = [
                createProgress('not-in-backup', { level: 2 }),
                createProgress('same-level', { level: 3 }),
                createProgress('higher-current-level', { level: 4 }),
                createProgress('upgraded', { level: 1 }),
            ];
            await db.wordProgress.bulkAdd(existingRecords);

            const importedWords = [
                new WordLearningProgress(createProgress('same-level', { level: 3 })),
                new WordLearningProgress(createProgress('higher-current-level', { level: 2 })),
                new WordLearningProgress(createProgress('upgraded', { level: 5 })),
                new WordLearningProgress(createProgress('new', { level: 0 })),
            ];
            const mergeSRSWords = renderHook(() => useMergeSRSWords(), {
                wrapper: createWrapper(createQueryClient()),
            });

            await act(async () => {
                await mergeSRSWords.result.current.mutateAsync(importedWords);
            });

            await waitFor(() => expect(mergeSRSWords.result.current.isSuccess).toBe(true));

            expect(await db.wordProgress.count()).toBe(5);
            expect(await db.wordProgress.toArray()).toEqual(
                expect.arrayContaining([
                    existingRecords[0],
                    existingRecords[1],
                    existingRecords[2],
                    createProgress('upgraded', { level: 5 }),
                    createProgress('new', { level: 0 }),
                ]),
            );
        });
    });

    describe('useSRSWord', () => {
        it('returns the stored progress record for its word ID', async () => {
            const wordId = getWordBag().words[0].id;
            const queryClient = createQueryClient();
            const addNewWordstoSRS = renderHook(() => useAddNewWordsToSRS(), { wrapper: createWrapper(queryClient) });
            await act(async () => {
                await addNewWordstoSRS.result.current.mutateAsync([wordId]);
            });

            const sRSWord = renderHook(() => useSRSWord(wordId), { wrapper: createWrapper(queryClient) });

            await waitFor(() => expect(sRSWord.result.current.isSuccess).toBe(true));

            expect(sRSWord.result.current.data).toBeInstanceOf(WordLearningProgress);
            expect(sRSWord.result.current.data?.toEntity()).toEqual({
                wordId,
                level: MINIMUM_LEVEL,
                lastReviewed: undefined,
                nextReview: new Date('2026-01-01T00:00:00.000Z'),
            });
        });

        it('returns null rather than undefined for a missing word ID', async () => {
            const queryClient = createQueryClient();

            const sRSWord = renderHook(() => useSRSWord('not-in-progress'), { wrapper: createWrapper(queryClient) });

            await waitFor(() => expect(sRSWord.result.current.isSuccess).toBe(true));

            expect(sRSWord.result.current.data).toBeNull();
        });

        it('returns null for an unavailable word without deleting its stored progress', async () => {
            const unavailableRecord = createProgress('missing-vocabulary-word');
            await db.wordProgress.add(unavailableRecord);

            const srsWord = renderHook(() => useSRSWord(unavailableRecord.wordId), {
                wrapper: createWrapper(createQueryClient()),
            });

            await waitFor(() => expect(srsWord.result.current.isSuccess).toBe(true));

            expect(srsWord.result.current.data).toBeNull();
            expect(await db.wordProgress.get({ wordId: unavailableRecord.wordId })).toEqual(unavailableRecord);
        });
    });

    describe('useMarkWordsAsReviewedBatch', () => {
        it('uses the current system time when adding and reviewing a word', async () => {
            const wordId = getWordBag().words[0].id;
            const queryClient = createQueryClient();
            const addWords = renderHook(() => useAddNewWordsToSRS(), { wrapper: createWrapper(queryClient) });
            const reviewWords = renderHook(() => useMarkWordsAsReviewedBatch(), {
                wrapper: createWrapper(queryClient),
            });

            vi.setSystemTime(new Date('2026-02-01T10:00:00.000Z'));
            await act(async () => {
                await addWords.result.current.mutateAsync([wordId]);
            });
            expect((await db.wordProgress.get({ wordId }))?.nextReview).toEqual(new Date('2026-02-01T10:00:00.000Z'));

            vi.setSystemTime(new Date('2026-02-02T10:00:00.000Z'));
            await act(async () => {
                await reviewWords.result.current.mutateAsync([{ wordId, correct: true }]);
            });
            expect(await db.wordProgress.get({ wordId })).toEqual({
                wordId,
                level: 1,
                lastReviewed: new Date('2026-02-02T10:00:00.000Z'),
                nextReview: new Date('2026-02-02T14:00:00.000Z'),
            });
        });

        it('uses level one delay after a correct level-zero review', async () => {
            const wordId = getWordBag().words[0].id;
            const queryClient = createQueryClient();
            const replaceSRSWords = renderHook(() => useReplaceSRSWords(), { wrapper: createWrapper(queryClient) });
            const sRSWord = renderHook(() => useSRSWord(wordId), { wrapper: createWrapper(queryClient) });
            const markWordsAsReviewed = renderHook(() => useMarkWordsAsReviewedBatch(), {
                wrapper: createWrapper(queryClient),
            });

            await act(async () => {
                await replaceSRSWords.result.current.mutateAsync([
                    new WordLearningProgress(createProgress(wordId, { level: MINIMUM_LEVEL })),
                ]);
            });
            await waitFor(() => expect(sRSWord.result.current.data).not.toBeNull());

            await act(async () => {
                await markWordsAsReviewed.result.current.mutateAsync([{ wordId, correct: true }]);
            });

            await waitFor(() =>
                expect(sRSWord.result.current.data?.toEntity()).toEqual({
                    wordId,
                    level: 1,
                    lastReviewed: new Date('2026-01-01T00:00:00.000Z'),
                    nextReview: new Date('2026-01-01T04:00:00.000Z'),
                }),
            );
        });

        it('makes a word immediately available after an incorrect level-one review', async () => {
            const wordId = getWordBag().words[0].id;
            const queryClient = createQueryClient();
            const replaceSRSWords = renderHook(() => useReplaceSRSWords(), { wrapper: createWrapper(queryClient) });
            const sRSWord = renderHook(() => useSRSWord(wordId), { wrapper: createWrapper(queryClient) });
            const markWordsAsReviewed = renderHook(() => useMarkWordsAsReviewedBatch(), {
                wrapper: createWrapper(queryClient),
            });

            await act(async () => {
                await replaceSRSWords.result.current.mutateAsync([
                    new WordLearningProgress(createProgress(wordId, { level: 1 })),
                ]);
            });
            await waitFor(() => expect(sRSWord.result.current.data).not.toBeNull());

            await act(async () => {
                await markWordsAsReviewed.result.current.mutateAsync([{ wordId, correct: false }]);
            });

            await waitFor(() =>
                expect(sRSWord.result.current.data?.toEntity()).toEqual({
                    wordId,
                    level: MINIMUM_LEVEL,
                    lastReviewed: new Date('2026-01-01T00:00:00.000Z'),
                    nextReview: new Date('2026-01-01T00:00:00.000Z'),
                }),
            );
        });
    });
});

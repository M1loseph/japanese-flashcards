import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import dayjs from '../../dayjs.ts';
import { findWordById } from '../../japanese/search.ts';
import { useTimeContext } from '../Time/index.ts';
import { db } from './srsdb.ts';
import { planSRSImportMerge } from './srsImport.ts';
import { MAXIMUM_LEVEL, MINIMUM_LEVEL, SRS_STAGES } from './Stages.ts';
import { WordLearningProgress } from './types.ts';

const addWordsToSRS = async (wordIds: readonly string[], now: Date) => {
    const newProgressEntries = wordIds.map((wordId) => ({
        wordId,
        lastReviewed: undefined,
        nextReview: now,
        level: MINIMUM_LEVEL,
    }));
    await db.wordProgress.bulkAdd(newProgressEntries);
};

export const useSRSWords = () => {
    return useQuery({
        queryKey: ['databaseWords', 'filtered'],
        staleTime: dayjs.duration(5, 'minutes').asMilliseconds(),
        queryFn: async () => {
            const words = await db.wordProgress.toArray();
            return words
                .filter((word) => findWordById(word.wordId) !== undefined)
                .map((word) => new WordLearningProgress(word));
        },
    });
};

export const useAllSRSWords = () => {
    return useQuery({
        queryKey: ['databaseWords', 'all'],
        staleTime: dayjs.duration(5, 'minutes').asMilliseconds(),
        queryFn: async () => {
            const words = await db.wordProgress.toArray();
            return words.map((word) => new WordLearningProgress(word));
        },
    });
};

export const useAddNewWordsToSRS = () => {
    const queryClient = useQueryClient();
    const timeProvider = useTimeContext();

    return useMutation({
        mutationKey: ['addNewWordsToSRS'],
        mutationFn: async (wordIds: readonly string[]) => {
            const now = timeProvider.currentTime();
            await addWordsToSRS(wordIds, now);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['databaseWords'] });
            queryClient.invalidateQueries({ queryKey: ['srsWord'] });
        },
    });
};

export const useReplaceSRSWords = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: ['replaceSRSWords'],
        mutationFn: async (newWords: readonly WordLearningProgress[]) => {
            const entities = newWords.map((word) => word.toEntity());
            await db.transaction('rw', db.wordProgress, async () => {
                await db.wordProgress.clear();
                await db.wordProgress.bulkAdd(entities);
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['databaseWords'] });
            queryClient.invalidateQueries({ queryKey: ['srsWord'] });
        },
    });
};

export const useMergeSRSWords = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationKey: ['mergeSRSWords'],
        mutationFn: async (importedWords: readonly WordLearningProgress[]) => {
            const importedEntities = importedWords.map((word) => word.toEntity());

            await db.transaction('rw', db.wordProgress, async () => {
                const existingWords = await db.wordProgress.toArray();
                const mergePlan = planSRSImportMerge(existingWords, importedEntities);
                const wordsToSave = [...mergePlan.mergedWords, ...mergePlan.addedWords];

                if (wordsToSave.length === 0) return;
                await db.wordProgress.bulkPut(wordsToSave);
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['databaseWords'] });
            queryClient.invalidateQueries({ queryKey: ['srsWord'] });
        },
    });
};

export const useSRSWord = (wordId: string) => {
    return useQuery<WordLearningProgress | null>({
        queryKey: ['srsWord', wordId],
        queryFn: async () => {
            const result = await db.wordProgress.get({ wordId });
            if (!result || !findWordById(wordId)) return null;

            return new WordLearningProgress(result);
        },
    });
};

const markWordAsReviewed = async (wordId: string, correct: boolean, now: Date) => {
    const word = await db.wordProgress.get({ wordId });
    if (!word) return;

    let level = word.level;

    if (correct) {
        level = Math.min(level + 1, MAXIMUM_LEVEL);
    } else {
        level = Math.max(level - 2, MINIMUM_LEVEL);
    }

    const timeToNextReview = SRS_STAGES[level].waitDuration().asMilliseconds();
    const nextReview = new Date(now.getTime() + timeToNextReview);

    await db.wordProgress.put({
        wordId: word.wordId,
        lastReviewed: now,
        nextReview,
        level,
    });
};

export const useMarkWordsAsReviewedBatch = () => {
    const queryClient = useQueryClient();
    const timeProvider = useTimeContext();

    return useMutation({
        mutationKey: ['markWordsAsReviewedBatch '],
        mutationFn: async (reviews: { wordId: string; correct: boolean }[]) => {
            await db.transaction('rw', db.wordProgress, async () => {
                for (const { wordId, correct } of reviews) {
                    await markWordAsReviewed(wordId, correct, timeProvider.currentTime());
                }
            });
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['databaseWords'] });
            queryClient.invalidateQueries({ queryKey: ['srsWord'] });
        },
    });
};

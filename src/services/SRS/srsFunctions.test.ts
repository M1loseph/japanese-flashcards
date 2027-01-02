import { describe, expect, it } from 'vitest';
import { generateUpcomingReviewSchedule, listWordsToReview } from './srsFunctions.ts';
import { WordLearningProgress, WordLearningProgressEntity } from './types.ts';

const makeWord = (nextReview: Date, level = 1): WordLearningProgressEntity => ({
    wordId: nextReview.toISOString(),
    nextReview,
    level,
});

describe('listWordsToReview', () => {
    it('includes a level-zero word immediately after it is added', () => {
        const addedAt = new Date(2026, 8, 20, 14, 45);
        const review = new WordLearningProgress(makeWord(addedAt, 0));

        expect(listWordsToReview([review], addedAt)).toEqual([review.wordId]);
    });

    it('uses the same rounded review time as the schedule', () => {
        const reviews = [
            new Date(2026, 8, 20, 14, 29),
            new Date(2026, 8, 20, 14, 30),
            new Date(2026, 8, 20, 14, 31),
        ].map((nextReview) => new WordLearningProgress(makeWord(nextReview)));

        expect(listWordsToReview(reviews, new Date(2026, 8, 20, 14, 59))).toEqual([reviews[0].wordId]);
        expect(listWordsToReview(reviews, new Date(2026, 8, 20, 15, 0))).toEqual(
            reviews.map((review) => review.wordId),
        );
    });

    it('excludes Sage words from due reviews when requested', () => {
        const now = new Date(2026, 8, 20, 14, 0);
        const reviews = [
            new WordLearningProgress({ wordId: 'sage-word', nextReview: now, level: 9 }),
            new WordLearningProgress({ wordId: 'master-word', nextReview: now, level: 8 }),
        ];

        expect(listWordsToReview(reviews, now)).toEqual(['sage-word', 'master-word']);
        expect(listWordsToReview(reviews, now, true)).toEqual(['master-word']);
    });
});

describe('generateUpcomingReviewSchedule', () => {
    it('groups future reviews by their rounded local calendar day and hour', () => {
        const now = new Date(2026, 8, 20, 14, 30);
        const reviews = [
            new Date(2026, 8, 20, 14, 29),
            new Date(2026, 8, 20, 14, 30),
            new Date(2026, 8, 20, 15, 0),
            new Date(2026, 8, 20, 18, 42),
            new Date(2026, 8, 26, 23, 0),
            new Date(2026, 8, 27, 0, 0),
        ].map((nextReview) => new WordLearningProgress(makeWord(nextReview)));
        const schedule = generateUpcomingReviewSchedule(reviews, now);

        expect(schedule.map((day) => day.reviewCount)).toEqual([3, 0, 0, 0, 0, 0, 1]);
        expect(schedule[0].hourlyReviewCounts[15]).toBe(2);
        expect(schedule[0].hourlyReviewCounts[19]).toBe(1);
        expect(schedule[6].hourlyReviewCounts[23]).toBe(1);
    });

    it('moves a rounded review into the next local day when needed', () => {
        const review = new WordLearningProgress(makeWord(new Date(2026, 8, 20, 23, 30)));
        const schedule = generateUpcomingReviewSchedule([review], new Date(2026, 8, 20, 23, 0));

        expect(schedule[0].reviewCount).toBe(0);
        expect(schedule[1].reviewCount).toBe(1);
        expect(schedule[1].hourlyReviewCounts[0]).toBe(1);
    });

    it('excludes Sage words from upcoming reviews when requested', () => {
        const now = new Date(2026, 8, 20, 14, 0);
        const reviews = [
            new WordLearningProgress({ wordId: 'sage-word', nextReview: new Date(2026, 8, 20, 16, 0), level: 9 }),
            new WordLearningProgress({ wordId: 'master-word', nextReview: new Date(2026, 8, 20, 17, 0), level: 8 }),
        ];

        const unfilteredSchedule = generateUpcomingReviewSchedule(reviews, now);
        const schedule = generateUpcomingReviewSchedule(reviews, now, true);

        expect(unfilteredSchedule[0].reviewCount).toBe(2);
        expect(schedule[0].reviewCount).toBe(1);
        expect(schedule[0].hourlyReviewCounts[17]).toBe(1);
    });
});

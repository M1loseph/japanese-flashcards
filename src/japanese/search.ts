import { toRomaji } from 'wanakana';
import type { TranslationLanguage } from '../types/TranslationLanguage';
import type { TranslatedJapaneseText, WordBag } from './types';
import { akikoConversations_1Bag } from './vocabulary/akikoConversation.ts';
import { countingAgeBag } from './vocabulary/counting/countingAge.ts';
import { countingBigThingsBag } from './vocabulary/counting/countingBigThings.ts';
import { countingBirdsBag } from './vocabulary/counting/countingBirds.ts';
import { countingBooksBag } from './vocabulary/counting/countingBooks.ts';
import { countingCountriesBag } from './vocabulary/counting/countingCountries.ts';
import { countingCupsBag } from './vocabulary/counting/countingCups.ts';
import { countingFloorsBag } from './vocabulary/counting/countingFloors.ts';
import { countingLoavesOfBreadBag } from './vocabulary/counting/countingLoavesOfBread.ts';
import { countingLongCylindricalThingsBag } from './vocabulary/counting/countingLongCylindricalThings.ts';
import { countingPeopleBag } from './vocabulary/counting/countingPeople.ts';
import { countingPeoplePoliteBag } from './vocabulary/counting/countingPeoplePolite.ts';
import { countingRepetitiveActionsBag } from './vocabulary/counting/countingRepetitiveActions.ts';
import { countingSmallAndMediumAnimalsBag } from './vocabulary/counting/countingSmallAndMediumAnimals.ts';
import { countingSmallThingsBag } from './vocabulary/counting/countingSmallThings.ts';
import { countingThinObjectsBag } from './vocabulary/counting/countingThinObjects.ts';
import { numbersBag } from './vocabulary/counting/numbers.ts';
import { ordinalNumbersBag } from './vocabulary/counting/ordinalNumbers.ts';
import { dual10Bag } from './vocabulary/dual/dual_10.ts';
import { dual11Bag } from './vocabulary/dual/dual_11.ts';
import { dual12Bag } from './vocabulary/dual/dual_12.ts';
import { dual13Bag } from './vocabulary/dual/dual_13.ts';
import { dual14Bag } from './vocabulary/dual/dual_14.ts';
import { dual1_4Bag } from './vocabulary/dual/dual_1_4.ts';
import { dual5_7Bag } from './vocabulary/dual/dual_5_7.ts';
import { dual8Bag } from './vocabulary/dual/dual_8.ts';
import { dual9Bag } from './vocabulary/dual/dual_9.ts';
import { duolingo1Bag } from './vocabulary/duolingo/duolingo_1.ts';
import { duolingo10Bag } from './vocabulary/duolingo/duolingo_10.ts';
import { duolingo11Bag } from './vocabulary/duolingo/duolingo_11.ts';
import { duolingo12Bag } from './vocabulary/duolingo/duolingo_12.ts';
import { duolingo13Bag } from './vocabulary/duolingo/duolingo_13.ts';
import { duolingo14Bag } from './vocabulary/duolingo/duolingo_14.ts';
import { duolingo15Bag } from './vocabulary/duolingo/duolingo_15.ts';
import { duolingo16Bag } from './vocabulary/duolingo/duolingo_16.ts';
import { duolingo2Bag } from './vocabulary/duolingo/duolingo_2.ts';
import { duolingo3Bag } from './vocabulary/duolingo/duolingo_3.ts';
import { duolingo4Bag } from './vocabulary/duolingo/duolingo_4.ts';
import { duolingo5Bag } from './vocabulary/duolingo/duolingo_5.ts';
import { duolingo6Bag } from './vocabulary/duolingo/duolingo_6.ts';
import { duolingo7Bag } from './vocabulary/duolingo/duolingo_7.ts';
import { duolingo8Bag } from './vocabulary/duolingo/duolingo_8.ts';
import { duolingo9Bag } from './vocabulary/duolingo/duolingo_9.ts';
import { directionsBag } from './vocabulary/essential/directions.ts';
import { familyBag } from './vocabulary/essential/family.ts';
import { genki0Bag } from './vocabulary/genki/genki_0.tsx';
import { genki1Bag } from './vocabulary/genki/genki_1.ts';
import { genki10Bag } from './vocabulary/genki/genki_10.ts';
import { genki10PhrasesBag } from './vocabulary/genki/genki_10_phrases.ts';
import { genki11Bag } from './vocabulary/genki/genki_11.ts';
import { genki12Bag } from './vocabulary/genki/genki_12.ts';
import { genki12PhrasesBag } from './vocabulary/genki/genki_12_phrases.ts';
import { genki13Bag } from './vocabulary/genki/genki_13.ts';
import { genki1MajorsBag } from './vocabulary/genki/genki_1_majors.ts';
import { genki2Bag } from './vocabulary/genki/genki_2.ts';
import { genki3Bag } from './vocabulary/genki/genki_3.ts';
import { genki4Bag } from './vocabulary/genki/genki_4.ts';
import { genki5Bag } from './vocabulary/genki/genki_5.ts';
import { genki5AdjectivesBag } from './vocabulary/genki/genki_5_adjectives.ts';
import { genki6Bag } from './vocabulary/genki/genki_6.ts';
import { genki6PhrasesBag } from './vocabulary/genki/genki_6_phrases.ts';
import { genki7Bag } from './vocabulary/genki/genki_7.ts';
import { genki7PhrasesBag } from './vocabulary/genki/genki_7_phrases.ts';
import { genki8Bag } from './vocabulary/genki/genki_8.ts';
import { genki8PhrasesBag } from './vocabulary/genki/genki_8_phrases.ts';
import { genki9Bag } from './vocabulary/genki/genki_9.ts';
import { cardinalDirectionsBag } from './vocabulary/geography/cardinalDirections.ts';
import { continentsBag } from './vocabulary/geography/continents.ts';
import { countriesAsiaBag } from './vocabulary/geography/countriesAsia.ts';
import { countriesEuropeBag } from './vocabulary/geography/countriesEurope.ts';
import { planetsBag } from './vocabulary/geography/planets.ts';
import { survivalPhrases_1Bag } from './vocabulary/japanesePod101/survivalPhrases_1.ts';
import { japaneseWithShun_1Bag } from './vocabulary/japaneseWithShun/japaneseWithShun_1.ts';
import { sakura1_1Bag } from './vocabulary/sakura/trimester_1/sakura_1.ts';
import { sakura1_10Bag } from './vocabulary/sakura/trimester_1/sakura_10.ts';
import { sakura1_11Bag } from './vocabulary/sakura/trimester_1/sakura_11.ts';
import { sakura1_12Bag } from './vocabulary/sakura/trimester_1/sakura_12.ts';
import { sakura1_2Bag } from './vocabulary/sakura/trimester_1/sakura_2.ts';
import { sakura1_3Bag } from './vocabulary/sakura/trimester_1/sakura_3.ts';
import { sakura1_4Bag } from './vocabulary/sakura/trimester_1/sakura_4.ts';
import { sakura1_5Bag } from './vocabulary/sakura/trimester_1/sakura_5.ts';
import { sakura1_6Bag } from './vocabulary/sakura/trimester_1/sakura_6.ts';
import { sakura1_7Bag } from './vocabulary/sakura/trimester_1/sakura_7.ts';
import { sakura1_8Bag } from './vocabulary/sakura/trimester_1/sakura_8.ts';
import { sakura1_8AnimalsBag } from './vocabulary/sakura/trimester_1/sakura_8_animals.ts';
import { sakura1_8FruitsAndVegetablesBag } from './vocabulary/sakura/trimester_1/sakura_8_fruitsAndVegetables.ts';
import { sakura1_8SportsBag } from './vocabulary/sakura/trimester_1/sakura_8_sports.ts';
import { sakura1_9Bag } from './vocabulary/sakura/trimester_1/sakura_9.ts';
import { sakura2_1Bag } from './vocabulary/sakura/trimester_2/sakura_1.ts';
import { sakura2_10Bag } from './vocabulary/sakura/trimester_2/sakura_10.ts';
import { sakura2_11Bag } from './vocabulary/sakura/trimester_2/sakura_11.ts';
import { sakura2_12Bag } from './vocabulary/sakura/trimester_2/sakura_12.ts';
import { sakura2_2Bag } from './vocabulary/sakura/trimester_2/sakura_2.ts';
import { sakura2_3Bag } from './vocabulary/sakura/trimester_2/sakura_3.ts';
import { sakura2_4Bag } from './vocabulary/sakura/trimester_2/sakura_4.ts';
import { sakura2_5Bag } from './vocabulary/sakura/trimester_2/sakura_5.ts';
import { sakura2_6Bag } from './vocabulary/sakura/trimester_2/sakura_6.ts';
import { sakura2_7Bag } from './vocabulary/sakura/trimester_2/sakura_7.ts';
import { sakura2_8Bag } from './vocabulary/sakura/trimester_2/sakura_8.ts';
import { sakura2_9Bag } from './vocabulary/sakura/trimester_2/sakura_9.ts';
import { sakura3_1Bag } from './vocabulary/sakura/trimester_3/sakura_1.ts';
import { sakura3_10Bag } from './vocabulary/sakura/trimester_3/sakura_10.ts';
import { sakura3_11Bag } from './vocabulary/sakura/trimester_3/sakura_11.ts';
import { sakura3_12Bag } from './vocabulary/sakura/trimester_3/sakura_12.ts';
import { sakura3_2Bag } from './vocabulary/sakura/trimester_3/sakura_2.ts';
import { sakura3_3Bag } from './vocabulary/sakura/trimester_3/sakura_3.ts';
import { sakura3_4Bag } from './vocabulary/sakura/trimester_3/sakura_4.ts';
import { sakura3_5Bag } from './vocabulary/sakura/trimester_3/sakura_5.ts';
import { sakura3_6Bag } from './vocabulary/sakura/trimester_3/sakura_6.ts';
import { sakura3_7Bag } from './vocabulary/sakura/trimester_3/sakura_7.ts';
import { sakura3_8Bag } from './vocabulary/sakura/trimester_3/sakura_8.ts';
import { sakura3_9Bag } from './vocabulary/sakura/trimester_3/sakura_9.ts';
import { sakura4_1Bag } from './vocabulary/sakura/trimester_4/sakura_1.ts';
import { sakura4_10Bag } from './vocabulary/sakura/trimester_4/sakura_10.ts';
import { sakura4_11Bag } from './vocabulary/sakura/trimester_4/sakura_11.ts';
import { sakura4_12Bag } from './vocabulary/sakura/trimester_4/sakura_12.ts';
import { sakura4_2Bag } from './vocabulary/sakura/trimester_4/sakura_2.ts';
import { sakura4_3Bag } from './vocabulary/sakura/trimester_4/sakura_3.ts';
import { sakura4_4Bag } from './vocabulary/sakura/trimester_4/sakura_4.ts';
import { sakura4_5Bag } from './vocabulary/sakura/trimester_4/sakura_5.ts';
import { sakura4_6Bag } from './vocabulary/sakura/trimester_4/sakura_6.ts';
import { sakura4_7Bag } from './vocabulary/sakura/trimester_4/sakura_7.ts';
import { sakura4_8Bag } from './vocabulary/sakura/trimester_4/sakura_8.ts';
import { sakura4_9Bag } from './vocabulary/sakura/trimester_4/sakura_9.ts';
import { sakura5_1Bag } from './vocabulary/sakura/trimester_5/sakura_1.ts';
import { sakura5_10Bag } from './vocabulary/sakura/trimester_5/sakura_10.ts';
import { sakura5_11Bag } from './vocabulary/sakura/trimester_5/sakura_11.ts';
import { sakura5_12Bag } from './vocabulary/sakura/trimester_5/sakura_12.ts';
import { sakura5_2Bag } from './vocabulary/sakura/trimester_5/sakura_2.ts';
import { sakura5_3Bag } from './vocabulary/sakura/trimester_5/sakura_3.ts';
import { sakura5_4Bag } from './vocabulary/sakura/trimester_5/sakura_4.ts';
import { sakura5_5Bag } from './vocabulary/sakura/trimester_5/sakura_5.ts';
import { sakura5_6Bag } from './vocabulary/sakura/trimester_5/sakura_6.ts';
import { sakura5_7Bag } from './vocabulary/sakura/trimester_5/sakura_7.ts';
import { sakura5_8Bag } from './vocabulary/sakura/trimester_5/sakura_8.ts';
import { sakura5_9Bag } from './vocabulary/sakura/trimester_5/sakura_9.ts';
import { daysOfMonthBag } from './vocabulary/time/daysOfMonth.ts';
import { hoursBag } from './vocabulary/time/hours.ts';
import { minutesBag } from './vocabulary/time/minutes.ts';
import { monthsBag } from './vocabulary/time/months.ts';
import { numberOfDaysBag } from './vocabulary/time/numberOfDays.ts';
import { numberOfMonthsBag } from './vocabulary/time/numberOfMonths.ts';
import { numberOfYearsBag } from './vocabulary/time/numberOfYears.ts';
import { secondsBag } from './vocabulary/time/seconds.ts';
import { sequenceOfDaysBag } from './vocabulary/time/sequenceOfDays.ts';
import { weekBag } from './vocabulary/time/week.ts';
import { yearsBag } from './vocabulary/time/years.ts';
import { usefulPhrasesBag } from './vocabulary/usefulPhrases.ts';

export const availableWordBags: readonly WordBag[] = [
    familyBag,
    numbersBag,
    countingAgeBag,
    countingBirdsBag,
    countingBooksBag,
    countingBigThingsBag,
    countingSmallThingsBag,
    countingFloorsBag,
    countingSmallAndMediumAnimalsBag,
    countingPeopleBag,
    countingPeoplePoliteBag,
    countingLongCylindricalThingsBag,
    countingThinObjectsBag,
    countingRepetitiveActionsBag,
    countingLoavesOfBreadBag,
    countingCountriesBag,
    countingCupsBag,
    ordinalNumbersBag,
    weekBag,
    hoursBag,
    minutesBag,
    secondsBag,
    monthsBag,
    daysOfMonthBag,
    numberOfDaysBag,
    yearsBag,
    numberOfMonthsBag,
    numberOfYearsBag,
    sequenceOfDaysBag,
    directionsBag,
    duolingo1Bag,
    duolingo2Bag,
    duolingo3Bag,
    duolingo4Bag,
    duolingo5Bag,
    duolingo6Bag,
    duolingo7Bag,
    duolingo8Bag,
    duolingo9Bag,
    duolingo10Bag,
    duolingo11Bag,
    duolingo12Bag,
    duolingo13Bag,
    duolingo14Bag,
    duolingo15Bag,
    duolingo16Bag,
    countriesEuropeBag,
    countriesAsiaBag,
    continentsBag,
    planetsBag,
    cardinalDirectionsBag,
    genki0Bag,
    genki1Bag,
    genki1MajorsBag,
    genki2Bag,
    genki3Bag,
    genki4Bag,
    genki5Bag,
    genki5AdjectivesBag,
    genki6Bag,
    genki6PhrasesBag,
    genki7Bag,
    genki7PhrasesBag,
    genki8Bag,
    genki8PhrasesBag,
    genki9Bag,
    genki10Bag,
    genki10PhrasesBag,
    genki11Bag,
    genki12Bag,
    genki12PhrasesBag,
    genki13Bag,
    sakura1_1Bag,
    sakura1_2Bag,
    sakura1_3Bag,
    sakura1_4Bag,
    sakura1_5Bag,
    sakura1_6Bag,
    sakura1_7Bag,
    sakura1_8Bag,
    sakura1_8SportsBag,
    sakura1_8FruitsAndVegetablesBag,
    sakura1_8AnimalsBag,
    sakura1_9Bag,
    sakura1_10Bag,
    sakura1_11Bag,
    sakura1_12Bag,
    sakura2_1Bag,
    sakura2_2Bag,
    sakura2_3Bag,
    sakura2_4Bag,
    sakura2_5Bag,
    sakura2_6Bag,
    sakura2_7Bag,
    sakura2_8Bag,
    sakura2_9Bag,
    sakura2_10Bag,
    sakura2_11Bag,
    sakura2_12Bag,
    sakura3_1Bag,
    sakura3_2Bag,
    sakura3_3Bag,
    sakura3_4Bag,
    sakura3_5Bag,
    sakura3_6Bag,
    sakura3_7Bag,
    sakura3_8Bag,
    sakura3_9Bag,
    sakura3_10Bag,
    sakura3_11Bag,
    sakura3_12Bag,
    sakura4_1Bag,
    sakura4_2Bag,
    sakura4_3Bag,
    sakura4_4Bag,
    sakura4_5Bag,
    sakura4_6Bag,
    sakura4_7Bag,
    sakura4_8Bag,
    sakura4_9Bag,
    sakura4_10Bag,
    sakura4_11Bag,
    sakura4_12Bag,
    sakura5_1Bag,
    sakura5_2Bag,
    sakura5_3Bag,
    sakura5_4Bag,
    sakura5_5Bag,
    sakura5_6Bag,
    sakura5_7Bag,
    sakura5_8Bag,
    sakura5_9Bag,
    sakura5_10Bag,
    sakura5_11Bag,
    sakura5_12Bag,
    japaneseWithShun_1Bag,
    akikoConversations_1Bag,
    survivalPhrases_1Bag,
    usefulPhrasesBag,
    dual1_4Bag,
    dual5_7Bag,
    dual8Bag,
    dual9Bag,
    dual10Bag,
    dual11Bag,
    dual12Bag,
    dual13Bag,
    dual14Bag,
] as const;

export const findBagById: (id: string) => WordBag | undefined = (() => {
    const wordBagsById: Map<string, WordBag> = availableWordBags.reduce((acc, bag) => {
        acc.set(bag.id, bag);
        return acc;
    }, new Map<string, WordBag>());
    return (id: string): WordBag | undefined => wordBagsById.get(id);
})();

export interface SearchResult {
    words: readonly FoundWord[];
    hitLimit: boolean;
}

export interface FoundWord {
    bag: WordBag;
    word: TranslatedJapaneseText;
}

const includesQuery = (text: string, query: string): boolean => {
    return text.toLocaleLowerCase().includes(query);
};

const exactMatchQuery = (text: string, query: string): boolean => {
    return text.toLocaleLowerCase() === query;
};

interface ParsedQuery {
    searchedText: string;
    comparisionFunction: (text: string, query: string) => boolean;
}

const parseQuery = (query: string): ParsedQuery => {
    const startsWithQuote = query.startsWith('"');
    if (startsWithQuote && query.endsWith('"')) {
        return {
            searchedText: query.slice(1, -1).toLocaleLowerCase(),
            comparisionFunction: exactMatchQuery,
        };
    }
    return {
        searchedText: query.toLocaleLowerCase(),
        comparisionFunction: includesQuery,
    };
};

export const searchWordsMatchingQuery = (
    query: string,
    selectedLanguage: TranslationLanguage,
    limit: number,
    searchAmongBags: readonly WordBag[] = availableWordBags,
): SearchResult => {
    const parsedQuery = parseQuery(query);
    const found = [];
    for (const bag of searchAmongBags) {
        if (found.length >= limit) {
            break;
        }
        for (const word of bag.words) {
            if (!textMatchesQuery(word, parsedQuery, selectedLanguage)) {
                continue;
            }
            found.push({
                bag,
                word,
            });
            if (found.length >= limit) {
                break;
            }
        }
    }
    return {
        words: found,
        hitLimit: found.length === limit,
    };
};

const textMatchesQuery = (
    text: TranslatedJapaneseText,
    query: ParsedQuery,
    selectedLanguage: TranslationLanguage,
): boolean => {
    const { searchedText, comparisionFunction } = query;
    if (!text.jp.pronunciation) {
        const wordRomaji = toRomaji(text.jp.text);
        if (comparisionFunction(wordRomaji, searchedText)) {
            return true;
        }
    } else if (typeof text.jp.pronunciation === 'string') {
        const wordRomaji = toRomaji(text.jp.pronunciation);
        if (comparisionFunction(wordRomaji, searchedText)) {
            return true;
        }
    } else {
        const pronunciationsRomaji = text.jp.pronunciation.map((p) => toRomaji(p));
        if (pronunciationsRomaji.some((p) => comparisionFunction(p, searchedText))) {
            return true;
        }
    }
    if (comparisionFunction(text[selectedLanguage].toLocaleLowerCase(), searchedText)) {
        return true;
    }
    return false;
};

export const findWordById = (id: string): TranslatedJapaneseText | undefined =>
    (() => {
        const wordsById: Map<string, TranslatedJapaneseText> = availableWordBags.reduce((acc, bag) => {
            bag.words.forEach((word) => {
                acc.set(word.id, word);
            });
            return acc;
        }, new Map<string, TranslatedJapaneseText>());
        return wordsById.get(id);
    })();

import { toRomaji } from 'wanakana';
import type { TranslationLanguage } from '../types/TranslationLanguage';
import type { TranslatedJapaneseText, WordBag } from './types';
import { countingAgeBag } from './vocabulary/counting/countingAge';
import { countingBigThingsBag } from './vocabulary/counting/countingBigThings';
import { countingBooksBag } from './vocabulary/counting/countingBooks';
import { countingCountriesBag } from './vocabulary/counting/countingCountries';
import { countingCupsBag } from './vocabulary/counting/countingCups';
import { countingFloorsBag } from './vocabulary/counting/countingFloors';
import { countingLoavesOfBreadBag } from './vocabulary/counting/countingLoavesOfBread';
import { countingLongCylindricalThingsBag } from './vocabulary/counting/countingLongCylindricalThings';
import { countingPeopleBag } from './vocabulary/counting/countingPeople';
import { countingPeoplePoliteBag } from './vocabulary/counting/countingPeoplePolite';
import { countingRepetitiveActionsBag } from './vocabulary/counting/countingRepetitiveActions';
import { countingSmallAndMediumAnimalsBag } from './vocabulary/counting/countingSmallAndMediumAnimals';
import { countingSmallThingsBag } from './vocabulary/counting/countingSmallThings';
import { countingThinObjectsBag } from './vocabulary/counting/countingThinObjects';
import { numbersBag } from './vocabulary/counting/numbers';
import { ordinalNumbersBag } from './vocabulary/counting/ordinalNumbers';
import { directionsBag } from './vocabulary/directions';
import { dual10Bag } from './vocabulary/dual/dual_10';
import { dual11Bag } from './vocabulary/dual/dual_11';
import { dual12Bag } from './vocabulary/dual/dual_12';
import { dual13Bag } from './vocabulary/dual/dual_13';
import { dual1_4Bag } from './vocabulary/dual/dual_1_4';
import { dual5_7Bag } from './vocabulary/dual/dual_5_7';
import { dual8Bag } from './vocabulary/dual/dual_8';
import { dual9Bag } from './vocabulary/dual/dual_9';
import { duolingo1Bag } from './vocabulary/duolingo/duolingo_1';
import { duolingo10Bag } from './vocabulary/duolingo/duolingo_10';
import { duolingo11Bag } from './vocabulary/duolingo/duolingo_11';
import { duolingo12Bag } from './vocabulary/duolingo/duolingo_12';
import { duolingo13Bag } from './vocabulary/duolingo/duolingo_13';
import { duolingo14Bag } from './vocabulary/duolingo/duolingo_14';
import { duolingo15Bag } from './vocabulary/duolingo/duolingo_15';
import { duolingo16Bag } from './vocabulary/duolingo/duolingo_16';
import { duolingo2Bag } from './vocabulary/duolingo/duolingo_2';
import { duolingo3Bag } from './vocabulary/duolingo/duolingo_3';
import { duolingo4Bag } from './vocabulary/duolingo/duolingo_4';
import { duolingo5Bag } from './vocabulary/duolingo/duolingo_5';
import { duolingo6Bag } from './vocabulary/duolingo/duolingo_6';
import { duolingo7Bag } from './vocabulary/duolingo/duolingo_7';
import { duolingo8Bag } from './vocabulary/duolingo/duolingo_8';
import { duolingo9Bag } from './vocabulary/duolingo/duolingo_9';
import { familyBag } from './vocabulary/family';
import { genki0Bag } from './vocabulary/genki/genki_0';
import { genki1Bag } from './vocabulary/genki/genki_1';
import { genki10Bag } from './vocabulary/genki/genki_10';
import { genki10PhrasesBag } from './vocabulary/genki/genki_10_phrases';
import { genki11Bag } from './vocabulary/genki/genki_11';
import { genki12Bag } from './vocabulary/genki/genki_12';
import { genki12PhrasesBag } from './vocabulary/genki/genki_12_phrases';
import { genki1MajorsBag } from './vocabulary/genki/genki_1_majors';
import { genki2Bag } from './vocabulary/genki/genki_2';
import { genki3Bag } from './vocabulary/genki/genki_3';
import { genki4Bag } from './vocabulary/genki/genki_4';
import { genki5Bag } from './vocabulary/genki/genki_5';
import { genki5AdjectivesBag } from './vocabulary/genki/genki_5_adjectives';
import { genki6Bag } from './vocabulary/genki/genki_6';
import { genki6PhrasesBag } from './vocabulary/genki/genki_6_phrases';
import { genki7Bag } from './vocabulary/genki/genki_7';
import { genki7PhrasesBag } from './vocabulary/genki/genki_7_phrases';
import { genki8Bag } from './vocabulary/genki/genki_8';
import { genki8PhrasesBag } from './vocabulary/genki/genki_8_phrases';
import { genki9Bag } from './vocabulary/genki/genki_9';
import { cardinalDirectionsBag } from './vocabulary/geography/cardinalDirections';
import { continentsBag } from './vocabulary/geography/continents';
import { countriesAsiaBag } from './vocabulary/geography/countriesAsia';
import { countriesEuropeBag } from './vocabulary/geography/countriesEurope';
import { planetsBag } from './vocabulary/geography/planets';
import { survivalPhrases_1Bag } from './vocabulary/japanesePod101/survivalPhrases_1';
import { japaneseWithShunBag_1 } from './vocabulary/japaneseWithShun';
import { sakura1_1Bag } from './vocabulary/sakura/trimester_1/sakura_1';
import { sakura1_10Bag } from './vocabulary/sakura/trimester_1/sakura_10';
import { sakura1_11Bag } from './vocabulary/sakura/trimester_1/sakura_11';
import { sakura1_12Bag } from './vocabulary/sakura/trimester_1/sakura_12';
import { sakura1_2Bag } from './vocabulary/sakura/trimester_1/sakura_2';
import { sakura1_3Bag } from './vocabulary/sakura/trimester_1/sakura_3';
import { sakura1_4Bag } from './vocabulary/sakura/trimester_1/sakura_4';
import { sakura1_5Bag } from './vocabulary/sakura/trimester_1/sakura_5';
import { sakura1_6Bag } from './vocabulary/sakura/trimester_1/sakura_6';
import { sakura1_7Bag } from './vocabulary/sakura/trimester_1/sakura_7';
import { sakura1_8Bag } from './vocabulary/sakura/trimester_1/sakura_8';
import { sakura1_8AnimalsBag } from './vocabulary/sakura/trimester_1/sakura_8_animals';
import { sakura1_8FruitsAndVegetablesBag } from './vocabulary/sakura/trimester_1/sakura_8_fruitsAndVegetables';
import { sakura1_8SportsBag } from './vocabulary/sakura/trimester_1/sakura_8_sports';
import { sakura1_9Bag } from './vocabulary/sakura/trimester_1/sakura_9';
import { sakura2_1Bag } from './vocabulary/sakura/trimester_2/sakura_1';
import { sakura2_10Bag } from './vocabulary/sakura/trimester_2/sakura_10';
import { sakura2_11Bag } from './vocabulary/sakura/trimester_2/sakura_11';
import { sakura2_12Bag } from './vocabulary/sakura/trimester_2/sakura_12';
import { sakura2_2Bag } from './vocabulary/sakura/trimester_2/sakura_2';
import { sakura2_3Bag } from './vocabulary/sakura/trimester_2/sakura_3';
import { sakura2_4Bag } from './vocabulary/sakura/trimester_2/sakura_4';
import { sakura2_5Bag } from './vocabulary/sakura/trimester_2/sakura_5';
import { sakura2_6Bag } from './vocabulary/sakura/trimester_2/sakura_6';
import { sakura2_7Bag } from './vocabulary/sakura/trimester_2/sakura_7';
import { sakura2_8Bag } from './vocabulary/sakura/trimester_2/sakura_8';
import { sakura2_9Bag } from './vocabulary/sakura/trimester_2/sakura_9';
import { sakura3_1Bag } from './vocabulary/sakura/trimester_3/sakura_1';
import { sakura3_10Bag } from './vocabulary/sakura/trimester_3/sakura_10';
import { sakura3_11Bag } from './vocabulary/sakura/trimester_3/sakura_11';
import { sakura3_12Bag } from './vocabulary/sakura/trimester_3/sakura_12';
import { sakura3_2Bag } from './vocabulary/sakura/trimester_3/sakura_2';
import { sakura3_3Bag } from './vocabulary/sakura/trimester_3/sakura_3';
import { sakura3_4Bag } from './vocabulary/sakura/trimester_3/sakura_4';
import { sakura3_5Bag } from './vocabulary/sakura/trimester_3/sakura_5';
import { sakura3_6Bag } from './vocabulary/sakura/trimester_3/sakura_6';
import { sakura3_7Bag } from './vocabulary/sakura/trimester_3/sakura_7';
import { sakura3_8Bag } from './vocabulary/sakura/trimester_3/sakura_8';
import { sakura3_9Bag } from './vocabulary/sakura/trimester_3/sakura_9';
import { sakura4_1Bag } from './vocabulary/sakura/trimester_4/sakura_1';
import { sakura4_10Bag } from './vocabulary/sakura/trimester_4/sakura_10';
import { sakura4_11Bag } from './vocabulary/sakura/trimester_4/sakura_11';
import { sakura4_12Bag } from './vocabulary/sakura/trimester_4/sakura_12';
import { sakura4_2Bag } from './vocabulary/sakura/trimester_4/sakura_2';
import { sakura4_3Bag } from './vocabulary/sakura/trimester_4/sakura_3';
import { sakura4_4Bag } from './vocabulary/sakura/trimester_4/sakura_4';
import { sakura4_5Bag } from './vocabulary/sakura/trimester_4/sakura_5';
import { sakura4_6Bag } from './vocabulary/sakura/trimester_4/sakura_6';
import { sakura4_7Bag } from './vocabulary/sakura/trimester_4/sakura_7';
import { sakura4_8Bag } from './vocabulary/sakura/trimester_4/sakura_8';
import { sakura4_9Bag } from './vocabulary/sakura/trimester_4/sakura_9';
import { sakura5_1Bag } from './vocabulary/sakura/trimester_5/sakura_1';
import { sakura5_10Bag } from './vocabulary/sakura/trimester_5/sakura_10';
import { sakura5_11Bag } from './vocabulary/sakura/trimester_5/sakura_11';
import { sakura5_12Bag } from './vocabulary/sakura/trimester_5/sakura_12';
import { sakura5_2Bag } from './vocabulary/sakura/trimester_5/sakura_2';
import { sakura5_3Bag } from './vocabulary/sakura/trimester_5/sakura_3';
import { sakura5_4Bag } from './vocabulary/sakura/trimester_5/sakura_4';
import { sakura5_5Bag } from './vocabulary/sakura/trimester_5/sakura_5';
import { sakura5_6Bag } from './vocabulary/sakura/trimester_5/sakura_6';
import { sakura5_7Bag } from './vocabulary/sakura/trimester_5/sakura_7';
import { sakura5_8Bag } from './vocabulary/sakura/trimester_5/sakura_8';
import { sakura5_9Bag } from './vocabulary/sakura/trimester_5/sakura_9';
import { daysOfMonthBag } from './vocabulary/time/daysOfMonth';
import { hoursBag } from './vocabulary/time/hours';
import { minutesBag } from './vocabulary/time/minutes';
import { monthsBag } from './vocabulary/time/months';
import { numberOfDaysBag } from './vocabulary/time/numberOfDays';
import { numberOfMonthsBag } from './vocabulary/time/numberOfMonths';
import { numberOfYearsBag } from './vocabulary/time/numberOfYears';
import { secondsBag } from './vocabulary/time/seconds';
import { sequenceOfDaysBag } from './vocabulary/time/sequenceOfDays';
import { weekBag } from './vocabulary/time/week';
import { yearsBag } from './vocabulary/time/years';
import { usefulPhrasesBag } from './vocabulary/usefulPhrases';

export const availableWordBags: readonly WordBag[] = [
    familyBag,
    numbersBag,
    countingAgeBag,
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
    japaneseWithShunBag_1,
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

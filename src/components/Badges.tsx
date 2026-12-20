import { type FC } from 'react';
import { isKanji } from 'wanakana';
import {
    type Adjective,
    type Formality,
    type Transitivity,
    type TranslatedJapaneseText,
    type TranslatedJapaneseTextType,
    type Verb,
} from '../japanese/types.ts';
import { useSRSWord } from '../services/SRS/srsHooks.ts';

type BadgeMetadata = {
    color: string;
    text: string;
    show: boolean;
};

const createTypeBadge: (type?: TranslatedJapaneseTextType) => BadgeMetadata | undefined = (type) => {
    if (!type) return;
    let color: string;
    switch (type) {
        case 'verb': {
            color = 'bg-red-300/75';
            break;
        }
        case 'noun': {
            color = 'bg-blue-300/75';
            break;
        }
        case 'adverb': {
            color = 'bg-gray-300/75';
            break;
        }
        case 'adjective': {
            color = 'bg-green-300/75';
            break;
        }
        case 'phrase': {
            color = 'bg-yellow-300/75';
            break;
        }
        case 'pronoun': {
            color = 'bg-purple-300/75';
            break;
        }
        case 'suffix': {
            color = 'bg-pink-300/75';
            break;
        }
        case 'numeral': {
            color = 'bg-indigo-300/75';
            break;
        }
        case 'pre-noun-adjective': {
            color = 'bg-teal-300/75';
            break;
        }
        case 'particle': {
            color = 'bg-orange-300/75';
            break;
        }
        case 'conjunction': {
            color = 'bg-cyan-300/75';
            break;
        }
        case 'prefix': {
            color = 'bg-lime-300/75';
            break;
        }
        default: {
            const _exhaustiveCheck: never = type;
            return _exhaustiveCheck;
        }
    }
    return {
        color,
        text: type,
        show: true,
    };
};

const createVerbTypeBadge: (verbType: Verb['verb_type'], show: boolean) => BadgeMetadata = (verbType, show) => {
    let color: string;
    let text: string;
    switch (verbType) {
        case 'godan': {
            color = 'bg-blue-300/75';
            text = 'godan (u)';
            break;
        }
        case 'ichidan': {
            color = 'bg-green-300/75';
            text = 'ichidan (ru)';
            break;
        }
        case 'irregular': {
            color = 'bg-yellow-300/75';
            text = 'irregular';
            break;
        }
        case 'auxiliary': {
            color = 'bg-pink-300/75';
            text = 'auxiliary';
            break;
        }
        case 'suru': {
            color = 'bg-purple-300/75';
            text = 'suru';
            break;
        }
        case 'kuru': {
            color = 'bg-red-300/75';
            text = 'kuru';
            break;
        }
        case 'iku': {
            color = 'bg-orange-300/75';
            text = 'iku';
            break;
        }
        default: {
            const _exhaustiveCheck: never = verbType;
            return _exhaustiveCheck;
        }
    }
    return {
        color,
        text,
        show,
    };
};

const createAdjectiveTypeBadge: (adjectiveType: Adjective['adjective_type'], show: boolean) => BadgeMetadata = (
    adjectiveType,
    show,
) => {
    let color: string;
    let text: string;
    switch (adjectiveType) {
        case 'i-adjective': {
            color = 'bg-lime-300/75';
            text = 'i adjective';
            break;
        }
        case 'na-adjective': {
            color = 'bg-yellow-300/75';
            text = 'na adjective';
            break;
        }
        case 'i-adjective-irregular': {
            color = 'bg-red-300/75';
            text = 'i adjective (irregular)';
            break;
        }
        default: {
            const _exhaustiveCheck: never = adjectiveType;
            return _exhaustiveCheck;
        }
    }
    return {
        color,
        text,
        show,
    };
};

const createHasKanjiBadge: () => BadgeMetadata = () => {
    return {
        color: 'bg-sky-300/75',
        text: 'kanji',
        show: true,
    };
};

const createSRSLevelBadge = (level: number, show: boolean) => {
    return {
        color: 'bg-orange-300/75',
        text: `level ${level + 1}`,
        show,
    };
};

const createTransitivityBadge = (transitivity: Transitivity) => {
    let color: string;
    let text: string;
    switch (transitivity) {
        case 'transitive': {
            color = 'bg-blue-300/75';
            text = 'transitive';
            break;
        }
        case 'intransitive': {
            color = 'bg-green-300/75';
            text = 'intransitive';
            break;
        }
        case 'ambitransitive': {
            color = 'bg-yellow-300/75';
            text = 'ambitransitive';
            break;
        }
        case 'unspecified': {
            color = 'bg-gray-300/75';
            text = 'unspecified';
            break;
        }
        default: {
            const _exhaustiveCheck: never = transitivity;
            return _exhaustiveCheck;
        }
    }
    return {
        color,
        text,
        show: true,
    };
};

const createFormalityBadge = (formality: Formality): BadgeMetadata => {
    let color: string;
    let text: string;
    switch (formality) {
        case 'formal': {
            color = 'bg-blue-300/75';
            text = 'formal';
            break;
        }
        case 'informal': {
            color = 'bg-green-300/75';
            text = 'informal';
            break;
        }
        case 'does-not-apply': {
            color = 'bg-gray-300/75';
            text = 'does not apply';
            break;
        }
        default: {
            const _exhaustiveCheck: never = formality;
            return _exhaustiveCheck;
        }
    }
    return {
        color,
        text,
        show: true,
    };
};

interface BadgesProps {
    card: TranslatedJapaneseText;
    size?: 'sm' | 'md' | 'lg';
    showAnswer?: boolean;
}

export const Badges: FC<BadgesProps> = ({ card, size = 'lg', showAnswer = true }) => {
    const srsWord = useSRSWord(card.id);
    const badges: BadgeMetadata[] = [];
    const typeBadge = createTypeBadge(card.type);
    if (typeBadge) {
        badges.push(typeBadge);
    }
    const anyKanji = card.jp.text.split('').some(isKanji);
    if (anyKanji) {
        badges.push(createHasKanjiBadge());
    }
    if (card.type === 'verb' && card.verb_type !== 'auxiliary' && card.transitivity) {
        badges.push(createTransitivityBadge(card.transitivity));
    }
    if (card.type === 'verb') {
        badges.push(createVerbTypeBadge(card.verb_type, showAnswer));
    }
    if (card.type === 'adjective') {
        badges.push(createAdjectiveTypeBadge(card.adjective_type, showAnswer));
    }
    if (card.type === 'phrase' && card.formality) {
        badges.push(createFormalityBadge(card.formality));
    }
    if (srsWord.data) {
        badges.push(createSRSLevelBadge(srsWord.data.level, showAnswer));
    }
    const sizeClass = size === 'sm' ? 'badge-sm' : size === 'lg' ? 'badge-lg' : '';
    return (
        <div className="flex flex-row flex-wrap gap-1">
            {badges.map((badge) => (
                <div
                    key={badge.text}
                    className={`badge ${badge.color} ${sizeClass} text-nowrap transition-all duration-200 ${!badge.show && 'opacity-0'}`}
                >
                    {badge.text}
                </div>
            ))}
        </div>
    );
};

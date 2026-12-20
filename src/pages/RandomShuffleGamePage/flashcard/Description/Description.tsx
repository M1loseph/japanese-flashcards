import { type FC } from 'react';
import type { TranslatedJapaneseText } from '../../../../japanese/types';
import { AdjectiveDescription } from './AdjectiveDescription.tsx';
import { VerbDescription } from './VerbDescription.tsx';

interface DescriptionProps {
    showAnswer: boolean;
    card: TranslatedJapaneseText;
}

export const Description: FC<DescriptionProps> = ({ showAnswer, card }) => {
    return (
        <div className={`flex mt-2 flex-col items-center overflow-auto ${showAnswer ? '' : 'invisible'}`}>
            {card.type === 'verb' &&
                card.verb_type !== 'auxiliary' &&
                card.verb_type !== 'suru' &&
                card.verb_type !== 'kuru' &&
                card.verb_type !== 'iku' && <VerbDescription verb={card} />}
            {card.type === 'adjective' && <AdjectiveDescription adjective={card} />}
            {card.description && (
                <div className="mt-2 p-2 bg-base-300/50 rounded-lg">
                    <span>{card.description}</span>
                </div>
            )}
        </div>
    );
};

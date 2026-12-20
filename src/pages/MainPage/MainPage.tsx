import {
    IconAbacus,
    IconAlarm,
    IconBook,
    IconDeviceMobile,
    IconDice5,
    IconFlower,
    IconSchool,
    IconStar,
    IconWorld,
} from '@tabler/icons-react';
import { type FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { ExistingGameAlert } from '../../components/ExistingGameAlert.tsx';
import { availableWordBags, findBagById } from '../../japanese/index.ts';
import { type WordBag, type WordBagCategory } from '../../japanese/types.ts';
import { useGameContext } from '../../services/GameContext/index.ts';
import { useGameSettingsContext } from '../../services/GameStateContext/index.ts';
import { ScrollablePage } from '../common/ScrollablePage.tsx';
import { CategorySection } from './CategorySection.tsx';

const MainPage: FC = () => {
    const navigate = useNavigate();
    const { createNewGame } = useGameContext();
    const { selectedWordBags, toggleWordBag: handleToggleWordBag, selectBags, deselectBags } = useGameSettingsContext();

    const groupedBags = availableWordBags.reduce((acc, bag) => {
        const group = bag.category;
        const existingBags = acc.get(group) || [];
        const updatedBags = [...existingBags, bag];
        acc.set(group, updatedBags);
        return acc;
    }, new Map<WordBagCategory, WordBag[]>());

    const groupedBagsWithLabels = [
        {
            name: 'Time',
            bags: groupedBags.get('time') ?? [],
            icon: IconAlarm,
        },
        {
            name: 'Counting',
            bags: groupedBags.get('counting') ?? [],
            icon: IconAbacus,
        },
        {
            name: 'Essentials',
            bags: groupedBags.get('essentials') ?? [],
            icon: IconStar,
        },
        {
            name: 'Genki books',
            bags: groupedBags.get('genki') ?? [],
            icon: IconBook,
        },
        {
            name: 'Sakura Classes',
            bags: groupedBags.get('sakura') ?? [],
            icon: IconFlower,
        },
        {
            name: 'Dual School',
            bags: groupedBags.get('dual') ?? [],
            icon: IconSchool,
        },
        {
            name: 'Geography',
            bags: groupedBags.get('geography') ?? [],
            icon: IconWorld,
        },
        {
            name: 'Duolingo',
            bags: groupedBags.get('duolingo') ?? [],
            icon: IconDeviceMobile,
        },
        {
            name: 'Other',
            bags: groupedBags.get('other') ?? [],
            icon: IconDice5,
        },
    ];

    const handleSelectAll = (bags: WordBag[]) => {
        selectBags(bags.map((bag) => bag.id));
    };

    const handleDeselectAll = (bags: WordBag[]) => {
        deselectBags(bags.map((bag) => bag.id));
    };

    const selectedWordsCount = Array.from(selectedWordBags)
        .map((id) => findBagById(id)?.words.length ?? 0)
        .reduce((a, b) => a + b, 0);

    const handleStartGame = () => {
        const bags = Array.from(selectedWordBags)
            .map((bagId) => findBagById(bagId))
            .filter((bag: WordBag | undefined) => bag !== undefined);

        const selectedJapaneseWord = bags.flatMap((bag) => {
            return bag.words.map((japaneseVocabulary) => japaneseVocabulary.id);
        });
        const title = bags.map((bag) => bag.name).join(', ');

        createNewGame(selectedJapaneseWord, title, 'practice');
        navigate('/game/shuffle');
    };

    return (
        <ScrollablePage>
            <main className="pb-24 grow">
                <ExistingGameAlert />
                <div className="space-y-2">
                    {groupedBagsWithLabels.map(
                        ({ name, bags, icon }) =>
                            bags.length > 0 && (
                                <CategorySection
                                    key={name}
                                    title={name}
                                    categoryIcon={icon}
                                    bags={bags}
                                    selectedBagIds={selectedWordBags}
                                    onToggleBag={handleToggleWordBag}
                                    onSelectAll={() => handleSelectAll(bags)}
                                    onDeselectAll={() => handleDeselectAll(bags)}
                                />
                            ),
                    )}
                </div>
            </main>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-base-100 border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-slate-600 font-medium">
                        {selectedWordsCount > 0 ? (
                            <span>
                                Ready to practice <strong className="text-primary">{selectedWordsCount}</strong> words
                            </span>
                        ) : (
                            <span>Select some word bags to start</span>
                        )}
                    </div>
                    <button
                        onClick={handleStartGame}
                        disabled={selectedWordsCount === 0}
                        className="btn btn-lg btn-primary"
                    >
                        Start Shuffle Game
                    </button>
                </div>
            </div>
        </ScrollablePage>
    );
};

export default MainPage;

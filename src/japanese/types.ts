import * as z from 'zod';

const PronunciationSchema = z.string().or(z.string().array()).optional();

export type Pronunciation = z.infer<typeof PronunciationSchema>;

const TextWithPronunciationSchema = z
    .object({
        text: z.string(),
        pronunciation: PronunciationSchema,
    })
    .readonly();

export type TextWithPronunciation = z.infer<typeof TextWithPronunciationSchema>;

const TranslationSchema = z.object({
    id: z.uuidv4(),
    en: z.string(),
    pl: z.string(),
    jp: TextWithPronunciationSchema,
    description: z.string().optional(),
    image_url: z.string().optional(),
});

const FormalitySchema = z.enum(['formal', 'informal', 'does-not-apply']);

export type Formality = z.infer<typeof FormalitySchema>;

const TransitivitySchema = z.enum(['transitive', 'intransitive', 'ambitransitive', 'unspecified']);

export type Transitivity = z.infer<typeof TransitivitySchema>;

const VerbBaseSchema = TranslationSchema.extend({
    type: z.literal('verb'),
});

const TransitiveVerbBaseSchema = VerbBaseSchema.extend({
    transitivity: TransitivitySchema.optional(),
});

const AuxiliaryVerbSchema = VerbBaseSchema.extend({
    verb_type: z.literal('auxiliary'),
}).readonly();

const GodanVerbSchema = TransitiveVerbBaseSchema.extend({
    verb_type: z.literal('godan'),
    present_short_negative_form: TextWithPronunciationSchema.optional(),
    te_form: TextWithPronunciationSchema.optional(),
}).readonly();

const IchidanVerbSchema = TransitiveVerbBaseSchema.extend({
    verb_type: z.literal('ichidan'),
    present_short_negative_form: TextWithPronunciationSchema.optional(),
    te_form: TextWithPronunciationSchema.optional(),
}).readonly();

const IrregularVerbSchema = TransitiveVerbBaseSchema.extend({
    verb_type: z.literal('irregular'),
    stem_form: TextWithPronunciationSchema,
    present_short_negative_form: TextWithPronunciationSchema,
    te_form: TextWithPronunciationSchema,
}).readonly();

const SuruVerbSchema = TransitiveVerbBaseSchema.extend({
    verb_type: z.literal('suru'),
}).readonly();

const KuruVerbSchema = TransitiveVerbBaseSchema.extend({
    verb_type: z.literal('kuru'),
}).readonly();

const IkuVerbSchema = TransitiveVerbBaseSchema.extend({
    verb_type: z.literal('iku'),
}).readonly();

const VerbSchema = z
    .discriminatedUnion('verb_type', [
        AuxiliaryVerbSchema,
        SuruVerbSchema,
        KuruVerbSchema,
        GodanVerbSchema,
        IchidanVerbSchema,
        IrregularVerbSchema,
        IkuVerbSchema,
    ])
    .readonly();

export type AuxiliaryVerb = z.infer<typeof AuxiliaryVerbSchema>;

export type GodanVerb = z.infer<typeof GodanVerbSchema>;

export type IchidanVerb = z.infer<typeof IchidanVerbSchema>;

export type IrregularVerb = z.infer<typeof IrregularVerbSchema>;

export type KuruVerb = z.infer<typeof KuruVerbSchema>;

export type IkuVerb = z.infer<typeof IkuVerbSchema>;

export type Verb = z.infer<typeof VerbSchema>;

const NounSchema = TranslationSchema.extend({
    type: z.literal('noun'),
}).readonly();

const AdverbSchema = TranslationSchema.extend({
    type: z.literal('adverb'),
}).readonly();

const PhraseSchema = TranslationSchema.extend({
    type: z.literal('phrase'),
    formality: FormalitySchema.optional(),
}).readonly();

const PreNounAdjectiveSchema = TranslationSchema.extend({
    type: z.literal('pre-noun-adjective'),
}).readonly();

const IAdjectiveSchema = TranslationSchema.extend({
    type: z.literal('adjective'),
    adjective_type: z.literal('i-adjective'),
}).readonly();

const IIrregularAdjectiveSchema = TranslationSchema.extend({
    type: z.literal('adjective'),
    adjective_type: z.literal('i-adjective-irregular'),
    negative: TextWithPronunciationSchema,
    te_form: TextWithPronunciationSchema,
}).readonly();

const NaAdjectiveSchema = TranslationSchema.extend({
    type: z.literal('adjective'),
    adjective_type: z.literal('na-adjective'),
}).readonly();

const AdjectiveSchema = z.discriminatedUnion('adjective_type', [
    IAdjectiveSchema,
    IIrregularAdjectiveSchema,
    NaAdjectiveSchema,
]);

export type Adjective = z.infer<typeof AdjectiveSchema>;

const PronounSchema = TranslationSchema.extend({
    type: z.literal('pronoun'),
}).readonly();

const PrefixSchema = TranslationSchema.extend({
    type: z.literal('prefix'),
}).readonly();

const SuffixSchema = TranslationSchema.extend({
    type: z.literal('suffix'),
}).readonly();

const NumeralSchema = TranslationSchema.extend({
    type: z.literal('numeral'),
}).readonly();

const ParticleSchema = TranslationSchema.extend({
    type: z.literal('particle'),
}).readonly();

const ConjunctionSchema = TranslationSchema.extend({
    type: z.literal('conjunction'),
}).readonly();

export const TranslatedJapaneseTextSchema = z.discriminatedUnion('type', [
    VerbSchema,
    NounSchema,
    PhraseSchema,
    AdjectiveSchema,
    PronounSchema,
    PrefixSchema,
    SuffixSchema,
    NumeralSchema,
    AdverbSchema,
    PreNounAdjectiveSchema,
    ParticleSchema,
    ConjunctionSchema,
]);

export type TranslatedJapaneseText = z.infer<typeof TranslatedJapaneseTextSchema>;

export type TranslatedJapaneseTextType = TranslatedJapaneseText['type'];

const WordBagCategorySchema = z.enum([
    'time',
    'counting',
    'essentials',
    'genki',
    'sakura',
    'duolingo',
    'geography',
    'japanesePod101',
    'dual',
]);

export type WordBagCategory = z.infer<typeof WordBagCategorySchema>;

const StrongSchema = z
    .object({
        type: z.literal('strong'),
        text: z.string(),
    })
    .readonly();

export type Strong = z.infer<typeof StrongSchema>;

const H3Schema = z
    .object({
        type: z.literal('h3'),
        text: z.string(),
    })
    .readonly();

export type H3 = z.infer<typeof H3Schema>;

const EmSchema = z
    .object({
        type: z.literal('em'),
        text: z.string(),
    })
    .readonly();

export type Em = z.infer<typeof EmSchema>;

const UlSchema = z
    .object({
        type: z.literal('ul'),
        text: z.array(z.string()),
    })
    .readonly();

export type Ul = z.infer<typeof UlSchema>;

const ParagraphSchema = z
    .object({
        type: z.literal('p'),
        text: z.string().or(z.array(z.union([z.string(), StrongSchema, EmSchema]))),
    })
    .readonly();

export type Paragraph = z.infer<typeof ParagraphSchema>;

const CultureNotesSchema = z.array(z.union([ParagraphSchema, H3Schema, UlSchema])).readonly();

export type CultureNotes = z.infer<typeof CultureNotesSchema>;

export const WordBagSchema = z
    .object({
        id: z.uuidv4(),
        name: z.string(),
        category: WordBagCategorySchema,
        words: z.array(TranslatedJapaneseTextSchema).readonly(),
        cultureNotes: CultureNotesSchema.optional(),
    })
    .readonly();

export type WordBag = z.infer<typeof WordBagSchema>;

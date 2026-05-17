import { useState, useMemo } from 'react';
import { ExplicitProb } from '@/src/types/ngram';

const DEFAULT_WORDS = ['i', 'want', 'to', 'eat', 'chinese', 'food', 'lunch', 'spend', 'english'];

const INITIAL_UNIGRAMS: Record<string, number> = {
  i: 2533, want: 927, to: 2417, eat: 746, chinese: 158, food: 1093, lunch: 341, spend: 278, english: 100
};

const INITIAL_BIGRAMS: Record<string, Record<string, number>> = {
  i:       { i: 5,  want: 827, to: 0,   eat: 9,   chinese: 0,  food: 0,  lunch: 0,  spend: 2, english: 0 },
  want:    { i: 2,  want: 0,   to: 608, eat: 1,   chinese: 6,  food: 6,  lunch: 5,  spend: 1, english: 0 },
  to:      { i: 2,  want: 0,   to: 4,   eat: 686, chinese: 2,  food: 0,  lunch: 6,  spend: 211, english: 0 },
  eat:     { i: 0,  want: 0,   to: 2,   eat: 0,   chinese: 16, food: 2,  lunch: 42, spend: 0, english: 0 },
  chinese: { i: 1,  want: 0,   to: 0,   eat: 0,   chinese: 0,  food: 82, lunch: 1,  spend: 0, english: 0 },
  food:    { i: 15, want: 0,   to: 15,  eat: 0,   chinese: 1,  food: 4,  lunch: 0,  spend: 0, english: 0 },
  lunch:   { i: 2,  want: 0,   to: 0,   eat: 0,   chinese: 0,  food: 1,  lunch: 0,  spend: 0, english: 0 },
  spend:   { i: 1,  want: 0,   to: 1,   eat: 0,   chinese: 0,  food: 0,  lunch: 0,  spend: 0, english: 0 },
  english: { i: 0,  want: 0,   to: 0,   eat: 0,   chinese: 0,  food: 0,  lunch: 0,  spend: 0, english: 0 },
};

function generateRandomCounts(words: string[]) {
  const unigramCounts: Record<string, number> = {};
  const bigramCounts: Record<string, Record<string, number>> = {};

  // Random unigram counts between 100 and 3000
  for (const w of words) {
    unigramCounts[w] = Math.floor(Math.random() * 2900) + 100;
  }

  // Random bigram counts
  for (const w1 of words) {
    bigramCounts[w1] = {};
    for (const w2 of words) {
      // Create some zeros to make it realistic
      const isZero = Math.random() > 0.6;
      if (isZero) {
        bigramCounts[w1][w2] = 0;
      } else {
        // Bigram count must be <= unigram count realistically, but let's just make it random up to 1000
        bigramCounts[w1][w2] = Math.floor(Math.random() * Math.min(unigramCounts[w1], 1000));
      }
    }
  }

  return { unigramCounts, bigramCounts };
}

export function useNGram() {
  const [words] = useState<string[]>(DEFAULT_WORDS);
  const [counts, setCounts] = useState({ unigramCounts: INITIAL_UNIGRAMS, bigramCounts: INITIAL_BIGRAMS });
  
  const [explicitProbs, setExplicitProbs] = useState<ExplicitProb[]>([
    { id: '1', word: 'i', context: ['<s>'], prob: 0.25 },
    { id: '2', word: 'food', context: ['english'], prob: 0.5 },
    { id: '3', word: 'english', context: ['want'], prob: 0.0011 },
    { id: '4', word: '</s>', context: ['food'], prob: 0.68 },
    { id: '5', word: '</s>', context: ['lunch'], prob: 0.17 },
    { id: '6', word: '</s>', context: ['spend'], prob: 0.051 },
    { id: '7', word: 'eat', context: ['<s>'], prob: 0.048 },
  ]);

  const regenerateCounts = () => {
    setCounts(generateRandomCounts(words));
  };

  const addExplicitProb = (prob: ExplicitProb) => {
    setExplicitProbs(prev => [...prev, prob]);
  };

  const removeExplicitProb = (id: string) => {
    setExplicitProbs(prev => prev.filter(p => p.id !== id));
  };

  return {
    words,
    unigramCounts: counts.unigramCounts,
    bigramCounts: counts.bigramCounts,
    explicitProbs,
    regenerateCounts,
    addExplicitProb,
    removeExplicitProb,
  };
}

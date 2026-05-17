import { useState, useMemo } from 'react';
import { ExplicitProb } from '@/src/types/ngram';
import { faker } from '@faker-js/faker';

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
  const [words, setWords] = useState<string[]>(DEFAULT_WORDS);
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

  const [testSentences, setTestSentences] = useState<string[]>([
    '<s> i want english food </s>',
    '<s> i want to spend </s>'
  ]);

  const regenerateCounts = () => {
    setCounts(generateRandomCounts(words));
  };

  const randomizeVocabulary = () => {
    const rawPhrase = faker.hacker.phrase().toLowerCase().replace(/[^a-z ]/g, '');
    const tokens = rawPhrase.split(' ').filter(w => w.length > 0);
    const newWords = Array.from(new Set(tokens)).slice(0, 9);
    
    while(newWords.length < 9) {
      const extra = faker.word.sample().toLowerCase();
      if (!newWords.includes(extra)) newWords.push(extra);
    }
    
    // Filter tokens to only include ones in our vocab matrix (the first 9)
    const validTokens = tokens.filter(t => newWords.includes(t));
    if (validTokens.length === 0) validTokens.push(newWords[0]);
    
    const sentence = ['<s>', ...validTokens, '</s>'].join(' ');

    const newCounts = generateRandomCounts(newWords);
    
    // Guarantee that bigrams in our valid sentence have count > 0
    for(let i = 0; i < validTokens.length - 1; i++) {
        const w1 = validTokens[i];
        const w2 = validTokens[i+1];
        if (newCounts.bigramCounts[w1][w2] === 0) {
            newCounts.bigramCounts[w1][w2] = Math.floor(Math.random() * 50) + 10;
        }
    }

    setWords(newWords);
    setCounts(newCounts);
    setTestSentences([sentence]);
    
    // Create random explicit probs for <s> and </s> to prevent 0 prob
    const firstWord = validTokens[0];
    const lastWord = validTokens[validTokens.length - 1];
    
    setExplicitProbs([
      { id: Date.now().toString() + '-1', word: firstWord, context: ['<s>'], prob: parseFloat((Math.random() * 0.4 + 0.1).toFixed(3)) },
      { id: Date.now().toString() + '-2', word: '</s>', context: [lastWord], prob: parseFloat((Math.random() * 0.8 + 0.1).toFixed(3)) }
    ]);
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
    testSentences,
    setTestSentences,
    regenerateCounts,
    randomizeVocabulary,
    addExplicitProb,
    removeExplicitProb,
  };
}

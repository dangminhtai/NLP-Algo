import React, { useState } from 'react';
import { NGramDataPanel } from './components/NGramDataPanel';
import { NGramCalculator } from './components/NGramCalculator';
import { useNGram } from './hooks/useNGram';

export const NGramFeature: React.FC = () => {
  const ngram = useNGram();

  return (
    <>
      <aside className="w-full md:w-1/2 flex flex-col gap-6 overflow-y-auto custom-scrollbar shrink-0">
        <NGramDataPanel 
          words={ngram.words} 
          unigramCounts={ngram.unigramCounts} 
          bigramCounts={ngram.bigramCounts} 
          explicitProbs={ngram.explicitProbs}
          onAddExplicitProb={ngram.addExplicitProb}
          onRemoveExplicitProb={ngram.removeExplicitProb}
          onRegenerateCounts={ngram.regenerateCounts}
          onRandomizeVocabulary={ngram.randomizeVocabulary}
        />
      </aside>

      <section className="flex-1 flex flex-col bg-white md:rounded-[40px] rounded-3xl shadow-xl border border-emerald-50 overflow-hidden min-h-[400px]">
        <NGramCalculator {...ngram} />
      </section>
    </>
  );
};

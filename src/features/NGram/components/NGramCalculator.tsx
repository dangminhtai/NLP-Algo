import React, { useState, useMemo } from 'react';
import { ExplicitProb, NGramModelSize } from '@/src/types/ngram';
import { Calculator } from 'lucide-react';

interface NGramCalculatorProps {
  unigramCounts: Record<string, number>;
  bigramCounts: Record<string, Record<string, number>>;
  explicitProbs: ExplicitProb[];
  testSentences: string[];
  setTestSentences: React.Dispatch<React.SetStateAction<string[]>>;
}

interface CalcStep {
  text: string;
  prob: number;
  formula: string;
  isExplicit: boolean;
  valueStr: string;
}

export const NGramCalculator: React.FC<NGramCalculatorProps> = ({
  unigramCounts, bigramCounts, explicitProbs, testSentences, setTestSentences
}) => {
  const [modelSize, setModelSize] = useState<NGramModelSize>(2);
  const [newSentence, setNewSentence] = useState('');

  const handleAddSentence = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSentence.trim()) {
      setTestSentences(prev => [...prev, newSentence.trim()]);
      setNewSentence('');
    }
  };

  const getBigramProb = (w1: string, w2: string): CalcStep => {
    // Check explicit first
    const explicit = explicitProbs.find(p => p.word === w2 && p.context.length === 1 && p.context[0] === w1);
    if (explicit) {
      return {
        text: `P(${w2} | ${w1})`,
        prob: explicit.prob,
        formula: `Explicit`,
        isExplicit: true,
        valueStr: explicit.prob.toString()
      };
    }

    const count_w1_w2 = bigramCounts[w1]?.[w2] || 0;
    const count_w1 = unigramCounts[w1] || 0;
    const prob = count_w1 > 0 ? count_w1_w2 / count_w1 : 0;

    return {
      text: `P(${w2} | ${w1})`,
      prob,
      formula: `count(${w1}, ${w2}) / count(${w1})`,
      valueStr: count_w1 > 0 ? `${count_w1_w2}/${count_w1}` : '0',
      isExplicit: false
    };
  };

  const getUnigramProb = (w: string): CalcStep => {
    // Check explicit first
    const explicit = explicitProbs.find(p => p.word === w && p.context.length === 0);
    if (explicit) {
      return { text: `P(${w})`, prob: explicit.prob, formula: `Explicit`, isExplicit: true, valueStr: explicit.prob.toString() };
    }

    let totalCount = 0;
    for (const count of Object.values(unigramCounts) as number[]) {
      totalCount += count;
    }
    const count_w = unigramCounts[w] || 0;
    const prob = totalCount > 0 ? count_w / totalCount : 0;
    
    return {
      text: `P(${w})`,
      prob,
      formula: `count(${w}) / N`,
      valueStr: totalCount > 0 ? `${count_w}/${totalCount}` : '0',
      isExplicit: false
    };
  }

  const evaluateSentence = (sentence: string) => {
    const tokens = sentence.split(/\s+/).filter(Boolean);
    let totalProb = 1;
    const steps: CalcStep[] = [];
    let wordCountForPP = 0;

    if (modelSize === 1) {
      for (let i = 0; i < tokens.length; i++) {
        const w = tokens[i];
        if (w !== '<s>') wordCountForPP++;
        const step = getUnigramProb(w);
        steps.push(step);
        totalProb *= step.prob;
      }
    } else if (modelSize === 2) {
      for (let i = 1; i < tokens.length; i++) {
        const w1 = tokens[i - 1];
        const w2 = tokens[i];
        
        // Discard <s> for PP length count, but include </s>
        if (w2 !== '<s>') wordCountForPP++;

        const step = getBigramProb(w1, w2);
        steps.push(step);
        totalProb *= step.prob;
      }
    } else if (modelSize === 3) {
      for (let i = 2; i < tokens.length; i++) {
        const w1 = tokens[i - 2];
        const w2 = tokens[i - 1];
        const w3 = tokens[i];
        if (w3 !== '<s>') wordCountForPP++;

        // Try explicit probability
        const explicit = explicitProbs.find(p => p.word === w3 && p.context.length === 2 && p.context[0] === w1 && p.context[1] === w2);
        if (explicit) {
          steps.push({ text: `P(${w3}|${w1},${w2})`, prob: explicit.prob, formula: `Explicit`, isExplicit: true, valueStr: explicit.prob.toString() });
          totalProb *= explicit.prob;
        } else {
          steps.push({ text: `P(${w3}|${w1},${w2})`, prob: 0, formula: 'Not formulated in default table', isExplicit: false, valueStr: '0' });
          totalProb *= 0;
        }
      }
      if (tokens.length < 3) {
         steps.push({ text: 'Need at least 3 tokens for Trigram', prob: 0, formula: '', isExplicit: false, valueStr: '0' });
         totalProb = 0;
      }
    }

    // Perplexity = P(w1...wN) ^ (-1/N)
    const pp = totalProb > 0 ? Math.pow(totalProb, -1 / Math.max(1, wordCountForPP)) : Infinity;

    return { totalProb, steps, pp, N: wordCountForPP };
  };

  return (
    <>
      <div className="p-4 md:p-6 border-b border-gray-100 flex justify-between items-center bg-emerald-50 shrink-0">
        <h3 className="font-sans font-bold text-xs md:text-sm tracking-tight text-emerald-600">PROBABILITY CALCULATOR</h3>
        <div className="flex gap-2">
          {([1, 2, 3] as NGramModelSize[]).map((size) => (
            <button
              key={size}
              onClick={() => setModelSize(size)}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-colors ${
                modelSize === size 
                  ? 'bg-emerald-600 text-white' 
                  : 'bg-white text-emerald-600 border border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              {size}-Gram
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 md:p-6 bg-slate-50 relative custom-scrollbar flex flex-col gap-6">
        
        <form onSubmit={handleAddSentence} className="flex flex-col sm:flex-row gap-2 shrink-0">
          <input
            type="text"
            value={newSentence}
            onChange={e => setNewSentence(e.target.value)}
            className="flex-1 w-full bg-white border border-emerald-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 ring-emerald-300 shadow-sm font-mono"
            placeholder="<s> i want to eat chinese food </s>"
          />
          <button type="submit" className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm transition-colors text-sm">
            Evaluate
          </button>
        </form>

        <div className="flex flex-col gap-4">
          {testSentences.map((sentence, idx) => {
            const { totalProb, steps, pp, N } = evaluateSentence(sentence);
            return (
              <div key={idx} className="bg-white p-5 rounded-2xl shadow-sm border border-emerald-100 flex flex-col gap-4 group">
                <div className="flex justify-between items-start">
                  <h4 className="font-mono font-bold text-emerald-800 text-lg">
                    {idx + 1}. {sentence}
                  </h4>
                  <button 
                    onClick={() => setTestSentences(prev => prev.filter((_, i) => i !== idx))}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-rose-500 transition-opacity text-sm"
                  >
                    Remove
                  </button>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 overflow-x-auto custom-scrollbar font-mono text-sm leading-loose">
                  P({sentence.replace('<s> ', '').replace(' </s>', '')}) = <br/>
                  {steps.map(s => s.text).join(' × ')} <br/>
                  = {steps.map((s, i) => (
                    <React.Fragment key={i}>
                      {s.isExplicit ? <span className="text-emerald-600 font-bold" title="Explicit Prob">{s.valueStr}</span> : <span className="text-blue-600" title={s.formula}>{s.valueStr}</span>}
                      {i < steps.length - 1 && ' × '}
                    </React.Fragment>
                  ))} <br/>
                  = <span className="font-bold text-rose-600">{totalProb === 0 ? '0' : totalProb.toExponential(4)}</span>
                </div>

                <div className="flex justify-between items-center text-sm font-bold text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calculator size={16} className="text-emerald-500" />
                    Perplexity (PP) = P<sup className="text-xs">-(1/{N})</sup> = 
                    <span className="text-emerald-600 text-lg ml-1">
                      {pp === Infinity ? '∞' : pp.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

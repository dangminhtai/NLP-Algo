import React, { useState } from 'react';
import { ExplicitProb } from '@/src/types/ngram';
import { RefreshCw, Plus, X, Shuffle } from 'lucide-react';

interface NGramDataPanelProps {
  words: string[];
  unigramCounts: Record<string, number>;
  bigramCounts: Record<string, Record<string, number>>;
  explicitProbs: ExplicitProb[];
  onAddExplicitProb: (prob: ExplicitProb) => void;
  onRemoveExplicitProb: (id: string) => void;
  onRegenerateCounts: () => void;
  onRandomizeVocabulary?: () => void;
}

export const NGramDataPanel: React.FC<NGramDataPanelProps> = ({
  words, unigramCounts, bigramCounts, explicitProbs, onAddExplicitProb, onRemoveExplicitProb, onRegenerateCounts, onRandomizeVocabulary
}) => {
  const [newContext, setNewContext] = useState('');
  const [newWord, setNewWord] = useState('');
  const [newProb, setNewProb] = useState('');

  const handleAddProb = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContext || !newWord || !newProb) return;
    onAddExplicitProb({
      id: Date.now().toString(),
      context: newContext.split(',').map(s => s.trim()),
      word: newWord.trim(),
      prob: parseFloat(newProb),
    });
    setNewContext('');
    setNewWord('');
    setNewProb('');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Bigram Matrix Table */}
      <section className="bg-white p-4 md:p-6 rounded-3xl shadow-sm border border-emerald-100 shrink-0 overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-sans text-xs uppercase tracking-widest font-bold text-emerald-500">Bigram Counts Matrix</h2>
          <div className="flex gap-2">
            {onRandomizeVocabulary && (
              <button 
                onClick={onRandomizeVocabulary} 
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 hover:bg-blue-100 text-xs font-bold rounded-lg transition-colors"
                title="Fetch random sentences and generate new vocabulary"
              >
                <Shuffle size={14} />
                <span>Random Vocab</span>
              </button>
            )}
            <button 
              onClick={onRegenerateCounts} 
              className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 text-xs font-bold rounded-lg transition-colors"
              title="Randomize counts for current vocabulary"
            >
              <RefreshCw size={14} />
              <span>Random Counts</span>
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto custom-scrollbar pb-2">
          <table className="w-full text-sm text-center border-collapse">
            <thead>
              <tr>
                <th className="p-2 border-b-2 border-emerald-200"></th>
                {words.map(w => (
                  <th key={w} className="p-2 font-bold text-slate-600 border-b-2 border-emerald-100">{w}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {words.map(w1 => (
                <tr key={w1} className="hover:bg-emerald-50/50">
                  <td className="p-2 font-bold text-slate-600 border-r-2 border-emerald-100">{w1}</td>
                  {words.map(w2 => (
                    <td key={w2} className={`p-2 border border-slate-100 ${bigramCounts[w1][w2] === 0 ? 'text-slate-300' : 'text-slate-700'}`}>
                      {bigramCounts[w1][w2]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 overflow-x-auto custom-scrollbar pb-2">
          <table className="w-full text-sm text-center border-collapse">
            <thead>
              <tr>
                {words.map(w => (
                  <th key={`u-${w}`} className="p-2 font-bold text-slate-600 border-b-2 border-emerald-100">{w}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                {words.map(w => (
                  <td key={`uc-${w}`} className="p-2 border border-slate-100 text-emerald-700 font-semibold">
                    {unigramCounts[w]}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Explicit Probabilities List */}
      <section className="bg-white p-4 md:p-6 rounded-3xl shadow-sm border border-emerald-100 shrink-0">
        <h2 className="font-sans text-xs uppercase tracking-widest mb-4 font-bold text-emerald-500">Explicit Probabilities</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {explicitProbs.map(p => (
            <div key={p.id} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-100 rounded-xl group hover:border-emerald-200 transition-colors">
              <span className="font-mono text-xs">
                P(<span className="font-bold text-emerald-600">{p.word}</span> | {p.context.join(', ')}) = {p.prob}
              </span>
              <button 
                onClick={() => onRemoveExplicitProb(p.id)}
                className="opacity-0 group-hover:opacity-100 text-rose-400 hover:text-rose-600 transition-all p-1"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddProb} className="flex flex-col sm:flex-row gap-3 sm:items-end">
          <div className="w-full sm:flex-1 flex flex-col gap-1.5">
            <label className="text-[10px] font-sans uppercase font-bold opacity-50 ml-1">Context (e.g. &lt;s&gt;)</label>
            <input
              type="text"
              value={newContext}
              onChange={e => setNewContext(e.target.value)}
              className="w-full bg-emerald-50 font-sans border-none rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-emerald-300"
              placeholder="<s>"
            />
          </div>
          <div className="w-full sm:flex-1 flex flex-col gap-1.5">
            <label className="text-[10px] font-sans uppercase font-bold opacity-50 ml-1">Word (e.g. i)</label>
            <input
              type="text"
              value={newWord}
              onChange={e => setNewWord(e.target.value)}
              className="w-full bg-emerald-50 font-sans border-none rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-emerald-300"
              placeholder="i"
            />
          </div>
          <div className="w-full sm:flex-1 flex flex-col gap-1.5">
            <label className="text-[10px] font-sans uppercase font-bold opacity-50 ml-1">Prob</label>
            <input
              type="number"
              step="0.0001"
              value={newProb}
              onChange={e => setNewProb(e.target.value)}
              className="w-full bg-emerald-50 font-sans border-none rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 ring-emerald-300"
              placeholder="0.25"
            />
          </div>
          <button type="submit" className="w-full sm:w-auto h-[36px] sm:px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm flex items-center justify-center transition-colors">
            <Plus size={16} />
            <span className="ml-1 sm:hidden font-bold text-sm">Add Probability</span>
          </button>
        </form>
      </section>
    </div>
  );
};

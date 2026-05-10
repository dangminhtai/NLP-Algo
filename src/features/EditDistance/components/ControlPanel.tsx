import React from 'react';
import { EditDistanceConfig } from '@/src/types/editDistance';

interface ControlPanelProps {
  config: EditDistanceConfig;
  onChange: (updates: Partial<EditDistanceConfig>) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ config, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    let parsedValue: string | number = value;

    if (type === 'number') {
      parsedValue = parseInt(value, 10);
      if (isNaN(parsedValue)) parsedValue = 0;
    }

    onChange({ [name]: parsedValue });
  };

  return (
    <>
      <section className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 shrink-0">
        <h2 className="font-sans text-xs uppercase tracking-widest mb-4 font-bold text-emerald-500">Input Strings</h2>
        <div className="space-y-4">
          <div className="flex flex-col">
            <label className="text-[10px] font-sans uppercase font-bold opacity-50 ml-2">From</label>
            <input
              type="text"
              name="source"
              value={config.source}
              onChange={handleChange}
              className="bg-emerald-50 font-sans border-none rounded-2xl px-4 py-2 text-xl font-bold focus:outline-none focus:ring-2 ring-emerald-300 transition-all uppercase"
              placeholder="BOOK"
              maxLength={12}
            />
          </div>
          <div className="flex flex-col">
            <label className="text-[10px] font-sans uppercase font-bold opacity-50 ml-2">To</label>
            <input
              type="text"
              name="target"
              value={config.target}
              onChange={handleChange}
              className="bg-sky-50 font-sans border-none rounded-2xl px-4 py-2 text-xl font-bold focus:outline-none focus:ring-2 ring-sky-300 transition-all uppercase"
              placeholder="BACK"
              maxLength={12}
            />
          </div>
        </div>
      </section>

      <section className="bg-white p-6 rounded-3xl shadow-sm border border-emerald-100 shrink-0">
        <h2 className="font-sans text-xs uppercase tracking-widest mb-4 font-bold text-emerald-500">Cost Parameters</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-2xl bg-gray-50 flex justify-between items-center group focus-within:ring-2 ring-emerald-300 transition-all">
            <span className="text-sm italic">Insert (I)</span>
            <input
              type="number"
              name="insertCost"
              value={config.insertCost}
              onChange={handleChange}
              min={0}
              className="w-12 bg-transparent text-right font-sans font-bold text-emerald-600 focus:outline-none"
            />
          </div>
          <div className="p-3 rounded-2xl bg-gray-50 flex justify-between items-center group focus-within:ring-2 ring-emerald-300 transition-all">
            <span className="text-sm italic">Delete (D)</span>
            <input
              type="number"
              name="deleteCost"
              value={config.deleteCost}
              onChange={handleChange}
              min={0}
              className="w-12 bg-transparent text-right font-sans font-bold text-emerald-600 focus:outline-none"
            />
          </div>
          <div className="p-3 rounded-2xl bg-gray-50 col-span-2 flex justify-between items-center group focus-within:ring-2 ring-emerald-300 transition-all">
            <span className="text-sm italic">Substitute (S)</span>
            <input
              type="number"
              name="substituteCost"
              value={config.substituteCost}
              onChange={handleChange}
              min={0}
              className="w-12 bg-transparent text-right font-sans font-bold text-emerald-600 focus:outline-none"
            />
          </div>
        </div>
      </section>
    </>
  );
};

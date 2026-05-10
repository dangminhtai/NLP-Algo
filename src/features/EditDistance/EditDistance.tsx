import React from 'react';
import { useEditDistance } from './hooks/useEditDistance';
import { ControlPanel } from './components/ControlPanel';
import { DistanceMatrix } from './components/DistanceMatrix';

export const EditDistanceFeature: React.FC = () => {
  const { config, updateConfig, matrix } = useEditDistance({
    source: 'BOOK',
    target: 'BACK',
    insertCost: 1,
    deleteCost: 1,
    substituteCost: 2,
  });

  return (
    <>
      <aside className="w-full md:w-1/4 flex flex-col gap-6 overflow-y-auto custom-scrollbar shrink-0">
        <ControlPanel config={config} onChange={updateConfig} />
        
        <div className="mt-auto hidden md:block pb-2">
          <p className="text-xs leading-relaxed italic opacity-70">
            Edit distance measures the minimum number of operations required to transform one string into another.
          </p>
        </div>
      </aside>

      <section className="flex-1 flex flex-col bg-white md:rounded-[40px] rounded-3xl shadow-xl border border-emerald-50 overflow-hidden min-h-[400px]">
        <DistanceMatrix 
          matrix={matrix} 
          source={config.source.toUpperCase()} 
          target={config.target.toUpperCase()} 
        />
      </section>
    </>
  );
};

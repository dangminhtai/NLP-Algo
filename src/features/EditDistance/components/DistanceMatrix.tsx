import React from 'react';
import { CellData } from '@/src/types/editDistance';
import { motion, AnimatePresence } from 'motion/react';

interface DistanceMatrixProps {
  matrix: CellData[][];
  source: string;
  target: string;
}

export const DistanceMatrix: React.FC<DistanceMatrixProps> = ({ matrix, source, target }) => {
  const m = source.length;
  const n = target.length;

  const resultDistance = matrix[m]?.[n]?.val ?? 0;

  return (
    <>
      <div className="p-4 md:p-6 border-b border-gray-100 flex justify-between items-center bg-emerald-50 shrink-0">
        <h3 className="font-sans font-bold text-xs md:text-sm tracking-tight text-emerald-600">OPTIMAL ALIGNMENT MATRIX</h3>
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-emerald-300"></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-sky-300"></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-yellow-300"></div>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-4 md:p-8 flex justify-center items-center relative custom-scrollbar bg-white min-h-0">
        <div className="flex flex-col gap-2 min-w-max m-auto">
          {/* Render từ hàng m xuống 0 */}
          {Array.from({ length: m + 1 }).map((_, rIndex) => {
            const i = m - rIndex; // Chỉ số chuỗi source
            const sourceChar = i === 0 ? '#' : source[i - 1];

            return (
              <div key={`row-${i}`} className="flex gap-2">
                {/* Tiêu đề hàng (chuỗi gốc) */}
                <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center font-sans font-black text-xl text-gray-300 shrink-0">
                  {sourceChar}
                </div>

                {/* Các ô giá trị (0 đến n) */}
                {Array.from({ length: n + 1 }).map((_, j) => {
                  const cell = matrix[i] && matrix[i][j];
                  if (!cell) return <div key={`empty-${i}-${j}`} className="w-12 h-12 md:w-14 md:h-14 shrink-0" />;

                  const isOptimal = cell.isOptimalPath;
                  const arrowsText = cell.arrows.join('');
                  
                  return (
                    <div key={`cell-${i}-${j}`} className="w-12 h-12 md:w-14 md:h-14 shrink-0 relative">
                      <AnimatePresence mode="popLayout">
                        <motion.div
                          key={`val-${isOptimal}-${cell.val}-${arrowsText}`}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.2 }}
                          className={`absolute inset-0 flex flex-col items-center justify-center font-sans transition-colors
                            ${isOptimal 
                              ? 'text-lg font-bold text-emerald-600 border-2 border-emerald-200 rounded-xl bg-emerald-50 shadow-sm z-10' 
                              : 'text-xs italic text-gray-400'
                            }`}
                        >
                          {arrowsText && (
                            <span className={isOptimal ? 'text-xs leading-none opacity-80 mb-0.5' : 'text-[10px] leading-none mb-0.5'}>
                              {arrowsText}
                            </span>
                          )}
                          <span className={isOptimal ? 'leading-none' : ''}>{cell.val}</span>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {/* Cột tiêu đề dưới cùng (chuỗi mục tiêu) */}
          <div className="flex gap-2 shrink-0">
            {/* Ô trống ở góc */}
            <div className="w-12 h-12 md:w-14 md:h-14 font-sans font-black text-xl text-gray-300 flex items-center justify-center shrink-0">
              {/* Corner */}
            </div>
            
            {Array.from({ length: n + 1 }).map((_, j) => {
              const targetChar = j === 0 ? '#' : target[j - 1];
              return (
                <div key={`col-${j}`} className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center font-sans font-black text-xl text-gray-300 shrink-0">
                  {targetChar}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 bg-yellow-50 flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4 shrink-0 border-t border-yellow-100">
        <div className="p-3 bg-white rounded-2xl shadow-sm text-xs md:text-sm border border-yellow-200 whitespace-nowrap">
          <span className="font-bold">Result:</span> Distance is <span className="text-emerald-600 font-black text-lg ml-1">{resultDistance}</span>
        </div>
        <p className="text-[10px] md:text-xs font-sans font-medium opacity-60 leading-tight uppercase tracking-tight text-center sm:text-left">
          Optimal sequence found using Dynamic Programming Bottom-Up Approach.
        </p>
      </div>
    </>
  );
};

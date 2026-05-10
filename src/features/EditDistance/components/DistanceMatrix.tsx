import React, { useRef, useState, useCallback, useEffect } from 'react';
import { CellData } from '@/src/types/editDistance';
import { motion, AnimatePresence } from 'motion/react';
import { toPng } from 'html-to-image';
import { ZoomIn, ZoomOut, RotateCcw, Download, Maximize, Minimize } from 'lucide-react';

interface DistanceMatrixProps {
  matrix: CellData[][];
  source: string;
  target: string;
}

export const DistanceMatrix: React.FC<DistanceMatrixProps> = ({ matrix, source, target }) => {
  const m = source.length;
  const n = target.length;

  const resultDistance = matrix[m]?.[n]?.val ?? 0;

  const matrixRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.4));
  const handleZoomReset = () => setZoom(1);
  const toggleFullscreen = () => setIsFullscreen(!isFullscreen);

  // Focus and handle escape key for fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    if (isFullscreen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  const handleDownload = useCallback(() => {
    if (matrixRef.current === null) {
      return;
    }
    
    // Create a temporary clone to render without zoom effects
    toPng(matrixRef.current, { 
      cacheBust: true, 
      backgroundColor: '#ffffff', 
      pixelRatio: 2,
      style: {
        transform: 'none',
        zoom: '1'
      }
    })
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.download = `edit-distance-${source}-to-${target}.png`;
        link.href = dataUrl;
        link.click();
      })
      .catch((err) => {
        console.error('Failed to export image', err);
      });
  }, [matrixRef, source, target]);

  return (
    <div className={isFullscreen 
      ? "fixed inset-0 z-50 flex flex-col bg-white overflow-hidden shadow-2xl"
      : "flex-1 flex flex-col h-full min-h-0"
    }>
      <div className="p-4 md:p-6 border-b border-gray-100 flex flex-wrap justify-between items-center bg-emerald-50 shrink-0 gap-4">
        <h3 className="font-sans font-bold text-xs md:text-sm tracking-tight text-emerald-600">
          OPTIMAL ALIGNMENT MATRIX {isFullscreen && "(FULLSCREEN)"}
        </h3>
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex bg-white border border-emerald-200 rounded-lg shadow-sm text-emerald-700">
            <button onClick={handleZoomOut} className="p-1.5 hover:bg-emerald-50 transition-colors rounded-l-lg" title="Zoom Out">
              <ZoomOut size={16} />
            </button>
            <div className="px-2 py-1.5 text-xs font-bold border-x border-emerald-100 flex items-center justify-center min-w-[3.5rem] tabular-nums">
              {Math.round(zoom * 100)}%
            </div>
            <button onClick={handleZoomIn} className="p-1.5 hover:bg-emerald-50 transition-colors" title="Zoom In">
              <ZoomIn size={16} />
            </button>
            <button onClick={handleZoomReset} className="p-1.5 border-l border-emerald-100 hover:bg-emerald-50 transition-colors rounded-r-lg" title="Reset Zoom">
              <RotateCcw size={16} />
            </button>
          </div>
          
          <button 
            onClick={toggleFullscreen} 
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-emerald-200 hover:bg-emerald-50 text-emerald-700 text-xs font-bold rounded-lg shadow-sm transition-colors" 
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            <span className="hidden sm:inline">{isFullscreen ? "Exit" : "Full"}</span>
          </button>

          <button onClick={handleDownload} className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-sm transition-colors" title="Save Image">
            <Download size={16} />
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </div>
      
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-auto bg-slate-50 relative custom-scrollbar flex min-h-0 cursor-move"
      >
        <div 
          className="m-auto p-4 md:p-8"
          style={{ zoom: zoom } as React.CSSProperties}
        >
          <div ref={matrixRef} className="flex flex-col gap-2 min-w-max p-6 bg-white rounded-3xl shadow-sm border border-emerald-100/50">
            {/* Render từ hàng m xuống 0 */}
            {Array.from({ length: m + 1 }).map((_, rIndex) => {
              const i = m - rIndex; // Chỉ số chuỗi source
              const sourceChar = i === 0 ? '#' : source[i - 1];

              return (
                <div key={`row-${i}`} className="flex gap-2">
                  {/* Tiêu đề hàng (chuỗi gốc) */}
                  <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center font-sans font-black text-xl text-emerald-300/50 shrink-0">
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
                                : 'text-xs italic text-slate-400'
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
              <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center shrink-0"></div>
              
              {Array.from({ length: n + 1 }).map((_, j) => {
                const targetChar = j === 0 ? '#' : target[j - 1];
                return (
                  <div key={`col-${j}`} className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center font-sans font-black text-xl text-emerald-300/50 shrink-0">
                    {targetChar}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 md:p-6 bg-yellow-50 flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-4 shrink-0 border-t border-yellow-100 mt-auto">
        <div className="p-3 bg-white rounded-2xl shadow-sm text-xs md:text-sm border border-yellow-200 whitespace-nowrap">
          <span className="font-bold">Result:</span> Distance is <span className="text-emerald-600 font-black text-xl ml-1">{resultDistance}</span>
        </div>
        <p className="text-[10px] md:text-xs font-sans font-semibold opacity-60 leading-tight uppercase tracking-tight text-center sm:text-left text-slate-600">
          Optimal sequence found using Dynamic Programming Bottom-Up Approach.
        </p>
      </div>
    </div>
  );
};

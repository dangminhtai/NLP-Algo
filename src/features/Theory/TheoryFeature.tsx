import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { chapters } from './data/chapters';

export const TheoryFeature: React.FC = () => {
  const [activeChapterId, setActiveChapterId] = useState(chapters[0].id);

  const activeChapter = chapters.find(c => c.id === activeChapterId) || chapters[0];

  return (
    <div className="flex flex-col md:flex-row w-full flex-1 gap-6 min-h-[500px] md:h-full md:min-h-0 md:overflow-hidden">
      {/* Sidebar for Navigation */}
      <aside className="w-full md:w-64 flex flex-col shrink-0 gap-2">
        <h2 className="font-sans font-bold text-emerald-800 mb-2 px-2 uppercase text-xs tracking-widest hidden md:block">Danh mục</h2>
        <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-hidden pb-2 md:pb-0 custom-scrollbar wrap md:wrap-none">
          {chapters.map(chapter => (
            <button
              key={chapter.id}
              onClick={() => setActiveChapterId(chapter.id)}
              className={`text-left px-4 py-3 rounded-xl transition-colors font-medium whitespace-nowrap text-sm ${
                activeChapterId === chapter.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-100/50 text-emerald-900 hover:bg-emerald-200/50'
              }`}
            >
              {chapter.title}
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <section className="flex-1 bg-white rounded-3xl md:rounded-[40px] shadow-sm border border-emerald-100 overflow-hidden flex flex-col min-h-[400px]">
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="p-6 md:p-10 max-w-4xl mx-auto prose prose-emerald prose-sm md:prose-base prose-headings:font-sans prose-headings:font-bold prose-h1:text-emerald-700 prose-h2:text-emerald-600 prose-a:text-blue-600 w-full">
            <ReactMarkdown
              remarkPlugins={[remarkMath, remarkGfm]}
              rehypePlugins={[rehypeKatex]}
            >
              {activeChapter.content}
            </ReactMarkdown>
          </div>
        </div>
      </section>
    </div>
  );
};

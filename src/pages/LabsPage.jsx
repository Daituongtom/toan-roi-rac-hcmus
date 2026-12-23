import { useState } from 'react';
import { Lab1Recurrence } from '../components/labs/Lab1Recurrence.jsx';
import { Lab2NumberTheory } from '../components/labs/Lab2NumberTheory.jsx';
import { Lab3RelationsHasse } from '../components/labs/Lab3RelationsHasse.jsx';
import { Lab4Karnaugh } from '../components/labs/Lab4Karnaugh.jsx';

import { RichMathText } from '../components/MathTex.jsx';

const LAB_TABS = [
  { id: 'lab1', label: 'Lab 1: Đệ quy (Ch.4)', accent: 'bg-indigo-600' },
  { id: 'lab2', label: 'Lab 2: Euclide & $\\mathbb{Z}_n$ (Ch.5)', accent: 'bg-sky-600' },
  { id: 'lab3', label: 'Lab 3: Ma trận & Hasse (Ch.6)', accent: 'bg-emerald-600' },
  { id: 'lab4', label: 'Lab 4: Karnaugh 4 biến (Ch.7)', accent: 'bg-amber-500 text-slate-950' },
];

export function LabsPage() {
  const [activeLab, setActiveLab] = useState('lab1');

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
          4 Phòng Lab Tương Tác
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
          Chạy thuật toán chính xác trực tiếp trên trình duyệt để kiểm chứng bài làm và luyện phản xạ tự luận.
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 dark:border-zinc-800 pb-3">
        {LAB_TABS.map((lab) => {
          const isActive = activeLab === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActiveLab(lab.id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                isActive
                  ? `${lab.accent} ${lab.id === 'lab4' ? '' : 'text-white'} shadow-sm`
                  : 'border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
              }`}
            >
              <RichMathText text={lab.label} />
            </button>
          );
        })}
      </div>

      {activeLab === 'lab1' && <Lab1Recurrence />}
      {activeLab === 'lab2' && <Lab2NumberTheory />}
      {activeLab === 'lab3' && <Lab3RelationsHasse />}
      {activeLab === 'lab4' && <Lab4Karnaugh />}
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  BookMarked,
  FlaskConical,
  FileText,
  Zap,
  Moon,
  Sun,
  GraduationCap,
} from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { DashboardPage } from './pages/DashboardPage.jsx';
import { CheatsheetPage } from './pages/CheatsheetPage.jsx';
import { LabsPage } from './pages/LabsPage.jsx';
import { ExamsPage } from './pages/ExamsPage.jsx';
import { QuizPage } from './pages/QuizPage.jsx';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'cheatsheet', label: 'Cheatsheet', icon: BookMarked },
  { id: 'labs', label: '4 Phòng Lab', icon: FlaskConical },
  { id: 'exams', label: 'Thi thử 90p', icon: FileText },
  { id: 'quiz', label: 'Drill trị bẫy', icon: Zap },
];

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [darkMode, setDarkMode] = useLocalStorage('trr-dark-mode', true);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  const navigate = (pageId) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-60 lg:flex-col border-r border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/95">
        <div className="flex items-center gap-2.5 px-5 py-5 border-b border-slate-200 dark:border-zinc-800">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight">Toán rời rạc (TH)</div>
            <div className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
              HCMUS | Ôn thi 90 phút
            </div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`w-full flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 dark:border-zinc-800 p-4">
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 px-3 py-2 text-xs font-bold text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition cursor-pointer"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
            {darkMode ? 'Chuyển sang Sáng' : 'Chuyển sang Tối'}
          </button>
        </div>
      </aside>

      {/* Mobile Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold">Toán rời rạc (TH)</div>
            <div className="text-[10px] text-slate-500 dark:text-zinc-400">HCMUS 90 phút</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDarkMode((d) => !d)}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 dark:border-zinc-700 bg-slate-50 dark:bg-zinc-950 cursor-pointer"
          aria-label="Đổi giao diện Sáng / Tối"
        >
          {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
        </button>
      </header>

      {/* Main Content */}
      <main className="lg:pl-60 pb-24 lg:pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-5 sm:py-7">
          {activePage === 'dashboard' && <DashboardPage onNavigate={navigate} />}
          {activePage === 'cheatsheet' && <CheatsheetPage />}
          {activePage === 'labs' && <LabsPage />}
          {activePage === 'exams' && <ExamsPage />}
          {activePage === 'quiz' && <QuizPage />}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-slate-200 dark:border-zinc-800 bg-white/95 dark:bg-zinc-900/95 backdrop-blur px-1 py-1.5 lg:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-lg py-1.5 text-[10px] font-bold transition cursor-pointer ${
                active
                  ? 'text-indigo-600 dark:text-indigo-400'
                  : 'text-slate-500 dark:text-zinc-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

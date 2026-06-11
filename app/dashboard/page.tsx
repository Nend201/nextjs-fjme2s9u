// src/app/dashboard/page.tsx
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense, useState } from 'react';
// 🌟 核心：引入我們剛剛做好的「音樂遊戲積木」
import MusicGame from '@/components/MusicGame';

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const studentName = searchParams.get('name') || '測試同學';
  const studentClass = searchParams.get('class') || '1A';

  // 🌟 控制遊戲插槽狀態：false 顯示預留卡片，true 顯示遊戲組件
  const [showGame, setShowGame] = useState(false);

  const [stats] = useState({
    completedTasks: 0,
    learningTime: 0,
    averageScore: '--',
  });

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* 左側固定導航欄 (Sidebar) */}
      <aside className="w-64 bg-slate-900 text-slate-200 p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-8">
            <span className="text-3xl">🎵</span>
            <span className="text-lg font-bold tracking-wider text-white">
              CYS音樂學院
            </span>
          </div>
          <nav className="space-y-2">
            <a
              href="#"
              className="flex items-center space-x-3 bg-amber-600 text-white px-4 py-3 rounded-xl font-medium transition"
            >
              <span>🏠</span>
              <span>學生學習天地</span>
            </a>
            <a
              href="#"
              className="flex items-center space-x-3 text-slate-400 hover:bg-slate-800 hover:text-slate-200 px-4 py-3 rounded-xl transition"
            >
              <span>📊</span>
              <span>我的成績表 (暫未開放)</span>
            </a>
          </nav>
        </div>
        <button
          onClick={() => router.push('/')}
          className="w-full flex items-center justify-center space-x-2 bg-slate-800 hover:bg-red-900 hover:text-white text-slate-400 py-3 rounded-xl transition font-medium text-sm"
        >
          <span>🚪</span>
          <span>登出系統</span>
        </button>
      </aside>

      {/* 右側主要內容區 */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* 頂部歡迎列 */}
        <header className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              👋 歡迎回來，{studentName}！
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              所屬班別：
              <span className="bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-bold text-xs">
                {studentClass} 班
              </span>
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
              🧑‍🎓 學生帳號已認證
            </span>
          </div>
        </header>

        {/* 數據小卡片 */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="p-3 bg-blue-50 text-blue-600 text-2xl rounded-xl">
              🎯
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">
                已完成練習
              </p>
              <p className="text-2xl font-black text-slate-800 mt-1">
                {stats.completedTasks} 個
              </p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="p-3 bg-green-50 text-green-600 text-2xl rounded-xl">
              ⏱️
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">
                累積學習時數
              </p>
              <p className="text-2xl font-black text-slate-800 mt-1">
                {stats.learningTime} 分鐘
              </p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="p-3 bg-purple-50 text-purple-600 text-2xl rounded-xl">
              ✨
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">
                平均得分率
              </p>
              <p className="text-2xl font-black text-slate-800 mt-1">
                {stats.averageScore}
              </p>
            </div>
          </div>
        </section>

        {/* 📦 應用程式「插槽」展示區 */}
        <section className="max-w-3xl">
          <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center space-x-2">
            <span>🚀</span>
            <span>雲端教學工具應用程式</span>
          </h2>

          {/* 🌟 核心插槽控制邏輯 */}
          {!showGame ? (
            /* 狀態 A：如果未打開遊戲，顯示原本要求乾淨的預留空白卡片 */
            <div className="border-2 border-dashed border-slate-200 bg-white rounded-2xl p-12 text-center shadow-sm">
              <span className="text-5xl block mb-4">🧩</span>
              <h3 className="text-lg font-bold text-slate-700 mb-2">
                學習天地建構中
              </h3>
              <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed mb-6">
                學校已預備全新嘅「音樂符號對戰打怪遊戲（單人版）」。點擊下方按鈕即可實時掛載並啟動雲端應用程式！
              </p>

              {/* 點擊這個按鈕，就會啟動遊戲 */}
              <button
                onClick={() => setShowGame(true)}
                className="inline-flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 px-6 rounded-xl text-sm shadow-md transition"
              >
                <span>🎮</span>
                <span>加載並啟動：音樂符號對戰遊戲</span>
              </button>
            </div>
          ) : (
            /* 狀態 B：如果打開了遊戲，就在這個插槽位置直接渲染出遊戲組件 */
            /* 我們傳入 onClose 函數，當遊戲點擊離開時，把 showGame 設回 false */
            <div className="animate-fadeIn">
              <MusicGame onClose={() => setShowGame(false)} />
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center text-slate-500">
          正在安全加載 CYS 雲端環境...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}

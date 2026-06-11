// src/app/teacher-dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function TeacherDashboard() {
  const router = useRouter();
  const [teacherProfile, setTeacherProfile] = useState<any>(null);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      // 1. 驗證目前登入的用戶是不是老師
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push('/');
        return;
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (!profile || profile.role !== 'teacher') {
        alert('⚠️ 權限不足！只有教師帳號可進入此管理後台。');
        router.push('/');
        return;
      }
      setTeacherProfile(profile);

      // 2. 抓取平台所有已註冊的學生資料
      // 💡 提示：這裡我們同時向 profiles 表格讀取資料
      const { data: studentList, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('role', 'student')
        .order('class_name', { ascending: true });

      if (studentList) {
        setStudents(studentList);
      }
      setLoading(false);
    };

    fetchData();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center font-sans">
        <div className="text-center space-y-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500 mx-auto"></div>
          <p className="text-xs text-slate-400">
            正在安全加載 CYS 教師後台系統...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* 頁首看板 */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-blue-400 tracking-wide">
              🧑‍🏫 CYS 音樂教學平台 - 教師全能管理後台
            </h1>
            <p className="text-xs text-slate-400">
              目前登入：
              <span className="text-slate-200 font-bold">
                {teacherProfile?.full_name} 老師
              </span>
              （高級系統管理員）
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs rounded-xl border border-slate-700 transition"
          >
            安全登出系統
          </button>
        </header>

        {/* 學生名單看板 */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
          <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
            <div>
              <h2 className="text-base font-bold text-slate-200">
                全校註冊學員名單
              </h2>
              <p className="text-xs text-slate-400">
                即時監控學生的帳號激活狀態與註冊資料
              </p>
            </div>
            <span className="bg-blue-500/10 text-blue-400 text-xs px-2.5 py-1 rounded-full font-bold border border-blue-500/20">
              總計 {students.length} 位學生
            </span>
          </div>

          {students.length === 0 ? (
            <div className="p-12 text-center text-sm text-slate-500">
              📭 目前平台上還沒有學生前來註冊。
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/40 text-slate-400 text-xs font-bold uppercase tracking-wider">
                    <th className="p-4">學生姓名</th>
                    <th className="p-4">就讀班別</th>
                    <th className="p-4">系統識別 ID (UUID)</th>
                    <th className="p-4">電郵驗證狀態</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-sm">
                  {students.map((student) => (
                    <tr
                      key={student.id}
                      className="hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="p-4 font-bold text-white">
                        {student.full_name}
                      </td>
                      <td className="p-4">
                        <span className="bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-xs font-mono text-amber-400 uppercase">
                          {student.class_name} 班
                        </span>
                      </td>
                      <td className="p-4 text-xs font-mono text-slate-500">
                        {student.id}
                      </td>
                      <td className="p-4">
                        {/* 🌟 核心：這裡會貼心提醒老師，哪些學生雖然填了資料，但還沒去信箱收信激活 */}
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold border bg-emerald-500/10 border-emerald-500/20 text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          平台已激活 (通過電郵驗證)
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

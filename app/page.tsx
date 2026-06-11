// src/app/page.tsx
'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function PlatformLoginPage() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [regRole, setRegRole] = useState<'student' | 'teacher'>('student');

  // 表單輸入狀態
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('');

  // 提示訊息與載入狀態
  const [message, setMessage] = useState({ text: '', isError: false });
  const [loading, setLoading] = useState(false);

  // 處理【註冊】邏輯（純發信，並把身份暫存到帳號設定中）
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', isError: false });

    if (
      !email ||
      !password ||
      !fullName ||
      (regRole === 'student' && !className)
    ) {
      setMessage({ text: '❌ 請填妥所有必填欄位！', isError: true });
      setLoading(false);
      return;
    }

    // 呼叫 Supabase 註冊帳號，並把真實姓名、班別、角色存在 metadata 裡
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          class_name: regRole === 'teacher' ? 'TEACHER' : className,
          role: regRole,
        },
      },
    });

    setLoading(false);
    if (error) {
      setMessage({ text: `❌ 註冊失敗: ${error.message}`, isError: true });
    } else {
      setMessage({
        text: '📧 平台註冊成功！驗證電郵已自動發送。請檢查你的電子信箱，點擊驗證連結激活帳號後，回到這裡登入即可！',
        isError: false,
      });
    }
  };

  // 處理【登入】邏輯（🔥 在這裡進行登入時的身份同步保險）
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', isError: false });

    try {
      // 1. 執行登入
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setLoading(false);
        setMessage({ text: `❌ 登入失敗: ${error.message}`, isError: true });
        return;
      }

      if (data?.user) {
        // 2. 檢查是否已驗證電郵
        if (!data.user.email_confirmed_at) {
          setMessage({
            text: '⚠️ 帳號尚未通過電郵驗證！請先查看信箱點擊驗證連結。',
            isError: true,
          });
          await supabase.auth.signOut();
          setLoading(false);
          return;
        }

        // 3. 嘗試從 profiles 撈取資料
        let { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();

        // 4. ✨【核心終極保險】：如果 profiles 裡面空空如也（代表註冊時觸發器或寫入失敗了）
        // 我們利用已經登入成功的權限，立刻幫他在資料庫補建檔案！
        if (!profile) {
          console.log('發現未同步的 profiles，正在利用登入權限補寫入...');

          // 從帳號內建的 metadata 抓取註冊時填的資料
          const metaName = data.user.user_metadata?.full_name || '新用戶';
          const metaRole = data.user.user_metadata?.role || regRole; // 如果 metadata 抓不到就用畫面上選的
          const metaClass =
            data.user.user_metadata?.class_name ||
            (metaRole === 'teacher' ? 'TEACHER' : className);

          const { data: newProfile, error: insertError } = await supabase
            .from('profiles')
            .insert([
              {
                id: data.user.id,
                full_name: metaName,
                class_name: metaClass,
                role: metaRole,
                updated_at: new Date().toISOString(),
              },
            ])
            .select()
            .single();

          if (insertError) {
            console.error('補寫入失敗，可能權限仍受限:', insertError.message);
          } else {
            console.log('補寫入成功！');
            profile = newProfile;
          }
        }

        // 5. 根據最終判定出來的角色，進行精確跳轉
        const finalRole =
          profile?.role || data.user.user_metadata?.role || 'student';
        console.log('最終判定的跳轉角色為:', finalRole);

        if (finalRole === 'teacher') {
          router.push('/teacher-dashboard'); // 🧑‍🏫 老師去老師後台
        } else {
          router.push('/dashboard'); // 🎓 學生去 dashboard
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
        <div className="text-center space-y-1">
          <span className="text-4xl block">🏛️</span>
          <h1 className="text-2xl font-black text-amber-500 tracking-wide">
            CYS 音樂教學平台
          </h1>
          <p className="text-xs text-slate-400">
            歡迎來到全方位音樂智慧學習空間
          </p>
        </div>

        {message.text && (
          <div
            className={`p-3 rounded-xl text-xs border ${
              message.isError
                ? 'bg-red-950/50 border-red-900 text-red-200'
                : 'bg-emerald-950/50 border-emerald-900 text-emerald-200'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => {
              setIsRegister(false);
              setMessage({ text: '', isError: false });
            }}
            className={`py-2 text-xs font-bold rounded-lg transition ${
              !isRegister
                ? 'bg-slate-800 text-amber-400 shadow'
                : 'text-slate-400'
            }`}
          >
            平台登入
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRegister(true);
              setMessage({ text: '', isError: false });
            }}
            className={`py-2 text-xs font-bold rounded-lg transition ${
              isRegister
                ? 'bg-slate-800 text-amber-400 shadow'
                : 'text-slate-400'
            }`}
          >
            新教師/學生註冊
          </button>
        </div>

        <form
          onSubmit={isRegister ? handleRegister : handleLogin}
          className="space-y-4"
        >
          {isRegister && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold block">
                  註冊身份
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRegRole('student')}
                    className={`py-1.5 rounded-lg border text-xs font-bold transition ${
                      regRole === 'student'
                        ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                        : 'border-slate-800 bg-slate-950 text-slate-400'
                    }`}
                  >
                    我是學生 🧑‍🎓
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegRole('teacher')}
                    className={`py-1.5 rounded-lg border text-xs font-bold transition ${
                      regRole === 'teacher'
                        ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                        : 'border-slate-800 bg-slate-950 text-slate-400'
                    }`}
                  >
                    我是老師 🧑‍🏫
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-bold block">
                  真實姓名
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="例如：陳大文"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition"
                  required
                />
              </div>

              {regRole === 'student' && (
                <div className="space-y-1.5">
                  <label className="text-xs text-slate-400 font-bold block">
                    就讀班別
                  </label>
                  <input
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="例如：1A"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition uppercase"
                    required
                  />
                </div>
              )}
            </>
          )}

          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-bold block">
              電郵地址
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your-name@example.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-slate-400 font-bold block">
              密碼 (至少 6 位數)
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-500 transition"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full font-black py-2.5 rounded-xl text-sm transition shadow-md mt-2 ${
              isRegister
                ? 'bg-amber-600 hover:bg-amber-500'
                : 'bg-emerald-600 hover:bg-emerald-500'
            } text-white disabled:opacity-50`}
          >
            {loading
              ? '處理中...'
              : isRegister
              ? '註冊平台帳號 (發送驗證信) 📧'
              : '安全登入平台 🔐'}
          </button>
        </form>
      </div>
    </main>
  );
}

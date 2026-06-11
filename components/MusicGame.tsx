// src/components/MusicGame.tsx
'use client';

import { useState, useRef } from 'react';

interface Question {
  id: number;
  text: string;
  answers: string[];
  hint: string;
}

// 🌟 30 條音樂題目（已針對特殊字符進行安全轉義）
const QUESTION_BANK: Question[] = [
  {
    id: 1,
    text: '在 4/4 拍中，一個 ___ 佔一拍。',
    answers: ['♩'],
    hint: '提示：四分音符',
  },
  {
    id: 2,
    text: '這個符號 ___ 代表八分音符，長度是半拍。',
    answers: ['♪'],
    hint: '提示：一條尾巴的音符',
  },
  {
    id: 3,
    text: '高音譜號又稱為 ___ 。',
    answers: ['𝄞'],
    hint: '提示：常見於旋律樂器',
  },
  {
    id: 4,
    text: '低音譜號又稱為 ___ 。',
    answers: ['𝄢'],
    hint: '提示：常見於大提琴或鋼琴左手',
  },
  {
    id: 5,
    text: '中音譜號又稱為 ___ 。',
    answers: ['𝄡'],
    hint: '提示：中提琴專用譜號',
  },
  {
    id: 6,
    text: '要將音符暫時降低半音，我們要在音符前加上 ___ 。',
    answers: ['♭'],
    hint: '提示：臨時降號',
  },
  {
    id: 7,
    text: '要將音符暫時升高半音，我們要在音符前加上 ___ 。',
    answers: ['♯'],
    hint: '提示：臨時升號',
  },
  {
    id: 8,
    text: '要還原被升高的音符，需要使用 ___ 。',
    answers: ['♮'],
    hint: '提示：自然譜號',
  },
  {
    id: 9,
    text: '兩個八分音符用一條橫梁連接在一起，會變成 ___ 。',
    answers: ['♫'],
    hint: '提示：兩個八度音符相連',
  },
  {
    id: 10,
    text: '四個十六分音符，如果兩兩用雙橫梁相連，會呈現為 ___ 。',
    answers: ['♬'],
    hint: '提示：雙橫梁相連',
  },
  {
    id: 11,
    text: '在小提琴樂譜的最左端，通常會看到 ___ 譜號。',
    answers: ['𝄞'],
    hint: '提示：G音譜號',
  },
  {
    id: 12,
    text: '在長號或巴松管的樂譜開頭，通常使用 ___ 譜號。',
    answers: ['𝄢'],
    hint: '提示：F音譜號',
  },
  {
    id: 13,
    text: '___ 的形狀像一個英文字母 B 的變形，意思是降低半音。',
    answers: ['♭'],
    hint: '提示：臨時降號',
  },
  {
    id: 14,
    text: '___ 像一個井字號，意思是升高半音。',
    answers: ['♯'],
    hint: '提示：臨時升號',
  },
  {
    id: 15,
    text: '鋼琴的中央 C 在 ___ 譜號中位於第三線。',
    answers: ['𝄡'],
    hint: '提示：C音譜號',
  },
  {
    id: 16,
    text: '一小節內如果有了 ___，該音符直至小節完結前都需維持升高的音高。',
    answers: ['♯'],
    hint: '提示：臨時升號',
  },
  {
    id: 17,
    text: '音符 ___ 和 ___ 的長度相加，剛好等於一個四分音符的長度。',
    answers: ['♪', '♪'],
    hint: '提示：兩個半拍相加',
  },
  {
    id: 18,
    text: '在鋼琴總譜中，上方樂譜用 ___ 譜號，下方樂譜用 ___ 譜號。',
    answers: ['𝄞', '𝄢'],
    hint: '提示：高音與低音譜號順序',
  },
  {
    id: 19,
    text: '當同一個音符同時出現了變音記號，___ 會解除變音的效果。',
    answers: ['♮'],
    hint: '提示：還原音高',
  },
  {
    id: 20,
    text: '這個音符 ___ 比雙橫梁的十六分音符的單個音符長度要長一倍。',
    answers: ['♪'],
    hint: '提示：半拍比四分之一拍',
  },
  {
    id: 21,
    text: 'C大調不包含任何升降號，所有音符本質上都是 ___ 音。',
    answers: ['♮'],
    hint: '提示：自然音記號',
  },
  {
    id: 22,
    text: '在鍵盤上，將 F 音往右移一個半音會變成 F___。',
    answers: ['♯'],
    hint: '提示：升 F',
  },
  {
    id: 23,
    text: '在鍵盤上，將 B 音往左移一個半音會變成 B___。',
    answers: ['♭'],
    hint: '提示：降 B',
  },
  {
    id: 24,
    text: '我們常用 ___ 符號來組合多個八分音符，使樂譜更易閱讀。',
    answers: ['♫'],
    hint: '提示：八度相連',
  },
  {
    id: 25,
    text: '音符 ___ 包含了雙橫梁，代表它的速度比八分音符相連快一倍。',
    answers: ['♬'],
    hint: '提示：十六分音符相連',
  },
  {
    id: 26,
    text: '長度計算法：兩個 ___ 相加等於一個相連八分音符的時間長度。',
    answers: ['♪'],
    hint: '提示：注意符號對應',
  },
  {
    id: 27,
    text: '譜號大集合：高音、中音、低音譜號依序為 ___、___、___。',
    answers: ['𝄞', '𝄡', '𝄢'],
    hint: '提示：依次選擇三個譜號',
  },
  {
    id: 28,
    text: '變音記號大集合：升記號、降記號、還原記號依序為 ___、___、___。',
    answers: ['♯', '♭', '♮'],
    hint: '提示：依次選擇三個記號',
  },
  {
    id: 29,
    text: '一個四分音符裡面包含了四個單獨的 ___ 音符長度。',
    answers: ['♬'],
    hint: '提示：十六分音符',
  },
  {
    id: 30,
    text: '如果取消了調號的限制，想讓音符回到鋼琴白鍵的音，要加 ___ 。',
    answers: ['♮'],
    hint: '提示：自然譜號',
  },
];

const BUTTONS = ['♩', '♪', '♫', '♬', '♭', '♮', '♯', '𝄞', '𝄡', '𝄢'];

// 👾 不同 Level 變化的怪獸形象庫
const MONSTER_AVATARS = {
  stage1: `
      /\\_/\\
     ( o.o )
      > ^ <
    [ Lv.1-2 小萌怪 ]
  `,
  stage2: `
     /\\---/\\
    /  _ _  \\
   (  (o) (o)  )
    \\___^___/
     /|||||\\
    [ Lv.3-5 巨頭妖 ]
  `,
  stage3: `
    __      __
   /  \\____/  \\
  |  🔴    🔴  |
  |    ____    |
   \\  /||||\\  /
    \\________/
     /      \\
    [ Lv.6-9 深淵魔 ]
  `,
  stage4: `
       /\\    /\\
      /  \\__/  \\
     /  🔴  🔴  \\
    |    ____    |
     \\  /vvvv\\  /
      \\________/
      /        \\
     /|   🔥   |\\
    / |________| \\
  [ Lv.10+ 符號暴君 ]
  `,
};

export default function MusicGame({ onClose }: { onClose: () => void }) {
  const gameRef = useRef<HTMLDivElement>(null);
  const [gameState, setGameState] = useState<'start' | 'playing' | 'summary'>(
    'start'
  );
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState<Question[]>([]);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [playerHP, setPlayerHP] = useState(100);
  const [monsterHP, setMonsterHP] = useState(100);
  const [monsterMaxHP, setMonsterMaxHP] = useState(100);
  const [monsterLevel, setMonsterLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [attackPower, setAttackPower] = useState(20);
  const [stats, setStats] = useState({ correct: 0, wrong: 0, defeated: 0 });
  const [battleLog, setBattleLog] = useState('準備與樂理怪獸戰鬥！');
  const [isAttacking, setIsAttacking] = useState(false);
  const [isHurt, setIsHurt] = useState(false);

  // 計算目前等級對應的怪獸造型
  const getCurrentMonsterAvatar = () => {
    if (monsterLevel >= 10) return MONSTER_AVATARS.stage4;
    if (monsterLevel >= 6) return MONSTER_AVATARS.stage3;
    if (monsterLevel >= 3) return MONSTER_AVATARS.stage2;
    return MONSTER_AVATARS.stage1;
  };

  const startGame = () => {
    const shuffled = [...QUESTION_BANK].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentQIndex(0);
    setSelectedAnswers([]);
    setPlayerHP(100);
    setMonsterHP(100);
    setMonsterMaxHP(100);
    setMonsterLevel(1);
    setScore(0);
    setCombo(0);
    setAttackPower(20);
    setStats({ correct: 0, wrong: 0, defeated: 0 });
    setBattleLog('戰鬥開始！請根據題目選出正確的音樂符號！');
    setGameState('playing');
    playAudio(440, 'sine', 0.2);
  };

  const playAudio = (
    frequency: number,
    type: OscillatorType = 'sine',
    duration = 0.1,
    sequence?: { f: number; d: number }[]
  ) => {
    if (isMuted) return;
    try {
      const AudioContext =
        window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      if (sequence) {
        let time = ctx.currentTime;
        sequence.forEach((note) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = type;
          osc.frequency.setValueAtTime(note.f, time);
          gain.gain.setValueAtTime(0.1, time);
          gain.gain.exponentialRampToValueAtTime(0.01, time + note.d);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(time);
          osc.stop(time + note.d);
          time += note.d;
        });
      } else {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          0.01,
          ctx.currentTime + duration
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
      }
    } catch (e) {}
  };

  const triggerSound = (
    action: 'correct' | 'wrong' | 'attack' | 'victory' | 'heal'
  ) => {
    switch (action) {
      case 'correct':
        playAudio(0, 'sine', 0, [
          { f: 523.25, d: 0.1 },
          { f: 659.25, d: 0.1 },
          { f: 783.99, d: 0.15 },
        ]);
        break;
      case 'wrong':
        playAudio(180, 'sawtooth', 0.3);
        break;
      case 'attack':
        playAudio(220, 'triangle', 0.15);
        break;
      case 'heal':
        playAudio(0, 'sine', 0, [
          { f: 392, d: 0.08 },
          { f: 523, d: 0.08 },
          { f: 659, d: 0.08 },
          { f: 880, d: 0.15 },
        ]);
        break;
      case 'victory':
        playAudio(0, 'sine', 0, [
          { f: 523, d: 0.1 },
          { f: 659, d: 0.1 },
          { f: 783, d: 0.1 },
          { f: 1046, d: 0.3 },
        ]);
        break;
    }
  };

  const toggleFullscreen = () => {
    if (!gameRef.current) return;
    if (!document.fullscreenElement) {
      gameRef.current
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  };

  const currentQuestion = shuffledQuestions[currentQIndex];

  const handleSelectSymbol = (symbol: string) => {
    if (!currentQuestion) return;
    if (selectedAnswers.length < currentQuestion.answers.length) {
      setSelectedAnswers([...selectedAnswers, symbol]);
    }
  };

  const handleCancel = () => {
    setSelectedAnswers(selectedAnswers.slice(0, -1));
  };

  const handleSubmit = () => {
    if (
      !currentQuestion ||
      selectedAnswers.length !== currentQuestion.answers.length
    )
      return;
    const isCorrect = currentQuestion.answers.every(
      (ans, idx) => ans === selectedAnswers[idx]
    );

    if (isCorrect) {
      triggerSound('correct');
      const newCombo = combo + 1;
      setCombo(newCombo);
      setStats((prev) => ({ ...prev, correct: prev.correct + 1 }));
      let damage = attackPower;
      let logBonus = '';
      let nextAttackPower = attackPower;
      let currentHP = playerHP;

      if (newCombo >= 3 && newCombo % 3 === 0) {
        triggerSound('heal');
        currentHP = Math.min(100, playerHP + 20);
        setPlayerHP(currentHP);
        nextAttackPower = attackPower + 5;
        setAttackPower(nextAttackPower);
        damage = damage * 2;
        logBonus =
          '🔥 觸發 3 連擊大成功！補血 +20，攻擊力永久提升！造成 2 倍爆擊傷害！';
      } else {
        damage = Math.floor(damage * (1 + newCombo * 0.1));
        logBonus = `造成了 ${damage} 點傷害！(Combo 加成)`;
      }
      setScore((prev) => prev + 100 * newCombo);
      setIsAttacking(true);
      setTimeout(() => setIsAttacking(false), 500);

      const nextMonsterHP = monsterHP - damage;
      if (nextMonsterHP <= 0) {
        triggerSound('victory');
        setStats((prev) => ({ ...prev, defeated: prev.defeated + 1 }));
        setScore((prev) => prev + 500);
        const nextLevel = monsterLevel + 1;
        const nextMaxHP = 100 + nextLevel * 20;
        setMonsterLevel(nextLevel);
        setMonsterMaxHP(nextMaxHP);
        setMonsterHP(nextMaxHP);
        setBattleLog(
          `⚔️ 答對了！${logBonus}\n💀 成功擊敗了等階 ${monsterLevel} 怪獸！下一隻更強大嘅怪獸出現咗！(Lv.${nextLevel})`
        );
      } else {
        setMonsterHP(nextMonsterHP);
        setBattleLog(`⚔️ 答對了！${logBonus}`);
      }
    } else {
      triggerSound('wrong');
      setCombo(0);
      setStats((prev) => ({ ...prev, wrong: prev.wrong + 1 }));
      const nextPlayerHP = playerHP - 20;
      setIsHurt(true);
      setTimeout(() => setIsHurt(false), 500);

      if (nextPlayerHP <= 0) {
        setPlayerHP(0);
        setBattleLog(
          `💥 答錯了！正確答案是 [${currentQuestion.answers.join(
            ', '
          )}]。玩家 HP 歸零，戰敗！`
        );
        setTimeout(() => setGameState('summary'), 1500);
        return;
      } else {
        setPlayerHP(nextPlayerHP);
        setBattleLog(
          `💥 答錯了！受到了 20 點反噬傷害！正確答案是 [${currentQuestion.answers.join(
            ', '
          )}]`
        );
      }
    }

    setTimeout(() => {
      setSelectedAnswers([]);
      if (currentQIndex + 1 < shuffledQuestions.length) {
        setCurrentQIndex(currentQIndex + 1);
      } else {
        triggerSound('victory');
        setGameState('summary');
      }
    }, 1500);
  };

  const renderQuestionText = () => {
    if (!currentQuestion) return '';
    let text = currentQuestion.text;
    let parts = text.split('___');
    return (
      <div className="flex flex-wrap items-center justify-center gap-2 text-xl font-bold text-gray-100 text-center">
        {parts.map((part, index) => (
          <span key={index} className="flex items-center gap-1">
            <span>{part}</span>
            {index < parts.length - 1 && (
              <span className="inline-block min-w-[40px] h-[35px] border-2 rounded-xl text-center flex items-center justify-center text-amber-400 bg-slate-900 border-dashed border-slate-600">
                {selectedAnswers[index] || '?'}
              </span>
            )}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div
      ref={gameRef}
      className="w-full bg-slate-950 text-slate-100 flex flex-col justify-between font-sans rounded-2xl overflow-hidden border border-slate-800 shadow-2xl p-4 md:p-6 min-h-[550px]"
    >
      <header className="pb-4 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-xl">{'⚔️'}</span>
          <span className="font-black text-amber-500 text-sm">
            {'樂理符號大冒險'}
          </span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-1.5 bg-slate-800 rounded-lg text-sm"
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-1.5 bg-slate-800 rounded-lg text-sm"
          >
            {'📺'}
          </button>
          <button
            onClick={onClose}
            className="px-2.5 py-1 bg-red-900/60 text-red-200 rounded-lg text-xs font-bold border border-red-800"
          >
            {'離開遊戲'}
          </button>
        </div>
      </header>

      {gameState === 'start' && (
        <div className="flex-1 flex flex-col justify-center items-center py-6 text-center space-y-4">
          <span className="text-5xl block animate-bounce">{'🎴'}</span>
          <h2 className="text-2xl font-black text-amber-400">
            {'音樂符號對戰'}
          </h2>
          <p className="text-xs text-slate-400 max-w-sm">
            {'連續答對 3 題觸發神技：補血 +20 HP 且永久提升攻擊力！'}
          </p>
          <button
            onClick={startGame}
            className="w-full max-w-xs bg-amber-600 hover:bg-amber-500 text-white font-bold py-3 rounded-xl shadow-lg transition text-sm"
          >
            {'開始修練 ⚔️'}
          </button>
        </div>
      )}

      {gameState === 'playing' && currentQuestion && (
        <div className="flex-1 flex flex-col justify-between space-y-4 pt-4">
          {/* 血條看板 */}
          <div className="grid grid-cols-2 gap-3 bg-slate-900/80 p-3 rounded-xl border border-slate-800">
            <div className={isHurt ? 'animate-pulse bg-red-900/30' : ''}>
              <div className="flex justify-between text-[11px] text-slate-300">
                <span>{'🛡️ 玩家'}</span>
                <span>
                  {playerHP}
                  {'/100'}
                </span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-green-500"
                  style={{ width: `${playerHP}%` }}
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-slate-300 flex-row-reverse">
                <span>{`👾 首領 Lv.${monsterLevel}`}</span>
                <span>
                  {monsterHP}
                  {`/${monsterMaxHP}`}
                </span>
              </div>
              <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-red-500"
                  style={{ width: `${(monsterHP / monsterMaxHP) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* 🌟 核心：ASCII 怪獸形象展示區 */}
          <div className="flex-1 flex justify-center items-center py-4 bg-slate-900/40 rounded-xl border border-slate-900/60 relative overflow-hidden">
            <pre
              className={`font-mono text-center leading-tight whitespace-pre text-red-500 font-black tracking-wider transition-all duration-150 ${
                isAttacking ? 'scale-110 rotate-3 text-amber-400' : ''
              } ${
                monsterLevel >= 10
                  ? 'text-xl'
                  : monsterLevel >= 6
                  ? 'text-lg'
                  : 'text-base'
              }`}
            >
              {getCurrentMonsterAvatar()}
            </pre>
            {isAttacking && (
              <div className="absolute inset-0 bg-red-500/20 animate-pulse pointer-events-none rounded-xl" />
            )}
          </div>

          {/* 戰鬥記錄 */}
          <div className="p-1.5 bg-slate-950 text-center rounded-lg border border-slate-900 text-[10px] text-amber-400 font-mono">
            {battleLog}
          </div>

          {/* 題目區 */}
          <div className="flex-1 bg-slate-900 rounded-xl p-4 flex flex-col justify-center items-center relative min-h-[100px]">
            <span className="absolute top-1 left-2 text-[10px] text-slate-500">{`題 ${
              currentQIndex + 1
            }/${shuffledQuestions.length}`}</span>
            {renderQuestionText()}
          </div>

          {/* 按鈕操作區 */}
          <div className="space-y-2">
            <div className="grid grid-cols-5 gap-1.5">
              {BUTTONS.map((btn) => (
                <button
                  key={btn}
                  onClick={() => handleSelectSymbol(btn)}
                  disabled={
                    selectedAnswers.length >= currentQuestion.answers.length
                  }
                  className="h-12 text-lg font-black rounded-xl bg-slate-800 border border-slate-700 text-white disabled:opacity-35"
                >
                  {btn}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={handleCancel}
                disabled={selectedAnswers.length === 0}
                className="py-2.5 bg-slate-900 text-slate-300 font-bold rounded-lg text-xs"
              >
                {'↩️ 取消'}
              </button>
              <button
                onClick={handleSubmit}
                disabled={
                  selectedAnswers.length !== currentQuestion.answers.length
                }
                className="col-span-2 py-2.5 bg-emerald-600 text-white font-black rounded-lg text-xs tracking-wider"
              >
                {'⚔️ 攻擊！'}
              </button>
            </div>
          </div>
        </div>
      )}

      {gameState === 'summary' && (
        <div className="flex-1 flex flex-col justify-center items-center py-6 text-center space-y-4">
          <span className="text-4xl block">{'🏆'}</span>
          <h2 className="text-xl font-black text-amber-500">{'戰役結算'}</h2>
          <div className="w-full bg-slate-900 p-4 rounded-xl text-xs space-y-2 text-left border border-slate-800">
            <p>
              {'💎 最終得分：'}
              <span className="text-white font-bold">{score}</span>
            </p>
            <p>
              {'✅ 答對題數：'}
              <span className="text-green-400 font-bold">
                {stats.correct}
                {' 題'}
              </span>
            </p>
            <p>
              {'❌ 答錯題數：'}
              <span className="text-red-400 font-bold">
                {stats.wrong}
                {' 題'}
              </span>
            </p>
            <p>
              {'💀 擊敗怪獸：'}
              <span className="text-amber-500 font-bold">
                {stats.defeated}
                {' 隻'}
              </span>
            </p>
          </div>
          <div className="w-full flex flex-col gap-2">
            <button
              onClick={startGame}
              className="w-full bg-amber-600 text-white font-bold py-2.5 rounded-xl text-xs"
            >
              {'🔄 再戰一次'}
            </button>
            <button
              onClick={onClose}
              className="w-full bg-slate-800 text-slate-300 font-medium py-2.5 rounded-xl text-xs"
            >
              {'🏠 關閉返回'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

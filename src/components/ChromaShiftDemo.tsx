import { useMemo, useState } from 'react';
import { Lightbulb, RotateCcw, Undo2, Check, ArrowRight } from 'lucide-react';
import { Lang } from '../data/studioData';
import { playTone, playVictoryChord } from '../utils/sound';

// 0 = Teal, 1 = Violet, 2 = Amber. Goal: turn every tile to 0 (Teal).
const COLOR_META = [
  {
    name: { ru: 'Бирюза', en: 'Teal' },
    bg: 'bg-teal-500/25 border-teal-400/60 text-teal-200',
    symbol: '●',
  },
  {
    name: { ru: 'Фиолет', en: 'Violet' },
    bg: 'bg-violet-500/25 border-violet-400/60 text-violet-200',
    symbol: '◆',
  },
  {
    name: { ru: 'Янтарь', en: 'Amber' },
    bg: 'bg-amber-500/25 border-amber-400/60 text-amber-200',
    symbol: '▲',
  },
];

interface ChromaLevel {
  id: number;
  solutionTaps: [number, number][];
}

const CHROMA_LEVELS: ChromaLevel[] = [
  {
    id: 1,
    solutionTaps: [
      [0, 1],
      [1, 1],
      [2, 2],
    ],
  },
  {
    id: 2,
    solutionTaps: [
      [0, 0],
      [0, 2],
      [1, 1],
      [2, 0],
      [2, 2],
    ],
  },
];

function applyTapToGrid(grid: number[][], r: number, c: number, delta = 1): number[][] {
  const next = grid.map((row) => [...row]);
  const dirs = [
    [0, 0],
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  for (const [dr, dc] of dirs) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3) {
      next[nr][nc] = (next[nr][nc] + delta + 3) % 3;
    }
  }
  return next;
}

function buildInitialState(level: ChromaLevel) {
  let board = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  const remaining = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ];
  for (const [r, c] of level.solutionTaps) {
    // Applying delta=2 twice? No: adding 2 mod 3 means user needs 1 tap (+1) to return to 0!
    board = applyTapToGrid(board, r, c, 2);
    remaining[r][c] = (remaining[r][c] + 1) % 3;
  }
  return { board, remaining };
}

interface ChromaShiftDemoProps {
  lang: Lang;
  optInUrl: string;
}

export function ChromaShiftDemo({ lang, optInUrl }: ChromaShiftDemoProps) {
  const [levelIndex, setLevelIndex] = useState(0);
  const level = CHROMA_LEVELS[levelIndex];

  const initial = useMemo(() => buildInitialState(level), [level]);
  const [board, setBoard] = useState<number[][]>(initial.board);
  const [remaining, setRemaining] = useState<number[][]>(initial.remaining);
  const [history, setHistory] = useState<[number, number][]>([]);
  const [hintCell, setHintCell] = useState<[number, number] | null>(null);

  const isSolved = board.every((row) => row.every((v) => v === 0));

  const resetLevel = (targetIdx = levelIndex) => {
    const nextInit = buildInitialState(CHROMA_LEVELS[targetIdx]);
    setLevelIndex(targetIdx);
    setBoard(nextInit.board);
    setRemaining(nextInit.remaining);
    setHistory([]);
    setHintCell(null);
  };

  const handleTap = (r: number, c: number) => {
    if (isSolved) return;
    const nextBoard = applyTapToGrid(board, r, c, 1);
    const nextRem = remaining.map((row) => [...row]);
    nextRem[r][c] = (nextRem[r][c] + 2) % 3;
    setBoard(nextBoard);
    setRemaining(nextRem);
    setHistory((prev) => [...prev, [r, c]]);
    setHintCell(null);

    if (nextBoard.every((row) => row.every((v) => v === 0))) {
      playVictoryChord(false);
    } else {
      playTone(420 + (nextBoard[r][c] * 70), 0.08, 'triangle', 0.045);
    }
  };

  const handleUndo = () => {
    if (history.length === 0 || isSolved) return;
    const last = history[history.length - 1];
    const nextBoard = applyTapToGrid(board, last[0], last[1], 2);
    const nextRem = remaining.map((row) => [...row]);
    nextRem[last[0]][last[1]] = (nextRem[last[0]][last[1]] + 1) % 3;
    setBoard(nextBoard);
    setRemaining(nextRem);
    setHistory((prev) => prev.slice(0, -1));
    setHintCell(null);
    playTone(300, 0.05, 'sine', 0.03);
  };

  const handleHint = () => {
    if (isSolved) return;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (remaining[r][c] > 0) {
          setHintCell([r, c]);
          playTone(620, 0.08, 'sine', 0.04);
          return;
        }
      }
    }
  };

  return (
    <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-violet-300">
              {lang === 'ru'
                ? 'Живое мини-демо · Нажмите на клетку, чтобы сдвинуть цвета крестом'
                : 'Live mini-demo · Tap a cell to shift it and its orthogonal neighbors'}
            </p>
            <h3 className="text-xl font-bold text-slate-50 mt-1">
              Chroma Shift — {lang === 'ru' ? `Уровень ${level.id}` : `Level ${level.id}`}
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10">
            {CHROMA_LEVELS.map((lvl, idx) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => resetLevel(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === levelIndex
                    ? 'bg-violet-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {lang === 'ru' ? `Поле ${lvl.id}` : `Board ${lvl.id}`}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
          {lang === 'ru'
            ? 'Цикл цветов: Бирюза (●) → Фиолет (◆) → Янтарь (▲). Приведите все 9 клеток к целевому состоянию: Бирюза (●).'
            : 'Color cycle: Teal (●) → Violet (◆) → Amber (▲). Match every tile to the target shade: Teal (●).'}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono-tabular">
          <span>
            {lang === 'ru' ? 'Цель' : 'Target'}: <strong className="text-teal-300">● {COLOR_META[0].name[lang]}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {lang === 'ru' ? 'Ходов' : 'Moves'}: <strong className="text-slate-100">{history.length}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0 || isSolved}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/[0.05] border border-white/10 text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
            {lang === 'ru' ? 'Отменить' : 'Undo'}
          </button>
          <button
            type="button"
            onClick={handleHint}
            disabled={isSolved}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/[0.05] border border-white/10 text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            {lang === 'ru' ? 'Подсказка' : 'Hint'}
          </button>
          <button
            type="button"
            onClick={() => resetLevel(levelIndex)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/[0.05] border border-white/10 text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {lang === 'ru' ? 'Сброс' : 'Reset'}
          </button>
        </div>

        {isSolved && (
          <div className="p-4 rounded-xl bg-violet-500/15 border border-violet-400/35 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Check className="w-5 h-5 text-violet-300 shrink-0" />
              <span className="text-sm font-semibold text-violet-100">
                {lang === 'ru'
                  ? `Поле очищено за ${history.length} ход(а)! В бете доступно 40 уровней.`
                  : `Board cleared in ${history.length} moves! 40 levels are live in closed beta.`}
              </span>
            </div>
            {levelIndex < CHROMA_LEVELS.length - 1 ? (
              <button
                type="button"
                onClick={() => resetLevel(levelIndex + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-violet-400 text-slate-950 hover:bg-violet-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'ru' ? 'Следующее поле' : 'Next board'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <a
                href={optInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-violet-400 text-slate-950 hover:bg-violet-300 transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'ru' ? 'Открыть бета-тест' : 'Join closed beta'}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* 3x3 Color Shift Grid */}
      <div className="w-full max-w-[300px] sm:w-[300px] aspect-square mx-auto p-4 rounded-2xl bg-[#0B0B13] border border-white/10">
        <div className="grid grid-cols-3 grid-rows-3 gap-3 w-full h-full">
          {board.map((row, r) =>
            row.map((val, c) => {
              const meta = COLOR_META[val];
              const isHint = hintCell?.[0] === r && hintCell?.[1] === c;
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleTap(r, c)}
                  aria-label={`Tile ${r + 1},${c + 1}: ${meta.name[lang]}`}
                  className={`rounded-xl border text-2xl font-bold flex flex-col items-center justify-center transition-all duration-150 cursor-pointer active:scale-95 ${meta.bg} ${
                    isHint ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0B0B13]' : ''
                  }`}
                >
                  <span aria-hidden="true">{meta.symbol}</span>
                  <span className="text-[10px] font-medium opacity-80 mt-1">
                    {meta.name[lang]}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

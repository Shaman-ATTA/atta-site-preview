import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Lightbulb, RotateCcw, Undo2, Volume2, VolumeX, ArrowRight, Check } from 'lucide-react';
import { Lang } from '../data/studioData';
import { playTone, playVictoryChord } from '../utils/sound';

type Coord = [number, number];

interface BlockFillLevel {
  id: number;
  size: number;
  blocks: Coord[];
  solution: Coord[];
}

const LEVELS: BlockFillLevel[] = [
  {
    id: 1,
    size: 4,
    blocks: [
      [1, 1],
      [2, 3],
    ],
    solution: [
      [2, 1],
      [2, 2],
      [1, 2],
      [1, 3],
      [0, 3],
      [0, 2],
      [0, 1],
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
      [3, 1],
      [3, 2],
      [3, 3],
    ],
  },
  {
    id: 2,
    size: 5,
    blocks: [
      [1, 1],
      [2, 3],
      [3, 1],
    ],
    solution: [
      [3, 3],
      [4, 3],
      [4, 4],
      [3, 4],
      [2, 4],
      [1, 4],
      [0, 4],
      [0, 3],
      [1, 3],
      [1, 2],
      [0, 2],
      [0, 1],
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 0],
      [4, 1],
      [4, 2],
      [3, 2],
      [2, 2],
      [2, 1],
    ],
  },
  {
    id: 3,
    size: 5,
    blocks: [
      [0, 2],
      [2, 1],
      [2, 3],
      [4, 2],
    ],
    solution: [
      [1, 1],
      [0, 1],
      [0, 0],
      [1, 0],
      [2, 0],
      [3, 0],
      [4, 0],
      [4, 1],
      [3, 1],
      [3, 2],
      [2, 2],
      [1, 2],
      [1, 3],
      [0, 3],
      [0, 4],
      [1, 4],
      [2, 4],
      [3, 4],
      [4, 4],
      [4, 3],
      [3, 3],
    ],
  },
];

const sameCoord = (a: Coord, b: Coord) => a[0] === b[0] && a[1] === b[1];
const isAdjacent = (a: Coord, b: Coord) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;

interface BlockFillDemoProps {
  lang: Lang;
  storeUrl: string;
}

export function BlockFillDemo({ lang, storeUrl }: BlockFillDemoProps) {
  const [levelIndex, setLevelIndex] = useState(0);
  const level = LEVELS[levelIndex];
  const [path, setPath] = useState<Coord[]>([level.solution[0]]);
  const [isDragging, setIsDragging] = useState(false);
  const [muted, setMuted] = useState(false);
  const [solved, setSolved] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);

  const totalWalkable = level.size * level.size - level.blocks.length;

  const blockSet = useMemo(() => {
    const s = new Set<string>();
    level.blocks.forEach(([r, c]) => s.add(`${r},${c}`));
    return s;
  }, [level]);

  const resetLevel = useCallback(
    (targetIdx = levelIndex) => {
      const target = LEVELS[targetIdx];
      setLevelIndex(targetIdx);
      setPath([target.solution[0]]);
      setSolved(false);
      setIsDragging(false);
    },
    [levelIndex]
  );

  useEffect(() => {
    const stopDrag = () => setIsDragging(false);
    window.addEventListener('pointerup', stopDrag);
    return () => window.removeEventListener('pointerup', stopDrag);
  }, []);

  const stepTo = useCallback(
    (coord: Coord) => {
      if (solved) return;
      if (blockSet.has(`${coord[0]},${coord[1]}`)) return;

      setPath((prev) => {
        const head = prev[prev.length - 1];
        if (sameCoord(head, coord)) return prev;

        // Allow smooth backtracking if stepping onto the previous cell or earlier in path
        const existingIdx = prev.findIndex((p) => sameCoord(p, coord));
        if (existingIdx !== -1) {
          if (existingIdx === prev.length - 2 || !isDragging) {
            playTone(300, 0.05, 'sine', 0.03, muted);
            return prev.slice(0, existingIdx + 1);
          }
          return prev;
        }

        if (!isAdjacent(head, coord)) return prev;

        const next = [...prev, coord];
        const toneFreq = 340 + next.length * 18;
        if (next.length === totalWalkable) {
          setSolved(true);
          playVictoryChord(muted);
        } else {
          playTone(toneFreq, 0.07, 'sine', 0.04, muted);
        }
        return next;
      });
    },
    [blockSet, isDragging, muted, solved, totalWalkable]
  );

  const handleUndo = () => {
    if (path.length <= 1 || solved) return;
    playTone(280, 0.05, 'sine', 0.03, muted);
    setPath((prev) => prev.slice(0, -1));
  };

  const handleHint = () => {
    if (solved) return;
    // Find longest prefix matching verified solution, then advance 1 cell
    let matchLen = 0;
    for (let i = 0; i < Math.min(path.length, level.solution.length); i++) {
      if (sameCoord(path[i], level.solution[i])) {
        matchLen = i + 1;
      } else {
        break;
      }
    }
    const nextLen = Math.min(matchLen + 1, level.solution.length);
    const nextPath = level.solution.slice(0, nextLen);
    setPath(nextPath);
    if (nextPath.length === totalWalkable) {
      setSolved(true);
      playVictoryChord(muted);
    } else {
      playTone(540, 0.09, 'triangle', 0.05, muted);
    }
  };

  // Pointer move over touch screens so finger drag works seamlessly
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !boardRef.current) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const cellEl = el?.closest('[data-cell]') as HTMLElement | null;
    if (!cellEl) return;
    const r = Number(cellEl.dataset.r);
    const c = Number(cellEl.dataset.c);
    if (!Number.isNaN(r) && !Number.isNaN(c)) {
      stepTo([r, c]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const head = path[path.length - 1];
    let delta: Coord | null = null;
    if (e.key === 'ArrowUp') delta = [-1, 0];
    if (e.key === 'ArrowDown') delta = [1, 0];
    if (e.key === 'ArrowLeft') delta = [0, -1];
    if (e.key === 'ArrowRight') delta = [0, 1];
    if (delta) {
      e.preventDefault();
      const nr = head[0] + delta[0];
      const nc = head[1] + delta[1];
      if (nr >= 0 && nr < level.size && nc >= 0 && nc < level.size) {
        stepTo([nr, nc]);
      }
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      handleUndo();
    }
  };

  const polylinePoints = useMemo(() => {
    const step = 100 / level.size;
    return path
      .map(([r, c]) => `${(c + 0.5) * step},${(r + 0.5) * step}`)
      .join(' ');
  }, [level.size, path]);

  const head = path[path.length - 1];

  return (
    <div className="grid lg:grid-cols-[1fr_auto] gap-8 items-center">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-teal-400">
              {lang === 'ru' ? 'Живое мини-демо · Проведите линию мышью или пальцем' : 'Live mini-demo · Drag or click adjacent cells'}
            </p>
            <h3 className="text-xl font-bold text-slate-50 mt-1">
              Block Fill — {lang === 'ru' ? `Уровень ${level.id}` : `Level ${level.id}`}
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10">
            {LEVELS.map((lvl, idx) => (
              <button
                key={lvl.id}
                type="button"
                onClick={() => resetLevel(idx)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === levelIndex
                    ? 'bg-teal-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {lvl.size}×{lvl.size}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
          {lang === 'ru'
            ? 'Начните со светящейся точки и заполните все свободные блоки одной непрерывной линией. Клик по пройденной клетке возвращает путь назад.'
            : 'Start from the highlighted origin block and fill every open tile with one continuous line. Click an earlier tile to backtrack.'}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono-tabular">
          <span>
            {lang === 'ru' ? 'Заполнено' : 'Filled'}: <strong className="text-slate-100">{path.length}/{totalWalkable}</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {lang === 'ru' ? 'Препятствия' : 'Walls'}: <strong className="text-slate-100">{level.blocks.length}</strong>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={handleUndo}
            disabled={path.length <= 1 || solved}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold bg-white/[0.05] border border-white/10 text-slate-200 hover:bg-white/10 disabled:opacity-40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
            {lang === 'ru' ? 'Шаг назад' : 'Undo'}
          </button>
          <button
            type="button"
            onClick={handleHint}
            disabled={solved}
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
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {solved && (
          <div className="p-4 rounded-xl bg-teal-500/12 border border-teal-400/35 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Check className="w-5 h-5 text-teal-400 shrink-0" />
              <span className="text-sm font-semibold text-teal-100">
                {lang === 'ru'
                  ? `Уровень ${level.id} пройден! В полной игре ещё 5 000+ уровней.`
                  : `Level ${level.id} cleared! Over 5,000 more levels await on Android.`}
              </span>
            </div>
            {levelIndex < LEVELS.length - 1 ? (
              <button
                type="button"
                onClick={() => resetLevel(levelIndex + 1)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-teal-500 text-slate-950 hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {lang === 'ru' ? 'Следующий' : 'Next level'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <a
                href={storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold bg-teal-500 text-slate-950 hover:bg-teal-400 transition-colors whitespace-nowrap shrink-0"
              >
                {lang === 'ru' ? 'Скачать полную версию' : 'Get full game'}
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Puzzle Grid */}
      <div
        ref={boardRef}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerMove={handlePointerMove}
        aria-label="Block Fill interactive grid"
        className="relative w-full max-w-[340px] sm:w-[340px] aspect-square mx-auto select-none touch-none rounded-2xl p-3 bg-[#090B10] border border-white/10"
      >
        <div
          className="relative w-full h-full grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${level.size}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${level.size}, minmax(0, 1fr))`,
          }}
        >
          {/* Continuous SVG Path Overlay */}
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 w-full h-full z-10"
            preserveAspectRatio="none"
          >
            {path.length > 1 && (
              <polyline
                fill="none"
                stroke="#2DD4BF"
                strokeWidth="5.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={polylinePoints}
                opacity="0.9"
              />
            )}
          </svg>

          {Array.from({ length: level.size }).map((_, r) =>
            Array.from({ length: level.size }).map((__, c) => {
              const isBlocked = blockSet.has(`${r},${c}`);
              const visitIdx = path.findIndex((p) => p[0] === r && p[1] === c);
              const isVisited = visitIdx !== -1;
              const isOrigin = visitIdx === 0;
              const isHead = head[0] === r && head[1] === c;
              const canStep = !isBlocked && !isVisited && isAdjacent(head, [r, c]);

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  data-cell="1"
                  data-r={r}
                  data-c={c}
                  disabled={isBlocked}
                  onPointerDown={() => {
                    if (!isBlocked) {
                      setIsDragging(true);
                      stepTo([r, c]);
                    }
                  }}
                  aria-label={`Row ${r + 1} Column ${c + 1}${isBlocked ? ' Wall' : isVisited ? ' Filled' : ''}`}
                  className={`relative rounded-lg transition-transform duration-150 flex items-center justify-center ${
                    isBlocked
                      ? 'bg-slate-900/40 border border-white/[0.04] cursor-not-allowed'
                      : isVisited
                        ? 'bg-teal-500/20 border border-teal-400/50 cursor-pointer'
                        : canStep
                          ? 'bg-slate-800/80 border border-teal-400/35 hover:bg-slate-700/80 cursor-pointer active:scale-95'
                          : 'bg-slate-800/55 border border-white/10 hover:bg-slate-800 cursor-pointer'
                  }`}
                >
                  {isBlocked && (
                    <span className="w-2.5 h-2.5 rounded-sm bg-slate-700/60" aria-hidden="true" />
                  )}
                  {isOrigin && (
                    <span
                      className="relative z-20 w-3.5 h-3.5 rounded-full bg-teal-300 shadow-[0_0_12px_rgba(45,212,191,0.8)]"
                      aria-hidden="true"
                    />
                  )}
                  {isHead && !isOrigin && (
                    <span
                      className="relative z-20 w-4 h-4 rounded-full bg-white ring-4 ring-teal-400/60"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

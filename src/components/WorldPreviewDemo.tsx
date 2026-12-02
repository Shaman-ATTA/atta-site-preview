import { useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Lang } from '../data/studioData';

interface RustrootProps {
  lang: Lang;
  optInUrl: string;
}

export function RustrootPreview({ lang, optInUrl }: RustrootProps) {
  const [day, setDay] = useState(14);
  const [scrap, setScrap] = useState(28);
  const [food, setFood] = useState(19);
  const [morale, setMorale] = useState(74);
  const [log, setLog] = useState<string>(
    lang === 'ru'
      ? 'День 14: Пыльная буря утихла. Теплицы дают стабильный урожай клубней.'
      : 'Day 14: Dust storm cleared. Greenhouse tubers are holding steady.'
  );

  const runAction = (kind: 'salvage' | 'farm' | 'guard') => {
    const nextDay = day + 1;
    setDay(nextDay);
    if (kind === 'salvage') {
      setScrap((s) => s + 14);
      setFood((f) => Math.max(0, f - 4));
      setMorale((m) => Math.max(30, m - 3));
      setLog(
        lang === 'ru'
          ? `День ${nextDay}: Разведчики вынесли +14 металлолома из старой водонапорной башни.`
          : `Day ${nextDay}: Scavengers hauled +14 scrap from the ruined water tower.`
      );
    } else if (kind === 'farm') {
      setFood((f) => f + 12);
      setMorale((m) => Math.min(100, m + 6));
      setLog(
        lang === 'ru'
          ? `День ${nextDay}: Полив теплиц дал +12 пайков. Колонисты спокойны.`
          : `Day ${nextDay}: Greenhouse harvest added +12 rations. Colonist mood improved.`
      );
    } else {
      setScrap((s) => Math.max(0, s - 6));
      setMorale((m) => Math.min(100, m + 8));
      setLog(
        lang === 'ru'
          ? `День ${nextDay}: Укрепили западные ворота — ночной рейд отбит без потерь.`
          : `Day ${nextDay}: Reinforced the west gate — night raiders turned back cleanly.`
      );
    }
  };

  const resetColony = () => {
    setDay(14);
    setScrap(28);
    setFood(19);
    setMorale(74);
    setLog(
      lang === 'ru'
        ? 'День 14: Пыльная буря утихла. Теплицы дают стабильный урожай клубней.'
        : 'Day 14: Dust storm cleared. Greenhouse tubers are holding steady.'
    );
  };

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-center">
      <div className="space-y-5">
        <div>
          <p className="text-xs font-medium text-amber-400">
            {lang === 'ru'
              ? 'Интерактивная хроника · Примите решение за смену колонии'
              : 'Interactive chronicle · Dispatch a survivor shift'}
          </p>
          <h3 className="text-xl font-bold text-slate-50 mt-1">
            Rustroot — {lang === 'ru' ? `День ${day}` : `Day ${day}`}
          </h3>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
          {lang === 'ru'
            ? 'Короткие решения управляют судьбой поселения: баланс ресурсов, настроения колонистов и защита от ночных налётов.'
            : 'Quick touch decisions steer your settlement: balance scrap, greenhouse rations, and night raid defense.'}
        </p>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => runAction('salvage')}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-500 text-slate-950 hover:bg-amber-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'ru' ? 'Разобрать руины (+лом)' : 'Salvage ruins (+scrap)'}
          </button>
          <button
            type="button"
            onClick={() => runAction('farm')}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/[0.06] border border-white/15 text-slate-100 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'ru' ? 'Собрать клубни (+еда)' : 'Tend greenhouse (+food)'}
          </button>
          <button
            type="button"
            onClick={() => runAction('guard')}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-white/[0.06] border border-white/15 text-slate-100 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'ru' ? 'Укрепить ворота (+защита)' : 'Hold perimeter (+morale)'}
          </button>
          <button
            type="button"
            onClick={resetColony}
            aria-label="Reset colony day"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        <a
          href={optInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors"
        >
          {lang === 'ru' ? 'Попробовать полную версию в бете Google Play' : 'Play full survival sim in closed beta'}
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Compact Colony Status Card */}
      <div className="p-5 rounded-2xl bg-[#100C09] border border-amber-500/25 space-y-4">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="text-[11px] text-slate-400">{lang === 'ru' ? 'Лом' : 'Scrap'}</div>
            <div className="text-lg font-bold font-mono-tabular text-amber-300 mt-0.5">{scrap}</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="text-[11px] text-slate-400">{lang === 'ru' ? 'Еда' : 'Rations'}</div>
            <div className="text-lg font-bold font-mono-tabular text-emerald-300 mt-0.5">{food}</div>
          </div>
          <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10">
            <div className="text-[11px] text-slate-400">{lang === 'ru' ? 'Дух' : 'Morale'}</div>
            <div className="text-lg font-bold font-mono-tabular text-slate-100 mt-0.5">{morale}%</div>
          </div>
        </div>
        <div className="pt-3 border-t border-white/10 text-xs text-slate-300 leading-relaxed min-h-[44px]">
          {log}
        </div>
      </div>
    </div>
  );
}

interface CrownlessProps {
  lang: Lang;
  optInUrl: string;
}

type Stance = 'shield' | 'flank' | 'volley';

export function CrownlessPreview({ lang, optInUrl }: CrownlessProps) {
  const [stance, setStance] = useState<Stance>('shield');

  const stances: Record<
    Stance,
    {
      label: { ru: string; en: string };
      summary: { ru: string; en: string };
      casualties: string;
      advantage: { ru: string; en: string };
    }
  > = {
    shield: {
      label: { ru: 'Стена щитов', en: 'Shield Wall' },
      summary: {
        ru: 'Пехота смыкает щиты в центре, сдерживая кавалерию узурпатора пока лучники бьют сверху.',
        en: 'Infantry locks shields across the road, halting heavy cavalry while archers fire overhead.',
      },
      casualties: '4%',
      advantage: { ru: 'Высокая стойкость линии', en: 'High line hold' },
    },
    flank: {
      label: { ru: 'Удар с фланга', en: 'Cavalry Flank' },
      summary: {
        ru: 'Лёгкая конница обходит лесную опушку и опрокидывает вражеский обоз и лучников.',
        en: 'Light riders sweep through the treeline to shatter enemy archers from behind.',
      },
      casualties: '11%',
      advantage: { ru: 'Быстрый разгром тыла', en: 'Rapid rear rout' },
    },
    volley: {
      label: { ru: 'Залп лучников', en: 'Archer Volley' },
      summary: {
        ru: 'Два отряда лучников берут склон и прореживают ряды бандитов до рукопашной.',
        en: 'Two archer companies hold the ridge and thin bandit ranks before swords clash.',
      },
      casualties: '2%',
      advantage: { ru: 'Минимум потерь', en: 'Minimal losses' },
    },
  };

  const active = stances[stance];

  return (
    <div className="grid lg:grid-cols-[1fr_360px] gap-8 items-center">
      <div className="space-y-5">
        <div>
          <p className="text-xs font-medium text-yellow-400">
            {lang === 'ru'
              ? 'Тактический предпросмотр · Выберите строй перед боем у замка Вейр'
              : 'Tactical preview · Choose your warband formation outside Castle Veir'}
          </p>
          <h3 className="text-xl font-bold text-slate-50 mt-1">
            Crownless — {active.label[lang]}
          </h3>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
          {active.summary[lang]}
        </p>

        <div className="flex flex-wrap gap-2">
          {(['shield', 'flank', 'volley'] as Stance[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setStance(key)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stance === key
                  ? 'bg-yellow-500 text-slate-950'
                  : 'bg-white/[0.06] border border-white/15 text-slate-100 hover:bg-white/10'
              }`}
            >
              {stances[key].label[lang]}
            </button>
          ))}
        </div>

        <a
          href={optInUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-semibold text-yellow-300 hover:text-yellow-200 transition-colors"
        >
          {lang === 'ru' ? 'Присоединиться к бета-тесту Crownless (сборка 0.21.2)' : 'Join Crownless closed beta (build 0.21.2)'}
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Tactical SVG Formation Diagram */}
      <div className="p-5 rounded-2xl bg-[#090D14] border border-yellow-500/25 space-y-4">
        <svg viewBox="0 0 320 140" className="w-full h-36 rounded-xl bg-slate-900/80 border border-white/5">
          {/* Enemy force */}
          <rect x="230" y="34" width="60" height="22" rx="4" fill="#EF4444" fillOpacity="0.22" stroke="#F87171" />
          <rect x="230" y="78" width="60" height="22" rx="4" fill="#EF4444" fillOpacity="0.22" stroke="#F87171" />
          {/* Friendly units adapting to stance */}
          {stance === 'shield' && (
            <>
              <rect x="115" y="28" width="22" height="84" rx="4" fill="#EAB308" fillOpacity="0.35" stroke="#FACC15" />
              <rect x="55" y="48" width="42" height="44" rx="4" fill="#38BDF8" fillOpacity="0.22" stroke="#7DD3FC" />
              <line x1="145" y1="70" x2="220" y2="50" stroke="#FACC15" strokeWidth="2" strokeDasharray="4 4" />
            </>
          )}
          {stance === 'flank' && (
            <>
              <rect x="110" y="72" width="52" height="26" rx="4" fill="#EAB308" fillOpacity="0.3" stroke="#FACC15" />
              <path d="M 60 32 Q 150 6 250 28" fill="none" stroke="#FACC15" strokeWidth="2.5" strokeDasharray="5 4" />
              <circle cx="248" cy="28" r="6" fill="#FACC15" />
            </>
          )}
          {stance === 'volley' && (
            <>
              <rect x="44" y="28" width="48" height="26" rx="4" fill="#38BDF8" fillOpacity="0.32" stroke="#7DD3FC" />
              <rect x="44" y="84" width="48" height="26" rx="4" fill="#38BDF8" fillOpacity="0.32" stroke="#7DD3FC" />
              <path d="M 96 40 Q 170 15 230 44" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="3 3" />
              <path d="M 96 96 Q 170 68 230 88" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeDasharray="3 3" />
            </>
          )}
        </svg>
        <div className="flex items-center justify-between text-xs text-slate-300 pt-1">
          <span>{active.advantage[lang]}</span>
          <span className="font-mono-tabular text-yellow-300">
            {lang === 'ru' ? 'Потери' : 'Losses'}: {active.casualties}
          </span>
        </div>
      </div>
    </div>
  );
}

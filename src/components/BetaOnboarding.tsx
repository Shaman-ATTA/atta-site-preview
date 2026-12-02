import { useState } from 'react';
import { ExternalLink, Users, Smartphone, Clock } from 'lucide-react';
import { COPY, GAMES, GameId, Lang, STUDIO_LINKS } from '../data/studioData';
import { QrBadge } from './QrBadge';

interface BetaOnboardingProps {
  lang: Lang;
}

export function BetaOnboarding({ lang }: BetaOnboardingProps) {
  const betaGames = GAMES.filter((g) => g.status === 'beta');
  const [selectedBetaId, setSelectedBetaId] = useState<GameId>('crownless');
  const selectedGame = betaGames.find((g) => g.id === selectedBetaId) ?? betaGames[0];
  const t = COPY[lang];

  return (
    <section id="beta" className="py-16 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-50 tracking-tight">
              {t.betaTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{t.betaSub}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10 self-start">
            {betaGames.map((game) => (
              <button
                key={game.id}
                type="button"
                onClick={() => setSelectedBetaId(game.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedBetaId === game.id
                    ? 'bg-slate-100 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {game.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="p-6 rounded-2xl bg-white/[0.025] border border-white/10 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-200">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-50">{t.betaStep1Title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{t.betaStep1Body}</p>
            </div>
            <a
              href={STUDIO_LINKS.googleGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-white/[0.06] border border-white/15 text-slate-100 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              {t.betaStep1Btn}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Step 2 */}
          <div
            className="p-6 rounded-2xl bg-white/[0.025] border flex flex-col justify-between gap-5"
            style={{ borderColor: selectedGame.theme.border }}
          >
            <div className="space-y-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  backgroundColor: selectedGame.theme.accentSoft,
                  color: selectedGame.theme.accent,
                }}
              >
                <Smartphone className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-50">{t.betaStep2Title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{t.betaStep2Body}</p>
            </div>
            <a
              href={selectedGame.optInUrl ?? selectedGame.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: selectedGame.theme.accent,
                color: selectedGame.theme.accentText,
              }}
            >
              {t.betaStep2Btn}: {selectedGame.title}
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Step 3 */}
          <div className="p-6 rounded-2xl bg-white/[0.025] border border-white/10 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-slate-200">
                <Clock className="w-4 h-4" />
              </div>
              <h3 className="text-base font-bold text-slate-50">{t.betaStep3Title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed">{t.betaStep3Body}</p>
            </div>
            <QrBadge
              url={selectedGame.optInUrl ?? selectedGame.storeUrl}
              caption={`${selectedGame.title} · ${t.qrLabelBeta}`}
              accent={selectedGame.theme.accent}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

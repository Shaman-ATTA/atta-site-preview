import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Mail, Menu, X } from 'lucide-react';
import {
  COPY,
  GAMES,
  GameId,
  Lang,
  NEWS_ITEMS,
  STUDIO_LINKS,
} from './data/studioData';
import { BlockFillDemo } from './components/BlockFillDemo';
import { ChromaShiftDemo } from './components/ChromaShiftDemo';
import { CrownlessPreview, RustrootPreview } from './components/WorldPreviewDemo';
import { QrBadge } from './components/QrBadge';
import { BetaOnboarding } from './components/BetaOnboarding';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [activeGameId, setActiveGameId] = useState<GameId>('block-fill');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const activeGame = GAMES.find((g) => g.id === activeGameId) ?? GAMES[0];
  const t = COPY[lang];
  const gameCopy = activeGame[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.style.setProperty('--accent-color', activeGame.theme.accent);
  }, [lang, activeGame]);

  const selectAndScrollToDemo = (id: GameId) => {
    setActiveGameId(id);
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: activeGame.theme.bg }}
    >
      {/* Top Bar Contract: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090B10]/90 backdrop-blur-md">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-base font-bold tracking-wider text-slate-50 whitespace-nowrap shrink-0"
          >
            ATTA CORP
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#games"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navGames}
            </a>
            <a
              href="#demo"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navDemo}
            </a>
            <a
              href="#beta"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navBeta}
            </a>
            <a
              href="#studio"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navStudio}
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA (plus mobile menu toggle on small viewports) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={GAMES[0].storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              style={{
                backgroundColor: activeGame.theme.accent,
                color: activeGame.theme.accentText,
              }}
            >
              {t.navCta}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/10 text-slate-200 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#090B10] px-5 py-4 flex flex-col gap-3 text-sm font-medium text-slate-200">
            <a href="#games" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.navGames}
            </a>
            <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.navDemo}
            </a>
            <a href="#beta" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.navBeta}
            </a>
            <a href="#studio" onClick={() => setMobileMenuOpen(false)} className="py-1.5">
              {t.navStudio}
            </a>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Spotlight */}
        <section className="pt-8 pb-16 sm:pt-12 sm:pb-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
            {/* Hero Utility Bar: Unboxed studio line + RU/EN toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-medium text-slate-400">
                {t.heroKicker} · {activeGame.title} · {gameCopy.statusLabel}
              </p>

              <div
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10"
                role="group"
                aria-label="Language"
              >
                <button
                  type="button"
                  onClick={() => setLang('ru')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === 'ru' ? 'bg-slate-100 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  RU
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    lang === 'en' ? 'bg-slate-100 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            {/* 2-Column Editorial Hero Split */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Left Info Column */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="text-xs font-medium text-slate-400">
                    <span>{gameCopy.genre}</span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{gameCopy.platform}</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-slate-50 leading-[1.12] tracking-tight">
                    {activeGame.title}: {gameCopy.tagline}
                  </h1>

                  <p className="text-base text-slate-300 leading-relaxed">
                    {gameCopy.summary}
                  </p>

                  <ul className="space-y-2 pt-1 text-sm text-slate-200">
                    {gameCopy.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: activeGame.theme.accent }}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={activeGame.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                      style={{
                        backgroundColor: activeGame.theme.accent,
                        color: activeGame.theme.accentText,
                      }}
                    >
                      {gameCopy.cta}
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <a
                      href="#demo"
                      className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold bg-white/[0.04] border border-white/15 text-slate-100 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                    >
                      {t.heroDemoCta}
                      <ArrowDown className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <QrBadge
                  url={activeGame.storeUrl}
                  caption={
                    activeGame.status === 'live' ? t.qrLabelPlay : `${activeGame.title} · ${t.qrLabelBeta}`
                  }
                  accent={activeGame.theme.accent}
                />
              </div>

              {/* Right Artwork + Theme Switcher */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                <div
                  className="relative flex-1 min-h-[280px] sm:min-h-[380px] rounded-2xl overflow-hidden border bg-slate-900"
                  style={{ borderColor: activeGame.theme.border }}
                >
                  {!brokenImages[activeGame.id] ? (
                    <img
                      src={activeGame.image}
                      alt={`${activeGame.title} key art`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [activeGame.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div
                      className="w-full h-full flex items-center justify-center p-8 text-center"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${activeGame.theme.accentSoft}, ${activeGame.theme.bg})`,
                      }}
                    >
                      <span className="font-display text-2xl font-bold text-slate-100">
                        {activeGame.title}
                      </span>
                    </div>
                  )}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-slate-300">
                        {gameCopy.statusLabel}
                      </p>
                      <p className="font-display text-lg font-bold text-white mt-0.5">
                        {activeGame.title}
                      </p>
                    </div>
                    {activeGame.devlogUrl && (
                      <a
                        href={activeGame.devlogUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-black/60 border border-white/20 text-white hover:bg-black/80 transition-colors whitespace-nowrap shrink-0"
                      >
                        {t.readDevlog}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* 4-Game Theme Switcher Tabs */}
                <div
                  className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-xl bg-white/[0.03] border border-white/10"
                  role="tablist"
                  aria-label="Select game world"
                >
                  {GAMES.map((game) => {
                    const isSelected = game.id === activeGameId;
                    return (
                      <button
                        key={game.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveGameId(game.id)}
                        className={`px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-white/10 text-white'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03]'
                        }`}
                        style={
                          isSelected
                            ? { boxShadow: `inset 0 0 0 1px ${game.theme.accent}66` }
                            : undefined
                        }
                      >
                        <div className="text-xs font-bold truncate">{game.title}</div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {game[lang].genre}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Browser Demo Section */}
        <section id="demo" className="py-16 border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-50 tracking-tight">
                  {t.demoSectionTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {t.demoSectionSub}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10 self-start">
                {GAMES.map((game) => (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => setActiveGameId(game.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeGameId === game.id
                        ? 'text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                    style={
                      activeGameId === game.id
                        ? { backgroundColor: game.theme.accent }
                        : undefined
                    }
                  >
                    {game.title}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="p-6 sm:p-8 rounded-2xl border transition-colors duration-300"
              style={{
                backgroundColor: activeGame.theme.surface,
                borderColor: activeGame.theme.border,
              }}
            >
              {activeGameId === 'block-fill' && (
                <BlockFillDemo lang={lang} storeUrl={activeGame.storeUrl} />
              )}
              {activeGameId === 'chroma-shift' && (
                <ChromaShiftDemo lang={lang} optInUrl={activeGame.storeUrl} />
              )}
              {activeGameId === 'rustroot' && (
                <RustrootPreview lang={lang} optInUrl={activeGame.storeUrl} />
              )}
              {activeGameId === 'crownless' && (
                <CrownlessPreview lang={lang} optInUrl={activeGame.storeUrl} />
              )}
            </div>
          </div>
        </section>

        {/* Full Catalog Grid */}
        <section id="games" className="py-16 border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-8">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-50 tracking-tight">
                {t.catalogTitle}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {t.catalogSub}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {GAMES.map((game) => {
                const copy = game[lang];
                const isSelected = game.id === activeGameId;
                return (
                  <article
                    key={game.id}
                    className="rounded-2xl overflow-hidden border bg-white/[0.02] flex flex-col justify-between transition-colors"
                    style={{
                      borderColor: isSelected ? game.theme.border : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    <div>
                      <div className="relative aspect-[16/9] bg-slate-900 overflow-hidden">
                        {!brokenImages[game.id] ? (
                          <img
                            src={game.image}
                            alt={game.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [game.id]: true }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center"
                            style={{ backgroundColor: game.theme.surface }}
                          >
                            <span className="font-display text-xl font-bold text-slate-200">
                              {game.title}
                            </span>
                          </div>
                        )}
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="text-xs font-medium text-slate-400">
                          <span>{copy.statusLabel}</span>
                          <span className="mx-2" aria-hidden="true">·</span>
                          <span>{copy.genre}</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-50">{game.title}</h3>
                        <p className="text-sm text-slate-300 leading-relaxed">{copy.summary}</p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => selectAndScrollToDemo(game.id)}
                        className="px-4 py-2 rounded-lg text-xs font-bold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                        style={{
                          backgroundColor: game.theme.accent,
                          color: game.theme.accentText,
                        }}
                      >
                        {lang === 'ru' ? 'Открыть демо и тему' : 'Open demo & theme'}
                      </button>

                      <a
                        href={game.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white/[0.04] border border-white/15 text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                      >
                        {copy.cta}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3-Step Beta Tester Onboarding */}
        <BetaOnboarding lang={lang} />

        {/* Studio Principles & News */}
        <section id="studio" className="py-16 border-t border-white/10">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
            {/* Left: Studio Philosophy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-50 tracking-tight">
                  {t.studioTitle}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {t.studioBody}
                </p>
              </div>

              <div className="divide-y divide-white/10 border-y border-white/10">
                {t.studioValues.map((val) => (
                  <div key={val.title} className="py-4 space-y-1">
                    <h3 className="text-sm font-bold text-slate-100">{val.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{val.text}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={STUDIO_LINKS.itch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-white/[0.04] border border-white/15 text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  itch.io
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={STUDIO_LINKS.email}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-semibold bg-white/[0.04] border border-white/15 text-slate-200 hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {STUDIO_LINKS.emailText}
                </a>
              </div>
            </div>

            {/* Right: Latest News */}
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl font-bold text-slate-50 tracking-tight">{t.newsTitle}</h2>
              <div className="space-y-4">
                {NEWS_ITEMS.map((item) => (
                  <article
                    key={item.id}
                    className="p-5 rounded-2xl bg-white/[0.025] border border-white/10 space-y-2"
                  >
                    <div className="text-xs text-slate-400 font-mono-tabular">
                      <span>{item.date[lang]}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span className="font-sans text-slate-300">{item.game}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-100 leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.body[lang]}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-slate-400">
          <div className="space-y-1">
            <div className="font-display text-sm font-bold text-slate-200">ATTA CORP</div>
            <p>{t.footerCopy}</p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={STUDIO_LINKS.site}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              shaman-atta.github.io
            </a>
            <a
              href={STUDIO_LINKS.googleGroup}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Google Group
            </a>
            <button
              type="button"
              onClick={() => setLang((l) => (l === 'ru' ? 'en' : 'ru'))}
              className="text-slate-200 hover:text-white underline underline-offset-4 cursor-pointer"
            >
              {lang === 'ru' ? 'English' : 'Русский'}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

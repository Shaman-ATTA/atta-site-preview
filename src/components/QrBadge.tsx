import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrBadgeProps {
  url: string;
  caption: string;
  accent: string;
}

export function QrBadge({ url, caption, accent }: QrBadgeProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: 'svg',
      margin: 1,
      width: 108,
      color: {
        dark: '#090B10',
        light: '#F8FAFC',
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });
    return () => {
      active = false;
    };
  }, [url]);

  return (
    <div className="hidden md:flex items-center gap-4 p-3 rounded-xl bg-white/[0.03] border border-white/10">
      <div
        className="w-[88px] h-[88px] rounded-lg overflow-hidden bg-slate-50 p-1.5 shrink-0 flex items-center justify-center"
        style={{ boxShadow: `0 0 0 1px ${accent}40` }}
        aria-hidden="true"
      >
        {svgMarkup ? (
          <div
            className="w-full h-full [&>svg]:w-full [&>svg]:h-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="w-full h-full bg-slate-200 rounded" />
        )}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-semibold text-slate-200 leading-snug">{caption}</p>
        <p className="text-[11px] font-mono-tabular text-slate-400 mt-1 truncate max-w-[200px]">
          {url.replace(/^https?:\/\//, '')}
        </p>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { SKALE_MARKETING } from '../config/profile';
import { trackBioLinkClick } from '../utils/analytics';
import { InstagramIcon } from './Icons';

/**
 * Processa a logomarca oficial da Skale para fundo branco:
 * - Mantém o ícone vermelho característico (#EA0B0B)
 * - Converte o texto branco da PNG transparente para grafite (#1F1F1F) para leitura perfeita sobre fundo branco
 * - Recorta as margens transparentes excedentes para centralização óptica impecável
 */
function useProcessedSkaleLogo(src: string): string {
  const [processedSrc, setProcessedSrc] = useState<string>(src);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        let minX = w;
        let maxX = 0;
        let minY = h;
        let maxY = 0;

        for (let y = 0; y < h; y++) {
          for (let x = 0; x < w; x++) {
            const idx = (y * w + x) * 4;
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];
            const a = data[idx + 3];

            if (a > 8) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;

              // Mapeia pixels brancos/cinza claros para grafite escuro mantendo o vermelho intacto
              // Para pixel vermelho puro (255, 0, 0) -> (234, 11, 11)
              // Para pixel branco puro (255, 255, 255) -> (31, 31, 31)
              const whiteness = Math.min(g, b) / 255;
              const redness = Math.max(0, r - Math.max(g, b)) / 255;

              if (whiteness > 0.05 || redness < 0.95) {
                const newR = Math.round(234 * redness + 31 * whiteness);
                const newG = Math.round(11 * redness + 31 * whiteness);
                const newB = Math.round(11 * redness + 31 * whiteness);
                data[idx] = Math.min(255, Math.max(0, newR));
                data[idx + 1] = Math.min(255, Math.max(0, newG));
                data[idx + 2] = Math.min(255, Math.max(0, newB));
              }
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        if (maxX > minX && maxY > minY) {
          const pad = 12;
          const sx = Math.max(0, minX - pad);
          const sy = Math.max(0, minY - pad);
          const sw = Math.min(w - sx, maxX - minX + pad * 2);
          const sh = Math.min(h - sy, maxY - minY + pad * 2);

          const cropped = document.createElement('canvas');
          cropped.width = sw;
          cropped.height = sh;
          const croppedCtx = cropped.getContext('2d');
          if (croppedCtx) {
            croppedCtx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
            if (active) {
              setProcessedSrc(cropped.toDataURL('image/png'));
            }
          }
        }
      } catch {
        // Mantém fallback original em caso de restrição do ambiente
      }
    };
    img.src = src;
    return () => {
      active = false;
    };
  }, [src]);

  return processedSrc;
}

export function SkaleCreditCard() {
  const logoSrc = useProcessedSkaleLogo(SKALE_MARKETING.logoPath);

  return (
    <div className="w-full rounded-[18px] border border-[#B19B83]/20 bg-white px-4 py-4 shadow-[0_10px_28px_-14px_rgba(89,74,61,0.14)]">
      <div className="flex flex-col items-center text-center">
        <a
          href={SKALE_MARKETING.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackBioLinkClick(
              'click_skale_logo',
              'Skale Marketing',
              SKALE_MARKETING.instagramUrl
            )
          }
          aria-label="Skale Marketing no Instagram"
          className="inline-flex min-h-[44px] items-center justify-center px-2 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A572]"
        >
          <img
            src={logoSrc}
            alt="Skale Marketing"
            referrerPolicy="no-referrer"
            className="h-7 w-auto max-w-[155px] object-contain"
          />
        </a>

        <p className="mt-2 max-w-[250px] text-balance text-[11.5px] leading-relaxed text-[#594A3D]/85">
          {SKALE_MARKETING.message}
        </p>

        <a
          href={SKALE_MARKETING.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackBioLinkClick(
              'click_skale_instagram',
              SKALE_MARKETING.instagramHandle,
              SKALE_MARKETING.instagramUrl
            )
          }
          className="mt-1.5 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1 text-[12px] font-medium text-[#202020] transition-colors duration-200 hover:bg-[#F8F5F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A572]"
        >
          <InstagramIcon className="h-3.5 w-3.5 text-[#EA0B0B]" />
          <span>{SKALE_MARKETING.instagramHandle}</span>
        </a>
      </div>
    </div>
  );
}

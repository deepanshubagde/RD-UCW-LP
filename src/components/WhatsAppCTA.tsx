import { createPortal } from 'react-dom';
import { CAMPAIGN, WHATSAPP_GROUP_URL } from '../config/campaign';

export function WhatsAppLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16C3 18.42 3.66 20.69 4.82 22.63L3.1 28.9L9.52 27.22C11.41 28.29 13.63 28.9 16 28.9C23.18 28.9 29 23.08 29 15.9C29 8.82 23.18 3 16 3ZM16 26.55C13.94 26.55 12.01 25.99 10.35 25.01L9.95 24.77L6.14 25.77L7.16 22.05L6.89 21.63C5.8 19.91 5.23 17.99 5.23 16C5.23 10.06 10.06 5.23 16 5.23C21.94 5.23 26.77 10.06 26.77 16C26.77 21.84 21.94 26.55 16 26.55ZM21.92 18.58C21.6 18.42 20.01 17.64 19.72 17.53C19.42 17.42 19.2 17.37 18.99 17.69C18.77 18.01 18.15 18.74 17.96 18.96C17.77 19.17 17.58 19.2 17.26 19.04C16.94 18.88 15.9 18.54 14.67 17.44C13.71 16.59 13.07 15.53 12.88 15.21C12.69 14.89 12.86 14.71 13.02 14.55C13.16 14.41 13.34 14.18 13.5 13.99C13.66 13.8 13.71 13.67 13.82 13.45C13.93 13.23 13.88 13.05 13.8 12.89C13.72 12.73 13.07 11.14 12.8 10.49C12.54 9.86 12.27 9.95 12.07 9.94L11.45 9.93C11.24 9.93 10.89 10.01 10.59 10.33C10.29 10.65 9.46 11.43 9.46 13.02C9.46 14.61 10.62 16.14 10.78 16.36C10.94 16.58 13.06 19.84 16.31 21.24C17.08 21.57 17.68 21.77 18.15 21.92C18.93 22.17 19.63 22.13 20.19 22.05C20.81 21.96 22.1 21.27 22.37 20.52C22.64 19.77 22.64 19.12 22.56 18.99C22.48 18.86 22.24 18.74 21.92 18.58Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface WhatsAppCTAProps {
  showNote?: boolean;
  className?: string;
}

export function WhatsAppCTA({ showNote = true, className = '' }: WhatsAppCTAProps) {
  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <a
        href={WHATSAPP_GROUP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="wa-cta-animated inline-flex items-center justify-center gap-3 rounded-[10px] border border-[#6DF29E]/55 text-white font-display font-bold text-sm sm:text-base tracking-[0.04em] px-7 sm:px-10 py-4 min-h-[54px] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFBD59] whitespace-nowrap"
      >
        <WhatsAppLogo className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
        <span>{CAMPAIGN.ctaLabel}</span>
      </a>
      {showNote && (
        <p className="text-xs sm:text-[13px] text-[#EDEDED]/80 tracking-wide">
          {CAMPAIGN.ctaNote}
        </p>
      )}
    </div>
  );
}

/**
 * Always-visible viewport-pinned sticky bottom conversion bar.
 * Rendered straight into document.body via createPortal so it stays rock-solid
 * fixed at the bottom from scroll 0 across all browsers, phones, and iframes.
 */
export function StickyWhatsAppBar() {
  const bar = (
    <aside
      className="sticky-whatsapp-bar"
      role="region"
      aria-label="Join the WhatsApp group"
    >
      {/* Subtle green ambient halo behind the CTA button matching reference */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[62%] sm:w-[46%] bg-[radial-gradient(ellipse_at_75%_50%,rgba(37,211,102,0.28),transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-3 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-6">
        <div className="min-w-0 leading-tight">
          {/* Mobile: 3 crisp stacked lines matching exact required wording */}
          <div className="sm:hidden flex flex-col gap-0.5">
            <p className="font-display font-extrabold text-[11px] min-[390px]:text-[12px] text-[#EFBD59] tracking-[0.015em] leading-none whitespace-nowrap">
              {CAMPAIGN.date}
            </p>
            <p className="font-display font-semibold text-[10px] min-[390px]:text-[11px] text-[#FDF6EA] tabular-nums leading-tight">
              8:00 PM – 11:00 PM
            </p>
            <p className="text-[9px] min-[390px]:text-[9.5px] text-[#E5E5E5]/85 font-semibold tracking-[0.07em] uppercase leading-none">
              3-HOUR SESSION
            </p>
          </div>

          {/* Desktop: untouched */}
          <div className="hidden sm:block">
            <p className="font-display font-extrabold text-[15px] text-[#EFBD59] tracking-[0.02em] truncate tabular-nums">
              {CAMPAIGN.date} · {CAMPAIGN.time}
            </p>
            <p className="mt-0.5 text-xs text-[#F2F2F2]/90 truncate font-semibold tracking-[0.06em] uppercase">
              {CAMPAIGN.duration}
            </p>
          </div>
        </div>

        <a
          href={WHATSAPP_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="wa-cta-sticky inline-flex items-center justify-center gap-1.5 sm:gap-2.5 rounded-xl border border-[#72F5A2]/60 text-white font-display font-bold text-[9.5px] min-[360px]:text-[10.5px] min-[390px]:text-[11.5px] sm:text-sm tracking-[0.015em] sm:tracking-[0.02em] px-2.5 min-[360px]:px-3 min-[390px]:px-4 sm:px-7 py-2.5 sm:py-3 min-h-[46px] whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFBD59]"
        >
          <WhatsAppLogo className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          <span className="sm:hidden">JOIN WHATSAPP GROUP</span>
          <span className="hidden sm:inline">Join WhatsApp Group</span>
        </a>
      </div>
    </aside>
  );

  if (typeof document === 'undefined') {
    return bar;
  }

  return createPortal(bar, document.body);
}

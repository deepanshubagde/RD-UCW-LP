import { ASSETS, TRUST_STATS } from '../config/campaign';
import { SafeImage } from './SafeImage';

export function TrustedBrandsBox() {
  return (
    <section
      aria-label="Trusted Learner's from"
      className="bg-[#000A00] py-10 sm:py-12 border-y border-white/10"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
        <h2 className="font-display font-semibold text-lg sm:text-[20px] text-[#EDEDED]">
          &ldquo;Trusted Learner&rsquo;s from&rdquo;
        </h2>

        {/* Rounded corporate brand grid matching the reference video */}
        <div className="mt-5 rounded-2xl bg-[#181715] border border-white/12 p-4 sm:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.55)]">
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5">
            {/* Google */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-white flex items-center justify-center">
              <span className="font-display font-extrabold text-sm sm:text-base tracking-tight">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
              </span>
            </div>

            {/* Amazon */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-white flex items-center justify-center">
              <span className="font-display font-extrabold text-sm sm:text-base text-[#111111] tracking-tight relative leading-none">
                amazon
                <span className="block h-[2px] w-full bg-[#FF9900] rounded-full mt-0.5" aria-hidden="true" />
              </span>
            </div>

            {/* Deloitte */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-[#111111] border border-white/15 flex items-center justify-center">
              <span className="font-display font-bold text-sm sm:text-base text-white tracking-tight">
                Deloitte<span className="text-[#86BC25]">.</span>
              </span>
            </div>

            {/* Accenture */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-[#111111] border border-white/15 flex items-center justify-center">
              <span className="font-display font-bold text-sm sm:text-base text-white tracking-tight">
                accenture<span className="text-[#A100FF] font-extrabold ml-0.5">&gt;</span>
              </span>
            </div>

            {/* PwC */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-[#111111] border border-white/15 flex items-center justify-center">
              <span className="font-serif font-bold text-sm sm:text-base text-white tracking-wide">
                pwc
              </span>
            </div>

            {/* TCS */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-white flex items-center justify-center">
              <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-[#0B5CA8]">
                tcs
              </span>
            </div>

            {/* SBI */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-white flex items-center justify-center gap-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-[#22409A] inline-flex items-center justify-center" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
              </span>
              <span className="font-display font-extrabold text-sm sm:text-base text-[#22409A] tracking-wide">
                SBI
              </span>
            </div>

            {/* Samsung */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-white flex items-center justify-center">
              <span className="font-display font-extrabold text-xs sm:text-sm text-[#1428A0] tracking-[0.06em] uppercase">
                SAMSUNG
              </span>
            </div>

            {/* HDFC Bank */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-[#004C8F] flex items-center justify-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#ED232A] border border-white inline-block" aria-hidden="true" />
              <span className="font-display font-bold text-[11px] sm:text-xs text-white tracking-[0.04em] uppercase">
                HDFC BANK
              </span>
            </div>

            {/* EY */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-[#1A1A1A] border border-white/15 flex items-center justify-center">
              <span className="font-display font-extrabold text-sm sm:text-base text-white leading-none">
                <span className="block w-5 h-1 bg-[#FFE600] mb-0.5" aria-hidden="true" />
                EY
              </span>
            </div>

            {/* Microsoft */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-white flex items-center justify-center gap-1.5">
              <span className="grid grid-cols-2 gap-[1.5px] w-3.5 h-3.5 shrink-0" aria-hidden="true">
                <span className="bg-[#F25022]" />
                <span className="bg-[#7FBA00]" />
                <span className="bg-[#00A4EF]" />
                <span className="bg-[#FFB900]" />
              </span>
              <span className="font-display font-semibold text-xs sm:text-sm text-[#3F3F3F]">
                Microsoft
              </span>
            </div>

            {/* IndusInd Bank */}
            <div className="h-9 sm:h-11 px-3.5 sm:px-4 rounded-lg bg-[#F5EFE6] flex items-center justify-center">
              <span className="font-display font-bold text-[11px] sm:text-xs text-[#98272A] leading-tight text-left">
                IndusInd
                <span className="block text-[9px] text-[#3B2F2F] font-semibold">Bank</span>
              </span>
            </div>
          </div>
        </div>

        {/* Global flags pulled directly beneath the brand box — zero hollow space */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {ASSETS.flags.map((flag, i) => (
            <div
              key={`${flag.src}-${i}`}
              className="w-9 h-6 sm:w-10 sm:h-6 rounded-[3px] overflow-hidden border border-white/15 bg-[#222020]"
            >
              <SafeImage
                src={flag.src}
                alt={flag.alt}
                loading="lazy"
                fallbackLabel=""
                fallbackTone="dark"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Verified Stats Strip (300K+ Community Followers) */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-4">
          {TRUST_STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[12px] bg-[#181715] border border-[#EFBD59]/18 px-3 py-4"
            >
              <p className="font-display font-bold text-2xl sm:text-3xl text-[#EFBD59] tabular-nums">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-[13px] text-[#EDEDED]/80">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

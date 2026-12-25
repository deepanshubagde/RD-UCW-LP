import { CheckCircle2 } from 'lucide-react';
import { ASSETS, CAMPAIGN } from '../config/campaign';
import { SafeImage } from './SafeImage';
import { WhatsAppCTA } from './WhatsAppCTA';

const STEP_CARDS = [
  {
    badge: 'Step 01',
    title: 'Why Now Is the Right Time',
    desc: 'See why global coaching markets are booming, demand is higher than supply, and why this is the best moment to step in.',
    image: '/assets/rahul/step01_industry.webp',
    alt: 'Rising golden bar chart representing the booming global coaching industry',
    overlays: (
      <>
        <div className="absolute top-3 left-3 text-left">
          <p className="font-display font-extrabold text-[11px] sm:text-xs text-[#EFBD59] leading-tight">
            $20 Billion+
          </p>
          <p className="text-[9px] sm:text-[10px] text-white/90">Global Industry</p>
        </div>
        <div className="absolute top-3 right-3 text-right">
          <p className="font-display font-bold text-[10px] sm:text-[11px] text-[#FFDE59]">
            Demand &gt; Supply
          </p>
        </div>
      </>
    ),
  },
  {
    badge: 'Step 02',
    title: 'The 4 Stages of Profitable Coaching',
    desc: 'From personal clarity to building a high-impact coaching business → Scaling → Creating a legacy.',
    image: '/assets/rahul/step02_stages.webp',
    alt: 'Four ascending golden stages illustrating the profitable coaching path',
    /* Positioned cleanly along the top edge so the Step 02 seam badge NEVER overlaps */
    overlays: (
      <div className="absolute inset-x-0 top-0 bg-gradient-to-b from-[#090908]/90 via-[#090908]/45 to-transparent px-3.5 pt-3 pb-5 flex items-center justify-between text-[9px] sm:text-[10px] font-display font-bold text-[#EFBD59] uppercase tracking-[0.06em]">
        <span>Stage 1</span>
        <span aria-hidden="true" className="text-[#EFBD59]/45">→</span>
        <span>Stage 2</span>
        <span aria-hidden="true" className="text-[#EFBD59]/45">→</span>
        <span>Stage 3</span>
        <span aria-hidden="true" className="text-[#EFBD59]/45">→</span>
        <span>Stage 4</span>
      </div>
    ),
  },
  {
    badge: 'Step 03',
    title: '8 Myths That Keep Coaches Stuck',
    desc: "Why big offices, websites, and social media followers don't create clients and what actually does.",
    image: '/assets/rahul/step03_myths.webp',
    alt: 'Coach debunking common myths that hold aspiring coaches back',
    overlays: null,
  },
  {
    badge: 'Step 04',
    title: '5 Core Qualities of Every Successful Coach',
    desc: 'The traits that make high-impact coaches trusted leaders with consistent income.',
    image: '/assets/rahul/step04_qualities.webp',
    alt: 'Mentor studying a leather journal illustrating core qualities of successful coaches',
    overlays: null,
  },
] as const;

export function MasterclassShowcase() {
  return (
    <section
      aria-labelledby="learn-heading"
      className="relative bg-[#0E0E0D] py-14 sm:py-20 overflow-hidden border-t border-white/10"
    >
      {/* Subtle golden glow + centered atmospheric shadow of Buddha in section background */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(239,189,89,0.16),transparent_68%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-2 sm:top-0 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative w-[470px] max-w-none sm:w-[620px] lg:w-[700px] aspect-[2/3] opacity-[0.30] sm:opacity-[0.26] mix-blend-lighten buddha-shadow-mask">
          <SafeImage
            src={ASSETS.buddhaShadowCenter}
            alt=""
            aria-hidden="true"
            loading="lazy"
            fallbackLabel=""
            fallbackTone="dark"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* Subtle mobile-only Buddha silhouette echo behind the step roadmap */}
      <div
        className="pointer-events-none sm:hidden absolute inset-x-0 top-[56%] flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative w-[420px] max-w-none aspect-[2/3] opacity-[0.16] mix-blend-lighten buddha-shadow-mask">
          <SafeImage
            src={ASSETS.buddhaShadowCenter}
            alt=""
            aria-hidden="true"
            loading="lazy"
            fallbackLabel=""
            fallbackTone="dark"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* Soft obsidian vignette behind lower cards so steps stay crystal legible */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[440px] bottom-0 bg-gradient-to-b from-transparent via-[#0E0E0D]/80 to-[#0E0E0D]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Heading matching exact screen recording */}
        <h2
          id="learn-heading"
          className="text-center font-display font-extrabold text-[26px] sm:text-[38px] lg:text-[42px] leading-[1.15] uppercase tracking-[0.01em]"
        >
          <span className="block text-white">WHAT YOU&apos;LL LEARN IN THIS</span>
          <span className="block text-[#EFBD59] mt-0.5">{CAMPAIGN.duration}</span>
        </h2>

        {/* Centerpiece: Floating Callout Pills + Prominent Rahul Portrait + Multi-Device Suite */}
        <div className="mt-9 sm:mt-11 relative max-w-5xl mx-auto">
          {/* Upper row: mobile puts BIG Rahul front & center over Buddha with pills neatly below; desktop keeps 12-col left-center-right */}
          <div className="grid grid-cols-2 sm:grid-cols-12 items-end sm:items-center gap-2.5 sm:gap-4 relative z-10 mb-3 sm:mb-0">
            <div className="col-span-1 order-2 sm:order-1 sm:col-span-4 flex justify-end">
              <div className="w-full sm:w-auto rounded-xl bg-[#1C1914]/95 border border-[#EFBD59]/55 px-3 py-2.5 sm:px-4 sm:py-3 text-center shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                <p className="font-display font-bold text-[11px] sm:text-sm text-[#FDF6EA] leading-snug">
                  Step-By-Step
                  <span className="block text-[#EFBD59]">Roadmap &amp; System</span>
                </p>
              </div>
            </div>

            <div className="col-span-2 order-1 sm:order-2 sm:col-span-4 flex justify-center sm:-mb-8">
              <div className="relative w-[232px] sm:w-52 aspect-[5/6] flex items-end justify-center">
                {/* Warm golden aura + mobile-only Buddha silhouette directly behind Rahul */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-3 top-4 rounded-full bg-[#EFBD59]/24 blur-2xl"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none sm:hidden absolute -top-2 -inset-x-10 bottom-0 flex items-end justify-center opacity-50 mix-blend-lighten buddha-shadow-mask"
                  aria-hidden="true"
                >
                  <SafeImage
                    src={ASSETS.buddhaShadowCenter}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    fallbackLabel=""
                    fallbackTone="dark"
                    className="h-full w-full object-contain object-bottom"
                  />
                </div>
                <SafeImage
                  src={ASSETS.rahulPortraitTight}
                  alt="Rahul Dongre presenting Unleash the High-Impact Coach Within"
                  loading="lazy"
                  decoding="async"
                  fallbackLabel="Rahul Dongre"
                  fallbackTone="dark"
                  className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.9)]"
                />
              </div>
            </div>

            <div className="col-span-1 order-3 sm:order-3 sm:col-span-4 flex justify-start">
              <div className="w-full sm:w-auto rounded-xl bg-[#1C1914]/95 border border-[#EFBD59]/55 px-3 py-2.5 sm:px-4 sm:py-3 text-center shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
                <p className="font-display font-bold text-[11px] sm:text-sm text-[#FDF6EA] leading-snug">
                  From 9–5 To
                  <span className="block text-[#EFBD59]">Coaching Business</span>
                </p>
              </div>
            </div>
          </div>

          {/* Lower Multi-Device Suite Mockup — Wide monitor with BIG Rahul & visible Buddha in between */}
          <div className="relative z-20 rounded-2xl bg-gradient-to-b from-[#1F1A14] via-[#13110D] to-[#0A0A09] border border-[#EFBD59]/35 p-2.5 sm:p-5 shadow-[0_28px_65px_rgba(0,0,0,0.82)]">
            <div className="grid grid-cols-12 gap-2.5 sm:gap-4 items-end">
              {/* Left: Program Workbook Cover (desktop) */}
              <div className="hidden sm:flex sm:col-span-2 rounded-lg bg-[#0A0A09] border border-[#EFBD59]/45 p-2.5 lg:p-3 flex-col justify-between aspect-[3/4] shadow-lg">
                <span className="text-[7.5px] lg:text-[8.5px] font-display font-bold tracking-[0.1em] uppercase text-[#EFBD59]">
                  Launch Guide
                </span>
                <div>
                  <p className="font-display font-extrabold text-[10px] lg:text-xs leading-tight text-white uppercase">
                    Unleash the{' '}
                    <span className="text-[#EFBD59]">High-Impact Coach</span>{' '}
                    Within
                  </p>
                  <p className="mt-1 text-[8px] text-[#B2B2B2]">
                    Rahul Dongre
                  </p>
                </div>
                <div className="h-0.5 w-8 bg-[#EFBD59]" aria-hidden="true" />
              </div>

              {/* Center: Wide Desktop Monitor Showcase — Text | Visible Golden Buddha | BIG Rahul */}
              <div className="col-span-12 sm:col-span-8">
                <div className="rounded-lg bg-[#090908] border-2 border-[#3C352C] p-1.5 shadow-2xl">
                  <div className="relative min-h-[252px] sm:min-h-[268px] lg:min-h-[296px] w-full rounded bg-[#050604] overflow-hidden border border-[#EFBD59]/25 flex items-stretch">
                    {/* Warm golden atmospheric depth behind Buddha & Rahul */}
                    <div
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_54%_55%,rgba(239,189,89,0.24),rgba(10,9,6,0.92)_68%)]"
                      aria-hidden="true"
                    />

                    {/* MIDDLE LAYER — Golden Buddha statue clearly visible RIGHT IN BETWEEN text and Rahul */}
                    <div
                      className="pointer-events-none absolute bottom-0 top-1 left-[18%] sm:left-[24%] w-[56%] sm:w-[44%] flex items-end justify-center z-10 overflow-hidden buddha-inline-mask"
                      aria-hidden="true"
                    >
                      <SafeImage
                        src={ASSETS.buddhaShadowCenter}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        fallbackLabel=""
                        fallbackTone="dark"
                        className="h-[104%] w-full object-contain object-bottom opacity-95 mix-blend-lighten drop-shadow-[0_0_24px_rgba(239,189,89,0.34)]"
                      />
                    </div>

                    {/* Soft left fade so headline text pops with high contrast while leaving Buddha crisp */}
                    <div
                      className="pointer-events-none absolute inset-y-0 left-0 w-[44%] bg-gradient-to-r from-[#040503]/96 via-[#040503]/75 to-transparent z-10"
                      aria-hidden="true"
                    />

                    {/* FOREGROUND: Left Text Stack + RIGHT BIG Rahul Portrait */}
                    <div className="relative z-20 w-full flex items-stretch justify-between px-3 sm:px-5 pt-3 sm:pt-4 pb-0">
                      {/* Left Text Stack */}
                      <div className="w-[46%] sm:w-[44%] flex flex-col justify-center pb-4 pr-1 space-y-1.5 sm:space-y-2.5">
                        <p className="text-[8.5px] sm:text-[10px] font-display font-bold uppercase tracking-[0.09em] text-[#EFBD59] leading-tight">
                          Your Step-By-Step Launch Plan
                        </p>
                        <p className="font-display font-extrabold text-[15px] sm:text-[20px] lg:text-[24px] leading-[1.12] text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                          UNLEASH THE{' '}
                          <span className="text-[#EFBD59]">HIGH-IMPACT COACH</span>{' '}
                          WITHIN
                        </p>
                        <div className="pt-1.5 sm:pt-2 border-t border-[#EFBD59]/35 space-y-0.5">
                          <p className="font-display font-bold text-[11px] sm:text-[13px] text-[#FDF6EA] leading-tight">
                            Rahul Dongre
                          </p>
                          <p className="text-[10px] sm:text-[11px] font-semibold text-[#EFBD59] leading-tight">
                            3-Hour Session
                          </p>
                        </div>
                      </div>

                      {/* Right: BIG Commanding Rahul Dongre Portrait filling full monitor height */}
                      <div className="w-[50%] sm:w-[45%] flex items-end justify-end overflow-hidden">
                        <SafeImage
                          src={ASSETS.rahulPortraitTight}
                          alt="Rahul Dongre inside desktop monitor mockup"
                          loading="lazy"
                          fallbackLabel="Rahul Dongre"
                          fallbackTone="dark"
                          className="h-[246px] sm:h-[262px] lg:h-[290px] w-full object-contain object-right-bottom drop-shadow-[-6px_6px_22px_rgba(0,0,0,0.92)]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mx-auto w-24 sm:w-32 h-2.5 rounded-b-lg bg-[#2C2721]" aria-hidden="true" />
              </div>

              {/* Right: Upright Mobile Screen with Tight-Framed Rahul Portrait (desktop) */}
              <div className="hidden sm:flex sm:col-span-2 justify-center">
                <div className="w-full max-w-[116px] rounded-[15px] bg-[#0B0A08] border-2 border-[#3C352C] p-1 shadow-2xl">
                  <div className="mx-auto w-7 h-0.5 rounded-full bg-[#2E2A25] mb-1" aria-hidden="true" />
                  <div className="rounded-[10px] overflow-hidden bg-[#15120D] border border-[#EFBD59]/25">
                    <div className="relative aspect-[4/4.6] overflow-hidden bg-[#221E18]">
                      <SafeImage
                        src={ASSETS.rahulPortraitTight}
                        alt="Rahul Dongre inside smartphone preview"
                        loading="lazy"
                        fallbackLabel="Rahul Dongre"
                        fallbackTone="dark"
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#15120D] to-transparent" />
                    </div>
                    <div className="px-1.5 pb-2 pt-0.5 text-center space-y-0.5">
                      <p className="font-display font-bold text-[8px] text-[#EFBD59] truncate">
                        29 Dec · 8 PM
                      </p>
                      <p className="text-[7px] text-white/80 flex items-center justify-center gap-0.5">
                        <CheckCircle2 className="w-2.5 h-2.5 text-[#EFBD59] shrink-0" />
                        <span>Live Roadmap</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Exact 2x2 Visual Step Cards (Step 01 – Step 04) */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {STEP_CARDS.map((card) => (
            <article
              key={card.badge}
              className="rounded-2xl bg-[#181715] border border-white/15 overflow-hidden flex flex-col shadow-[0_14px_34px_rgba(0,0,0,0.55)]"
            >
              {/* Top Visual Frame */}
              <div className="relative aspect-[4/3] w-full bg-[#090908] overflow-hidden">
                <SafeImage
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  fallbackLabel={card.title}
                  fallbackTone="dark"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181715]/85 via-transparent to-black/30"
                  aria-hidden="true"
                />
                {card.overlays}
              </div>

              {/* Gold Step Pill cleanly centered on the seam with zero overlay text nearby */}
              <div className="relative z-10 -mt-3.5 flex justify-center">
                <span className="inline-block rounded-full bg-[#EFBD59] text-[#000A00] font-display font-extrabold text-[11px] sm:text-xs tracking-[0.04em] px-4 py-1 shadow-md">
                  {card.badge}
                </span>
              </div>

              {/* Card Text */}
              <div className="px-5 pt-4 pb-6 text-center flex-1 flex flex-col justify-start">
                <h3 className="font-display font-bold text-lg sm:text-[21px] text-white leading-snug">
                  {card.title}
                </h3>
                <p className="mt-2 text-[13px] sm:text-sm text-[#CFCBC4] leading-relaxed max-w-sm mx-auto">
                  {card.desc}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Full-Width Step 05 — The 5P Coaching System */}
        <article className="mt-5 rounded-2xl bg-[#181715] border border-[#EFBD59]/35 overflow-hidden shadow-[0_18px_45px_rgba(0,0,0,0.65)]">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-[#090908] overflow-hidden">
            <SafeImage
              src="/assets/rahul/step05_5p.webp"
              alt="The 5P Coaching System visual with globe, ascending growth curve, and gold coins"
              loading="lazy"
              decoding="async"
              fallbackLabel="The 5P Coaching System"
              fallbackTone="dark"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181715] via-[#0A0907]/30 to-transparent"
              aria-hidden="true"
            />

            {/* Ascending P1 -> P5 Golden Arc Diagram SVG cleanly positioned above seam */}
            <svg
              viewBox="0 0 800 280"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full pointer-events-none pb-4"
              aria-hidden="true"
            >
              <path
                d="M120 198 C275 182, 445 132, 650 54"
                stroke="#EFBD59"
                strokeWidth="5"
                strokeLinecap="round"
                strokeOpacity="0.92"
              />
              <polygon points="642,40 672,46 654,70" fill="#EFBD59" />
              {[
                { cx: 195, cy: 188, label: 'P1' },
                { cx: 300, cy: 164, label: 'P2' },
                { cx: 405, cy: 134, label: 'P3' },
                { cx: 510, cy: 99, label: 'P4' },
                { cx: 615, cy: 64, label: 'P5' },
              ].map((node) => (
                <g key={node.label}>
                  <circle cx={node.cx} cy={node.cy} r="27" fill="#17130E" stroke="#EFBD59" strokeWidth="3.5" />
                  <text
                    x={node.cx}
                    y={node.cy + 7}
                    textAnchor="middle"
                    fill="#FFDE59"
                    fontFamily="Montserrat, sans-serif"
                    fontWeight="800"
                    fontSize="20"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div className="relative z-10 -mt-3.5 flex justify-center">
            <span className="inline-block rounded-full bg-[#EFBD59] text-[#000A00] font-display font-extrabold text-xs tracking-[0.04em] px-5 py-1 shadow-md">
              Step 05
            </span>
          </div>

          <div className="px-5 sm:px-8 pt-4 pb-7 text-center">
            <h3 className="font-display font-extrabold text-2xl sm:text-[32px] text-white leading-tight">
              The 5P Coaching System
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#D8D3CA] max-w-xl mx-auto leading-relaxed">
              From finding your niche to building a structured, scalable 7-figure coaching business.
            </p>
          </div>
        </article>

        {/* Conversion WhatsApp CTA right below Step 05 */}
        <WhatsAppCTA className="mt-9 sm:mt-11" />
      </div>
    </section>
  );
}

import { Calendar, Check, Clock, Globe, Layers } from 'lucide-react';
import {
  ASSETS,
  AUDIENCE_PROFILES,
  CAMPAIGN,
  COACHING_PATHS,
  MENTOR_VALUES,
  PAIN_POINTS,
} from './config/campaign';
import { DharmaChakraIcon, DharmaDivider } from './components/DharmaOrnament';
import { StickyWhatsAppBar, WhatsAppCTA } from './components/WhatsAppCTA';
import { TrustedBrandsBox } from './components/TrustedBrandsBox';
import { MasterclassShowcase } from './components/MasterclassShowcase';
import { FaqAccordion } from './components/FaqAccordion';
import { SafeImage } from './components/SafeImage';

export default function App() {
  return (
    <>
      <main className="min-h-screen overflow-x-clip bg-[#000A00] text-[#EDEDED] selection:bg-[#EFBD59]/30 selection:text-[#000A00]">
      {/* ============================================================
          SECTION 1 — GOLD OPENING STRIP (Exact Reference Top Strip)
      ============================================================ */}
      <section
        aria-label="Category headline"
        className="bg-[#EFBD59] text-[#000A00] py-2.5 sm:py-3 px-4 text-center"
      >
        <p className="font-display font-bold text-[15px] sm:text-[17px] tracking-[0.02em]">
          {CAMPAIGN.heroTopLine}
        </p>
      </section>

      {/* ============================================================
          SECTION 2 — HERO HEADLINES + BANNER + CTA + 2×2 SESSION PILLS
          Matching exact screen recording order & aesthetic
      ============================================================ */}
      <section
        aria-label="Hero"
        className="relative bg-[#000A00] pt-8 sm:pt-11 pb-12 sm:pb-14 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(239,189,89,0.12),transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display font-bold text-[28px] sm:text-[38px] lg:text-[44px] leading-[1.16] text-[#FDF6EA] text-balance">
            Want to Become a Life Coach In{' '}
            <span className="text-[#EFBD59]">&ldquo;2027&rdquo;?</span>
          </h1>

          <p className="mt-3 sm:mt-4 font-sans font-bold text-[18px] sm:text-[20px] text-[#EDEDED] leading-[1.42] max-w-3xl mx-auto text-balance">
            {CAMPAIGN.heroSubheading}
          </p>

          <p className="mt-1.5 font-sans font-bold text-[15px] sm:text-[17px] text-[#B2B2B2]">
            {CAMPAIGN.heroSupporting}
          </p>

          {/* Rahul Dongre's finalized 16:9 hero banner immediately below opening copy */}
          <div className="mt-7 sm:mt-8 w-full aspect-[16/9] rounded-[12px] overflow-hidden bg-[#000A00] border border-[#EFBD59]/25 shadow-[0_24px_65px_rgba(0,0,0,0.75)]">
            <SafeImage
              src={ASSETS.heroBanner}
              alt="Unleash the High-Impact Coach Within presented by Rahul Dongre"
              loading="eager"
              fetchPriority="high"
              decoding="async"
              fallbackLabel="UNLEASH THE HIGH-IMPACT COACH WITHIN — RAHUL DONGRE"
              fallbackTone="dark"
              className="w-full h-full object-contain block"
            />
          </div>

          {/* Direct glowing animated WhatsApp CTA */}
          <WhatsAppCTA className="mt-7 sm:mt-8" />

          {/* Exact 2x2 rounded gold-bordered metadata grid from the video */}
          <div className="mt-7 max-w-2xl mx-auto grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-xl bg-[#181612] border border-[#EFBD59]/55 px-3.5 sm:px-5 py-3 flex items-center gap-2.5 sm:gap-3 text-left">
              <span className="w-8 h-8 rounded-full bg-[#EFBD59] text-[#000A00] flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-xs sm:text-sm text-[#FDF6EA] leading-tight">
                {CAMPAIGN.duration}
              </span>
            </div>

            <div className="rounded-xl bg-[#181612] border border-[#EFBD59]/55 px-3.5 sm:px-5 py-3 flex items-center gap-2.5 sm:gap-3 text-left">
              <span className="w-8 h-8 rounded-full bg-[#EFBD59] text-[#000A00] flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-xs sm:text-sm text-[#FDF6EA] leading-tight tabular-nums">
                29 Dec &rsquo;26, Tue
              </span>
            </div>

            <div className="rounded-xl bg-[#181612] border border-[#EFBD59]/55 px-3.5 sm:px-5 py-3 flex items-center gap-2.5 sm:gap-3 text-left">
              <span className="w-8 h-8 rounded-full bg-[#EFBD59] text-[#000A00] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-xs sm:text-sm text-[#FDF6EA] leading-tight tabular-nums">
                {CAMPAIGN.time}
              </span>
            </div>

            <div className="rounded-xl bg-[#181612] border border-[#EFBD59]/55 px-3.5 sm:px-5 py-3 flex items-center gap-2.5 sm:gap-3 text-left">
              <span className="w-8 h-8 rounded-full bg-[#EFBD59] text-[#000A00] flex items-center justify-center shrink-0">
                <Globe className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-xs sm:text-sm text-[#FDF6EA] leading-tight">
                English (Language)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3 — "Trusted Learner's from" (Corporate Box + Media + Flags)
      ============================================================ */}
      <TrustedBrandsBox />

      {/* ============================================================
          SECTION 4 — DOES THIS SOUND LIKE YOU? (Exact Reference Video)
      ============================================================ */}
      <section
        aria-labelledby="pain-heading"
        className="bg-[#000A00] py-12 sm:py-16"
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-6">
          <h2
            id="pain-heading"
            className="text-center font-sans font-extrabold text-[26px] sm:text-[36px] lg:text-[40px] leading-[1.16] tracking-[0.01em] uppercase"
          >
            <span className="text-white">DOES THIS SOUND </span>
            <span className="text-[#EFBD59]">LIKE YOU?</span>
          </h2>

          <ul className="mt-8 sm:mt-10 space-y-4">
            {PAIN_POINTS.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3.5 sm:gap-4 rounded-[12px] bg-[#181715] border border-[#EFBD59]/18 px-5 sm:px-6 py-4"
              >
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#EFBD59] text-[#000A00] shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3.2]" aria-hidden="true" />
                </span>
                <p className="text-[15px] sm:text-[17px] leading-[1.52] text-[#EDEDED]">
                  {point.before}
                  <strong className="font-bold text-[#EFBD59]">
                    {point.highlight}
                  </strong>
                  {point.after}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-7 text-center font-sans italic font-medium text-[15px] sm:text-[17px] text-[#FDF6EA]/90 underline decoration-[#EFBD59]/60 underline-offset-4">
            &ldquo;If even one of these feels true, you&apos;re not alone. Most aspiring coaches get stuck here.&rdquo;
          </p>

          <WhatsAppCTA className="mt-8" />
        </div>
      </section>

      {/* ============================================================
          SECTION 5 — THE SOLUTION! (Warm Cream Box — Exact Video Match)
      ============================================================ */}
      <section
        aria-labelledby="solution-heading"
        className="bg-[#000A00] pb-12 sm:pb-16 pt-2"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-[14px] bg-[#FAF2E1] text-[#000A00] px-6 sm:px-10 py-9 sm:py-11 text-center shadow-[0_20px_50px_rgba(239,189,89,0.14)]">
            <h2
              id="solution-heading"
              className="font-sans font-extrabold text-[28px] sm:text-[40px] tracking-[0.02em] text-[#000A00] uppercase leading-[1.12]"
            >
              THE SOLUTION!
            </h2>

            <p className="mt-4 font-sans font-semibold text-base sm:text-[20px] text-[#000A00] max-w-2xl mx-auto leading-snug">
              That&apos;s exactly why we created{' '}
              <strong className="font-extrabold">{CAMPAIGN.programName}.</strong>
            </p>

            <p className="mt-3 font-sans font-medium text-[15px] sm:text-[17px] text-[#1F1A14] max-w-3xl mx-auto leading-[1.65]">
              This session is designed for individuals who want to{' '}
              <span className="bg-[#EFBD59]/60 px-1 rounded-xs font-semibold">
                turn their knowledge, passion, or life experience
              </span>{' '}
              into a professional coaching career through a practical, step-by-step roadmap.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 6 — WHAT YOU'LL LEARN IN THIS 3-HOUR SESSION
          (Exact Screen Recording Centerpiece: Rahul + Device Suite + Step 01–05!)
      ============================================================ */}
      <MasterclassShowcase />

      {/* ============================================================
          SECTION 7 — COACHES, CREATORS & HEALERS
      ============================================================ */}
      <section
        aria-labelledby="coaches-heading"
        className="bg-[#000A00] py-12 sm:py-16 border-t border-white/10"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <h2
            id="coaches-heading"
            className="font-display font-bold text-[22px] sm:text-[30px] leading-[1.25] text-[#EDEDED]"
          >
            Coaches, Creators &amp; Healers —{' '}
            <span className="text-[#EFBD59]">Guided by Rahul Dongre</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B2B2B2] max-w-2xl mx-auto">
            This opportunity is open across multiple coaching disciplines — not restricted to a single niche.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {COACHING_PATHS.map((path) => (
              <div
                key={path}
                className="rounded-[12px] bg-[#222020] border border-[#EFBD59]/15 px-4 py-4 flex items-center justify-center text-center"
              >
                <span className="font-display font-semibold text-xs sm:text-sm text-[#FDF6EA]">
                  {path}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 8 — WHO IS THIS SESSION FOR? (Square Visual Photo Cards)
      ============================================================ */}
      <section
        aria-labelledby="who-heading"
        className="bg-[#000A00] py-12 sm:py-16 border-t border-white/10"
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <DharmaDivider tone="gold" className="mb-7" />
          <h2
            id="who-heading"
            className="text-center font-sans font-extrabold text-[28px] sm:text-[38px] text-white"
          >
            Who Is This <span className="text-[#EFBD59]">Session For?</span>
          </h2>

          <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {AUDIENCE_PROFILES.slice(0, 6).map((profile) => (
              <article
                key={profile.number}
                className="group relative aspect-square w-full rounded-[12px] overflow-hidden bg-[#222020] border border-[#EFBD59]/22"
              >
                <SafeImage
                  src={profile.image}
                  alt={profile.alt}
                  loading="lazy"
                  decoding="async"
                  fallbackLabel={profile.role}
                  fallbackTone="dark"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000A00]/95 via-[#000A00]/50 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="font-sans font-extrabold text-xl sm:text-[22px] text-[#EFBD59] leading-tight drop-shadow-sm">
                    {profile.role}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#FDF6EA]/95 leading-snug">
                    {profile.note}
                  </p>
                </div>
              </article>
            ))}

            <article className="group sm:col-span-2 lg:col-span-3 relative min-h-[230px] sm:min-h-[250px] w-full rounded-[12px] overflow-hidden bg-[#222020] border border-[#EFBD59]/35">
              <SafeImage
                src={AUDIENCE_PROFILES[6].image}
                alt={AUDIENCE_PROFILES[6].alt}
                loading="lazy"
                decoding="async"
                fallbackLabel={AUDIENCE_PROFILES[6].role}
                fallbackTone="dark"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000A00]/95 via-[#000A00]/60 to-[#000A00]/25"
                aria-hidden="true"
              />
              <div className="relative z-10 h-full min-h-[230px] sm:min-h-[250px] p-6 sm:p-8 flex flex-col justify-end">
                <p className="font-display font-bold text-xs tracking-[0.1em] uppercase text-[#FFDE59]">
                  Open to Beginners
                </p>
                <h3 className="mt-1 font-sans font-extrabold text-2xl sm:text-3xl text-[#EFBD59] leading-tight">
                  {AUDIENCE_PROFILES[6].role}
                </h3>
                <p className="mt-2 text-sm sm:text-base font-medium text-[#FDF6EA]/95 max-w-2xl leading-relaxed">
                  {AUDIENCE_PROFILES[6].note}
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 9 — MEET YOUR MENTOR: RAHUL DONGRE
      ============================================================ */}
      <section
        aria-labelledby="mentor-heading"
        className="relative bg-[#000A00] py-14 sm:py-20 border-t border-white/10 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(239,189,89,0.08),transparent_55%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6">
          <h2
            id="mentor-heading"
            className="text-center font-display font-extrabold text-[26px] sm:text-[38px] lg:text-[42px] uppercase leading-[1.18]"
          >
            <span className="text-[#EDEDED]">MEET YOUR MENTOR: </span>
            <span className="text-[#EFBD59]">RAHUL DONGRE</span>
          </h2>

          <p className="mt-2.5 text-center font-display font-semibold text-sm sm:text-base text-[#EDEDED]/90">
            {CAMPAIGN.mentorCredentials}
          </p>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex items-end justify-center">
              <div className="w-full h-full min-h-[360px] sm:min-h-[440px] rounded-[12px] bg-[#222020] border border-[#EFBD59]/30 overflow-hidden flex items-end justify-center pt-5">
                <SafeImage
                  src={ASSETS.rahulPortrait}
                  alt="Rahul Dongre — Life Coach, TEDx Speaker, 50,000+ People Impacted"
                  loading="lazy"
                  fallbackLabel="RAHUL DONGRE"
                  fallbackTone="dark"
                  className="w-full h-[360px] sm:h-[440px] object-contain object-bottom drop-shadow-[0_14px_32px_rgba(0,0,0,0.7)]"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
              <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#EDEDED]/92">
                Originally from Gondia, Maharashtra, Rahul Dongre holds a Master&apos;s degree in Engineering and spent over 10 years in corporate sales and business development before dedicating his work to inner transformation, mindfulness, and personal growth.
              </p>
              <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#EDEDED]/92">
                Today he is recognized as a Life Coach, Buddhist Mindfulness Mentor, <strong className="text-[#EFBD59] font-semibold">TEDxKharadi Speaker</strong> (<em>&ldquo;Awaken &amp; Heal: The Journey Within&rdquo;</em>), and mentor at Monkhood. Through his workshops, digital education, and mentorship, he has impacted <strong className="text-[#FDF6EA] font-semibold">50,000+ people</strong> and reached learners across more than 20 countries.
              </p>
              <p className="text-[15px] sm:text-[17px] leading-[1.7] text-[#EDEDED]/92">
                On <strong className="text-[#FDF6EA] font-semibold">The Rahul Dongre Show</strong>, he hosts thoughtful conversations with respected Buddhist monks, scholars, and thinkers — bridging timeless Buddhist wisdom with practical coaching and modern career purpose.
              </p>

              <div className="pt-4 grid grid-cols-2 gap-4 border-t border-white/10">
                {MENTOR_VALUES.map((val) => (
                  <div key={val.label}>
                    <p className="font-display font-bold text-sm sm:text-base text-[#EFBD59]">
                      {val.label}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-[13px] text-[#B2B2B2] leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 10 — RAHUL DONGRE WITH BUDDHIST MONKS & LEADERS
      ============================================================ */}
      <section
        aria-labelledby="leaders-heading"
        className="bg-[#000A00] py-14 sm:py-20 border-t border-white/10"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6">
          <h2
            id="leaders-heading"
            className="text-center font-sans font-extrabold text-[26px] sm:text-[38px] uppercase leading-[1.2]"
          >
            <span className="text-white">RAHUL DONGRE WITH </span>
            <span className="text-[#EFBD59]">BUDDHIST MONKS &amp; LEADERS</span>
          </h2>
          <p className="mt-3 text-center text-sm sm:text-base text-[#B2B2B2] max-w-2xl mx-auto">
            Authentic photographs from the Asian Buddhist Summit 2024, sacred Dharma Chakra heritage, and dialogues with respected Buddhist monks.
          </p>

          <div className="mt-9 rounded-[12px] overflow-hidden bg-[#222020] border border-[#EFBD59]/25">
            <SafeImage
              src={ASSETS.authorityCollage}
              alt="Authentic photographs of Rahul Dongre with senior Buddhist monks, Asian Buddhist Summit 2024, and the stone Dharma Chakra"
              loading="lazy"
              fallbackLabel="Rahul Dongre with respected Buddhist monks"
              fallbackTone="dark"
              className="w-full h-auto block object-cover"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ASSETS.monkSessions.map((session) => (
              <figure
                key={session.src}
                className="rounded-[12px] overflow-hidden bg-[#222020] border border-white/10 flex flex-col"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#000A00]">
                  <SafeImage
                    src={session.src}
                    alt={session.alt}
                    loading="lazy"
                    fallbackLabel={session.title}
                    fallbackTone="dark"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-4 space-y-1 flex-1">
                  <p className="font-display font-bold text-sm text-[#FDF6EA]">
                    {session.title}
                  </p>
                  <p className="text-xs text-[#B2B2B2] leading-relaxed">
                    {session.context}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 11 — ARE YOU THE NEXT HIGH-IMPACT COACH?
      ============================================================ */}
      <section
        aria-labelledby="next-coach-heading"
        className="relative bg-[#000A00] py-16 sm:py-24 overflow-hidden border-t border-white/10"
      >
        <SafeImage
          src={ASSETS.buddhaBackdrop}
          alt=""
          aria-hidden="true"
          loading="lazy"
          fallbackLabel=""
          fallbackTone="dark"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover object-right opacity-45"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#000A00]/95 via-[#000A00]/85 to-[#000A00]/65"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-6 text-center">
          <DharmaChakraIcon className="w-8 h-8 text-[#EFBD59] mx-auto mb-5" />

          <h2
            id="next-coach-heading"
            className="font-condensed font-bold text-[32px] sm:text-[46px] lg:text-[54px] uppercase leading-[1.12] tracking-[0.02em]"
          >
            <span className="text-white">ARE YOU THE NEXT </span>
            <span className="text-[#EFBD59]">HIGH-IMPACT COACH?</span>
          </h2>

          <p className="mt-4 text-[16px] sm:text-[20px] text-[#FDF6EA]/90 max-w-2xl mx-auto leading-relaxed">
            Explore Building a Professional Coaching Career Alongside Your Current Job.
          </p>

          <div className="mt-8 inline-block rounded-[12px] bg-[#222020]/90 border border-[#EFBD59]/30 px-6 sm:px-8 py-4">
            <p className="font-display font-bold text-sm sm:text-base tracking-[0.06em] uppercase text-[#EFBD59] tabular-nums">
              {CAMPAIGN.date} | {CAMPAIGN.time}
            </p>
            <p className="mt-1 font-display font-bold text-xs sm:text-sm tracking-[0.08em] uppercase text-[#FDF6EA]">
              {CAMPAIGN.duration}
            </p>
          </div>

          <WhatsAppCTA className="mt-8" />
        </div>
      </section>

      {/* ============================================================
          SECTION 12 — FREQUENTLY ASKED QUESTIONS
      ============================================================ */}
      <section
        aria-labelledby="faq-heading"
        className="bg-[#000A00] border-t border-white/10 pt-14 sm:pt-20 pb-36 sm:pb-28"
      >
        <div className="max-w-3xl mx-auto px-5 sm:px-6">
          <h2
            id="faq-heading"
            className="text-center font-display font-extrabold text-[26px] sm:text-[36px] text-[#EDEDED] mb-9 sm:mb-10"
          >
            Frequently Asked <span className="text-[#EFBD59]">Questions</span>
          </h2>

          <FaqAccordion />
        </div>
      </section>
      </main>

      {/* Rock-solid viewport-pinned sticky bottom WhatsApp bar (mounted outside <main>) */}
      <StickyWhatsAppBar />
    </>
  );
}

import { MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { LiquidGlassButton } from './components/LiquidGlassButton';
import { SkaleCreditCard } from './components/SkaleCreditCard';
import { BIO_ACTIONS, PROFILE_DATA } from './config/profile';
import { initAnalytics } from './utils/analytics';

export default function App() {
  const [heroImageError, setHeroImageError] = useState(false);
  const { scrollY } = useScroll();
  const heroParallaxY = useTransform(scrollY, [0, 360], [0, 26]);

  useEffect(() => {
    initAnalytics();
  }, []);

  const hasCredentials = Boolean(PROFILE_DATA.crm || PROFILE_DATA.rqe);

  return (
    <MotionConfig reducedMotion="user">
      {/* Outer studio canvas (visible only around the mobile frame on tablets/desktops) */}
      <div className="min-h-dvh w-full overflow-x-hidden bg-[#EDE4D8] sm:flex sm:items-start sm:justify-center sm:px-4 sm:py-6">
        {/* 100% Mobile-First Vertical Bio Experience */}
        <main className="relative mx-auto flex min-h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-gradient-to-b from-[#E5DDD3] via-[#F4EDE4] to-[#F8F5F0] text-[#202020] sm:min-h-[844px] sm:rounded-[34px] sm:border sm:border-white/75 sm:shadow-[0_28px_80px_-24px_rgba(89,74,61,0.28)]">
          {/* Ambient diffused glow behind glass surfaces */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div className="absolute -left-20 top-[44%] h-[260px] w-[260px] rounded-full bg-[#D6BE96]/35 blur-[75px]" />
            <div className="absolute -right-16 top-[58%] h-[240px] w-[240px] rounded-full bg-[#C5A572]/22 blur-[80px]" />
            <div className="absolute bottom-[6%] left-1/2 h-[220px] w-[320px] -translate-x-1/2 rounded-full bg-[#E8DDD0]/70 blur-[70px]" />
          </div>

          {/* HERO PHOTOGRAPH — Edge-to-edge full width, ~42% viewport height */}
          <header className="relative h-[42dvh] min-h-[295px] max-h-[385px] w-full shrink-0 overflow-hidden">
            <motion.div
              style={{ y: heroParallaxY }}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -top-3 inset-x-0 bottom-0"
            >
              {!heroImageError ? (
                <img
                  src={PROFILE_DATA.heroImage}
                  alt={PROFILE_DATA.heroAlt}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  onError={() => setHeroImageError(true)}
                  className="h-full w-full object-cover object-[50%_12%]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#E8DDD0] to-[#F8F5F0]">
                  <span className="font-editorial text-4xl tracking-[0.2em] text-[#594A3D]/60">
                    KF
                  </span>
                </div>
              )}
            </motion.div>

            {/* Imperceptible beige & champagne bottom transition into content */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-[#F3ECE2] via-[#F3ECE2]/78 via-38% to-transparent"
            />
          </header>

          {/* VERTICAL MOBILE CONTENT STACK */}
          <div className="relative z-10 -mt-9 flex flex-1 flex-col items-center px-5 pb-safe-bottom">
            {/* Professional Identification */}
            <motion.section
              aria-label="Identificação profissional"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-col items-center text-center"
            >
              <h1 className="font-editorial text-balance text-[26px] font-medium leading-[1.12] tracking-[0.13em] text-[#202020] min-[390px]:text-[28px]">
                {PROFILE_DATA.fullName}
              </h1>

              <div
                aria-hidden="true"
                className="my-2 h-px w-11 bg-gradient-to-r from-transparent via-[#C5A572]/80 to-transparent"
              />

              <p className="text-[10.5px] font-medium tracking-[0.26em] text-[#594A3D]">
                {PROFILE_DATA.specialty}
              </p>

              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[12px] text-[#594A3D]/85">
                {hasCredentials && (
                  <>
                    {PROFILE_DATA.crm && <span>CRM {PROFILE_DATA.crm}</span>}
                    {PROFILE_DATA.crm && PROFILE_DATA.rqe && (
                      <span aria-hidden="true">·</span>
                    )}
                    {PROFILE_DATA.rqe && <span>RQE {PROFILE_DATA.rqe}</span>}
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{PROFILE_DATA.location}</span>
              </div>

              <p className="font-editorial mt-3 max-w-[310px] text-balance text-[16.5px] italic leading-[1.38] text-[#594A3D] min-[390px]:text-[17.5px]">
                {PROFILE_DATA.positioningQuote}
              </p>
            </motion.section>

            {/* Primary 3 Liquid Glass Action Buttons */}
            <nav
              aria-label="Ações principais"
              className="mt-5 flex w-full flex-col gap-3"
            >
              {BIO_ACTIONS.map((action, idx) => (
                <LiquidGlassButton key={action.id} action={action} index={idx} />
              ))}
            </nav>

            {/* Minimalist Footer + Highlighted White Skale Card */}
            <motion.footer
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex w-full flex-col items-center text-center"
            >
              <div className="space-y-0.5 text-[11.5px] leading-relaxed text-[#594A3D]/80">
                <p className="font-medium text-[#594A3D]">
                  {PROFILE_DATA.footerTitle}
                </p>
                <p>{PROFILE_DATA.location}</p>
                <p className="text-[10.5px] text-[#594A3D]/65">
                  {PROFILE_DATA.footerRights}
                </p>
              </div>

              <div className="mt-5 w-full">
                <SkaleCreditCard />
              </div>
            </motion.footer>
          </div>
        </main>
      </div>
    </MotionConfig>
  );
}

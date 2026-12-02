import { Check, Copy, Gift } from 'lucide-react';
import { motion } from 'motion/react';
import { type CSSProperties, useRef, useState } from 'react';
import { REGISTRY_ACCOUNT } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

interface SparkleParticle {
  id: number;
  left: string;
  top: string;
  tx: string;
  ty: string;
  rot: string;
  size: number;
  delay: string;
  color: string;
}

const SPARKLE_PARTICLES: SparkleParticle[] = [
  { id: 1, left: '14%', top: '35%', tx: '-58px', ty: '-74px', rot: '-42deg', size: 15, delay: '0ms', color: '#D4AF37' },
  { id: 2, left: '26%', top: '20%', tx: '-34px', ty: '-92px', rot: '28deg', size: 11, delay: '60ms', color: '#E8C974' },
  { id: 3, left: '38%', top: '12%', tx: '-16px', ty: '-104px', rot: '-25deg', size: 16, delay: '30ms', color: '#C5A059' },
  { id: 4, left: '50%', top: '8%', tx: '6px', ty: '-112px', rot: '45deg', size: 18, delay: '0ms', color: '#D4AF37' },
  { id: 5, left: '62%', top: '12%', tx: '24px', ty: '-100px', rot: '-35deg', size: 12, delay: '80ms', color: '#F3D78B' },
  { id: 6, left: '74%', top: '22%', tx: '42px', ty: '-86px', rot: '38deg', size: 15, delay: '40ms', color: '#C5A059' },
  { id: 7, left: '88%', top: '38%', tx: '64px', ty: '-68px', rot: '50deg', size: 14, delay: '20ms', color: '#D4AF37' },
  { id: 8, left: '8%', top: '60%', tx: '-68px', ty: '-36px', rot: '-55deg', size: 12, delay: '95ms', color: '#E8C974' },
  { id: 9, left: '94%', top: '62%', tx: '72px', ty: '-34px', rot: '52deg', size: 13, delay: '70ms', color: '#D4AF37' },
  { id: 10, left: '22%', top: '82%', tx: '-44px', ty: '42px', rot: '-30deg', size: 10, delay: '110ms', color: '#C5A059' },
  { id: 11, left: '78%', top: '84%', tx: '48px', ty: '38px', rot: '36deg', size: 11, delay: '100ms', color: '#E8C974' },
  { id: 12, left: '46%', top: '90%', tx: '-8px', ty: '48px', rot: '22deg', size: 13, delay: '85ms', color: '#D4AF37' },
  { id: 13, left: '32%', top: '45%', tx: '-48px', ty: '-58px', rot: '-20deg', size: 9, delay: '130ms', color: '#F7CAC9' },
  { id: 14, left: '68%', top: '45%', tx: '52px', ty: '-62px', rot: '24deg', size: 10, delay: '120ms', color: '#F7CAC9' },
];

function CornerFlourish({ className }: { className: string }) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute text-[#C5A059]/70 ${className}`}
    >
      <path
        d="M2 26V10C2 5.58172 5.58172 2 10 2H26"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M6.5 18.5V11C6.5 8.51472 8.51472 6.5 11 6.5H18.5"
        stroke="#F7CAC9"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="10.5" cy="10.5" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function GiftingSection() {
  const [copied, setCopied] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [showBurst, setShowBurst] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);

  const handleCopyAccountNumber = async () => {
    const accountNumber = REGISTRY_ACCOUNT.accountNumber;
    let didCopy = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(accountNumber);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = accountNumber;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (didCopy) {
      if (copiedTimerRef.current) window.clearTimeout(copiedTimerRef.current);
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);

      setCopied(true);
      setBurstKey((prev) => prev + 1);
      setShowBurst(true);

      burstTimerRef.current = window.setTimeout(() => {
        setShowBurst(false);
      }, 1550);

      copiedTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2600);
    }
  };

  return (
    <section
      id="gifting"
      aria-labelledby="gifting-heading"
      className="py-20 sm:py-28 bg-white border-y border-[#C5A059]/15"
    >
      <div className="max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.16em] text-[#8F6F32]">
            Wedding Registry &amp; Blessings
          </p>
          <h2
            id="gifting-heading"
            className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#2B2520] tracking-tight"
          >
            Love &amp; Gifting
          </h2>
          <OrnamentalDivider className="mt-6" />
          <p className="mt-6 max-w-xl mx-auto text-sm sm:text-base leading-relaxed text-[#5E564F]">
            Your prayers, warmth, and presence on our special day mean everything to us. Should you wish to honor us with a monetary gift as we begin our home together, kindly use the account details below.
          </p>
        </motion.div>

        {/* Bespoke Metallic-Gold & Blush-Peach Keepsake Account Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 relative"
        >
          <div className="gold-card-breathe relative rounded-3xl border border-[#C5A059]/55 bg-gradient-to-br from-[#FFFDF9] via-[#FADADD]/30 to-[#F5E6C8]/45 p-2.5 sm:p-3.5 hover:-translate-y-1 active:-translate-y-0.5 transition-all duration-500">
            {/* Layered Metallic Gold Inner Editorial Frame */}
            <div className="relative rounded-[1.25rem] border border-[#C5A059]/40 bg-gradient-to-br from-white/95 via-[#FAF8F5]/95 to-[#FADADD]/25 px-6 py-8 sm:px-10 sm:py-10">
              {/* Clipped Decorative Gold & Peach Light Wash */}
              <div
                className="pointer-events-none absolute inset-0 rounded-[1.25rem] overflow-hidden"
                aria-hidden="true"
              >
                <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-gradient-to-br from-[#D4AF37]/15 via-[#FADADD]/25 to-transparent blur-2xl" />
                <div className="absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-gradient-to-tr from-[#FADADD]/35 via-[#C5A059]/12 to-transparent blur-2xl" />
              </div>

              {/* Delicate Metallic Gold Corner Flourishes */}
              <CornerFlourish className="top-3.5 left-3.5" />
              <CornerFlourish className="top-3.5 right-3.5 rotate-90" />
              <CornerFlourish className="bottom-3.5 right-3.5 rotate-180" />
              <CornerFlourish className="bottom-3.5 left-3.5 -rotate-90" />

              {/* Card Header */}
              <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#C5A059]/25">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#FADADD]/75 to-[#F4E1B9]/70 border border-[#C5A059]/45 text-[#8F6F32] shadow-sm shrink-0">
                    <Gift className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#8F6F32]">
                      Official Wedding Gift Account
                    </p>
                    <p className="font-editorial text-2xl sm:text-3xl font-medium text-[#2B2520]">
                      {REGISTRY_ACCOUNT.bankName}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-medium tracking-wide text-[#7D7268]">
                  Idowu &amp; Simbiat · 19.12.2026
                </span>
              </div>

              {/* Account Holder & Bank Details */}
              <dl className="relative mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <dt className="text-xs font-medium tracking-[0.12em] text-[#7D7268]">
                    Account Name
                  </dt>
                  <dd className="mt-1.5 text-base sm:text-lg font-semibold text-[#2B2520] tracking-wide">
                    {REGISTRY_ACCOUNT.accountName}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium tracking-[0.12em] text-[#7D7268]">
                    Bank Name
                  </dt>
                  <dd className="mt-1.5 text-base sm:text-lg font-semibold text-[#2B2520] tracking-wide">
                    {REGISTRY_ACCOUNT.bankName}
                  </dd>
                </div>
              </dl>

              {/* Ornamental Hairline Divider */}
              <div
                className="relative my-7 flex items-center gap-3"
                aria-hidden="true"
              >
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C5A059]/40 to-[#C5A059]/55" />
                <span className="text-xs text-[#C5A059]">✦</span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C5A059]/40 to-[#C5A059]/55" />
              </div>

              {/* Account Number + Celebratory Copy Button */}
              <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <span className="block text-xs font-medium tracking-[0.12em] text-[#7D7268]">
                    Account Number
                  </span>
                  <span className="mt-1 block font-editorial text-3xl sm:text-4xl font-semibold tracking-[0.14em] text-[#8F6F32] tabular-nums select-all">
                    {REGISTRY_ACCOUNT.accountNumber}
                  </span>
                </div>

                <div className="relative inline-flex justify-start sm:justify-end">
                  {/* Celebratory Burst of Floating / Twinkling Gold Four-Point Stars */}
                  {showBurst && (
                    <div
                      key={burstKey}
                      className="pointer-events-none absolute inset-0 z-20 overflow-visible"
                      aria-hidden="true"
                    >
                      {SPARKLE_PARTICLES.map((particle) => {
                        const style = {
                          left: particle.left,
                          top: particle.top,
                          animationDelay: particle.delay,
                          '--tx': particle.tx,
                          '--ty': particle.ty,
                          '--rot': particle.rot,
                        } as CSSProperties;

                        return (
                          <svg
                            key={particle.id}
                            width={particle.size}
                            height={particle.size}
                            viewBox="0 0 24 24"
                            fill="none"
                            style={style}
                            className="gold-sparkle-particle absolute drop-shadow-[0_0_6px_rgba(212,175,55,0.85)]"
                          >
                            <path
                              d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z"
                              fill={particle.color}
                            />
                          </svg>
                        );
                      })}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleCopyAccountNumber}
                    aria-live="polite"
                    className={`relative z-10 inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 ${
                      copied
                        ? 'bg-[#2B2520] text-[#FADADD] shadow-[0_0_24px_rgba(212,175,55,0.45)]'
                        : 'bg-gradient-to-r from-[#C5A059] via-[#D4AF37] to-[#B99246] hover:brightness-105 text-white shadow-[0_6px_20px_-6px_rgba(197,160,89,0.7)]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Copy Account Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

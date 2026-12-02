const YELLOWCROWN_WHATSAPP_URL =
  'https://wa.me/2347060845087?text=Hello%20YellowCrowN%2C%20I%20saw%20the%20wedding%20website%20you%20crafted%20for%20Idowu%20%26%20Simbiat%20and%20would%20love%20to%20inquire%20about%20building%20one.';

export function Footer() {
  return (
    <footer className="bg-white border-t border-[#C5A059]/25 py-14 sm:py-16 text-center">
      <div className="max-w-4xl mx-auto px-6">
        {/* Couple Closing Segment */}
        <div>
          <a
            href="#top"
            className="inline-block font-editorial text-3xl sm:text-4xl font-medium text-[#2B2520] hover:text-[#8F6F32] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-sm"
          >
            Idowu <span className="italic text-[#C5A059]">&amp;</span> Simbiat
          </a>

          <p className="mt-2.5 text-sm tracking-[0.12em] text-[#6E655D]">
            Idowu &amp; Simbiat • December 19th, 2026
          </p>

          <p className="mt-1 text-xs text-[#7D7268]">
            Arigidi Akoko, Ondo State, Nigeria
          </p>
        </div>

        {/* Dedicated Thin Horizontal Segment Divider */}
        <div
          className="border-t border-[#C5A059]/25 max-w-md mx-auto my-6"
          aria-hidden="true"
        />

        {/* Dedicated Developer Brand Signature Segment */}
        <div>
          <p className="text-xs sm:text-sm tracking-wide text-[#7D7268]">
            Crafted with Digital Excellence by{' '}
            <a
              href={YELLOWCROWN_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="yellowcrown-glow inline-block font-semibold tracking-wide text-[#D4A017] hover:text-[#E5A91A] hover:underline underline-offset-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4A017] focus-visible:ring-offset-2 rounded-sm"
            >
              YellowCrowN
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

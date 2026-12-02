import { Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { RSVP_CONTACTS } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.34 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.91-9.9 2.65 0 5.14 1.03 7.01 2.91a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.87-9.91 9.87Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export function RsvpSection() {
  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="py-20 sm:py-28 bg-[#FAF8F5]"
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.16em] text-[#8F6F32]">
            Kindly Respond · Guest Concierge
          </p>
          <h2
            id="rsvp-heading"
            className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#2B2520] tracking-tight"
          >
            RSVP &amp; Enquiries
          </h2>
          <OrnamentalDivider className="mt-6" />
          <p className="mt-5 text-sm sm:text-base text-[#5E564F] leading-relaxed">
            For attendance confirmation, directions, accommodation assistance, or celebration enquiries, please reach out directly to either of our wedding coordinators below.
          </p>
        </motion.div>

        {/* Two Sculpted Editorial RSVP Contact Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {RSVP_CONTACTS.map((contact, index) => (
            <motion.div
              key={contact.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between items-center text-center rounded-3xl border border-[#C5A059]/35 bg-gradient-to-br from-white via-[#FAF8F5] to-[#FADADD]/30 p-8 sm:p-9 shadow-[0_14px_38px_-18px_rgba(143,111,50,0.22)] hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#8F6F32]">
                  {contact.role}
                </p>
                <h3 className="mt-2.5 font-editorial text-3xl sm:text-4xl font-medium text-[#2B2520]">
                  {contact.name}
                </h3>
                <p className="mt-2 text-base font-medium text-[#5E564F] tabular-nums">
                  {contact.displayPhone}
                </p>
              </div>

              {/* Icon-Only Circular Action Buttons (Call & WhatsApp) */}
              <div className="mt-7 pt-6 w-full border-t border-[#C5A059]/20 flex items-center justify-center gap-5">
                <a
                  href={contact.telHref}
                  aria-label={`Call ${contact.name}`}
                  title={`Call ${contact.name}`}
                  className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-[#FFFDF9] to-[#F7EFE0] hover:from-[#C5A059] hover:to-[#B48E45] text-[#8F6F32] hover:text-white border border-[#C5A059]/50 hover:border-[#C5A059] shadow-sm hover:shadow-[0_8px_20px_-6px_rgba(197,160,89,0.6)] hover:scale-110 active:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${contact.name}`}
                  title={`WhatsApp ${contact.name}`}
                  className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-[#ECF8F2] to-[#E6F4EC] hover:from-[#1D8A5A] hover:to-[#166E47] text-[#17724B] hover:text-white border border-[#C5A059]/45 hover:border-[#1D8A5A] shadow-sm hover:shadow-[0_8px_20px_-6px_rgba(29,138,90,0.45)] hover:scale-110 active:scale-105 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

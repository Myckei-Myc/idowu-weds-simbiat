import { Calendar, CalendarPlus, Clock, ExternalLink, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import {
  COLOR_OF_THE_DAY,
  SCHEDULE_EVENTS,
  VENUE_DETAILS,
} from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

export function ScheduleSection() {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="py-20 sm:py-28 bg-white border-y border-[#C5A059]/15"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.16em] text-[#8F6F32]">
            Order of the Day · December 19th, 2026
          </p>
          <h2
            id="schedule-heading"
            className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#2B2520] tracking-tight"
          >
            Event Schedule &amp; Venue
          </h2>
          <OrnamentalDivider className="mt-6" />
        </motion.div>

        {/* Three Structured Event Cards */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {SCHEDULE_EVENTS.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative overflow-hidden flex flex-col justify-between bg-gradient-to-br from-white via-[#FAF8F5] to-[#FADADD]/25 border border-[#C5A059]/30 rounded-3xl p-7 sm:p-8 shadow-[0_12px_34px_-18px_rgba(143,111,50,0.18)] transition-all duration-300 hover:border-[#C5A059]/60 hover:-translate-y-0.5"
            >
              {/* Soft Peach top hairline bar */}
              <div
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FADADD] via-[#C5A059]/70 to-[#FADADD]"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-editorial text-3xl text-[#C5A059] font-normal">
                    {event.order}
                  </span>
                  <span className="text-xs font-medium text-[#8F6F32] tracking-wide">
                    {event.date}
                  </span>
                </div>

                <h3 className="mt-4 font-editorial text-3xl font-medium text-[#2B2520]">
                  {event.title}
                </h3>

                <div className="mt-4 pt-4 border-t border-[#C5A059]/20 space-y-2 text-sm text-[#4A423B]">
                  <div className="flex items-center gap-2.5">
                    <Clock
                      className="h-4 w-4 text-[#C5A059] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-[#2B2520]">
                      {event.time}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar
                      className="h-4 w-4 text-[#C5A059] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{event.date}</span>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#5E564F]">
                  {event.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F7CAC9]/60">
                <a
                  href={VENUE_DETAILS.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${event.title} venue on Google Maps`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#8F6F32] bg-white hover:bg-[#C5A059] hover:text-white border border-[#C5A059]/45 hover:border-[#C5A059] rounded-full transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 group/map"
                >
                  <MapPin
                    className="h-3.5 w-3.5 text-[#C5A059] group-hover/map:text-white shrink-0 transition-colors duration-150"
                    aria-hidden="true"
                  />
                  <span>View on Google Maps</span>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[#C5A059]/80 group-hover/map:text-white shrink-0 transition-colors duration-150"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* 1-Tap Add to Calendar Button Centered Directly Beneath Event Cards */}
        <div className="mt-9 flex justify-center">
          <a
            href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=The+Wedding+of+Idowu+%26+Simbiat&dates=20261219T090000Z/20261219T220000Z&details=Join+us+as+we+celebrate+Idowu+%26+Simbiat!+Church+Service:+10:00+AM+Prompt+%7C+Reception:+1:00+PM+Prompt+%7C+After+Party:+8:00+PM+Prompt.+Dress+Code:+Peach,+White+%26+Gold.&location=Hallelujah+Hotel,+Arigidi+Akoko,+Ondo+State,+Nigeria"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3 text-sm font-medium tracking-wide text-[#8F6F32] rounded-full border border-[#C5A059] bg-white/80 hover:bg-[#C5A059] hover:text-white shadow-sm hover:shadow-[0_10px_24px_-10px_rgba(197,160,89,0.55)] transition-all duration-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
          >
            <CalendarPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Add to Calendar</span>
          </a>
        </div>

        {/* Dress Code / Color of the Day Card (Centered Cleanly Below Events) */}
        <div className="mt-10 max-w-2xl mx-auto">
          <div className="flex flex-col justify-between bg-gradient-to-br from-white via-[#FAF8F5] to-[#FADADD]/25 border border-[#C5A059]/30 rounded-3xl p-7 sm:p-9 text-center shadow-[0_12px_34px_-18px_rgba(143,111,50,0.18)]">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8F6F32]">
                Dress Code · Color of the Day
              </p>
              <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-[#2B2520]">
                Peach, White &amp; Gold
              </h3>
              <p className="mt-2 max-w-lg mx-auto text-sm text-[#5E564F] leading-relaxed">
                We invite our guests to dress in refined shades of blush peach, crisp ivory white, and rich metallic gold.
              </p>
            </div>

            {/* Three Visual Color Swatches with Continuous Breathing Auras */}
            <div className="mt-7 grid grid-cols-3 gap-4 pt-5 border-t border-[#C5A059]/20">
              {COLOR_OF_THE_DAY.map((swatch) => {
                const breatheClass =
                  swatch.name === 'Peach'
                    ? 'swatch-breathe-peach'
                    : swatch.name === 'White'
                      ? 'swatch-breathe-white'
                      : 'swatch-breathe-gold';

                return (
                  <div
                    key={swatch.name}
                    className="group flex flex-col items-center text-center"
                  >
                    <span
                      tabIndex={0}
                      className={`h-12 w-12 rounded-full border-2 cursor-pointer transition-all duration-300 hover:scale-110 active:scale-110 focus-visible:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 ${swatch.borderClass} ${breatheClass}`}
                      style={{ backgroundColor: swatch.hex }}
                      role="img"
                      aria-label={`${swatch.name} color swatch`}
                    />
                    <span className="mt-2.5 text-sm font-medium text-[#2B2520]">
                      {swatch.name}
                    </span>
                    <span className="mt-0.5 text-[11px] text-[#6E655D] leading-tight">
                      {swatch.note}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

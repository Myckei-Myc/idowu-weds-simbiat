import { motion } from 'motion/react';
import { LOVE_STORY_PARAGRAPHS } from '../data/weddingData';
import { OrnamentalDivider } from './OrnamentalDivider';

const MILESTONES = [
  { date: 'Late 2013', note: 'Paths First Crossed' },
  { date: 'February 10, 2014', note: 'She Said Yes' },
  { date: 'December 19, 2026', note: 'Forever Begins' },
];

export function LoveStorySection() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative py-20 sm:py-28 bg-[#FAF8F5]"
    >
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.16em] text-[#8F6F32]">
            Chapter One · Since 2013
          </p>

          <h2
            id="story-heading"
            className="mt-3 font-editorial text-4xl sm:text-5xl font-medium text-[#2B2520] tracking-tight"
          >
            Our Love Story
          </h2>

          <OrnamentalDivider className="mt-7 mb-10" />

          {/* Open Editorial Two-Paragraph Story Directly on Page Canvas */}
          <div className="space-y-6">
            {LOVE_STORY_PARAGRAPHS.map((paragraph, index) => (
              <p
                key={index}
                className="font-editorial text-lg sm:text-[1.4rem] leading-relaxed text-[#352E28] font-normal"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <OrnamentalDivider className="mt-10 mb-10" />

          {/* Unboxed Milestone Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4">
            {MILESTONES.map((milestone) => (
              <div key={milestone.date} className="flex flex-col items-center">
                <span className="font-editorial text-xl sm:text-2xl text-[#8F6F32] font-medium">
                  {milestone.date}
                </span>
                <span className="mt-1 text-xs sm:text-sm text-[#6E655D]">
                  {milestone.note}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

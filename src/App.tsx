/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Footer } from './components/Footer';
import { GiftingSection } from './components/GiftingSection';
import { HeroSection } from './components/HeroSection';
import { LoveStorySection } from './components/LoveStorySection';
import { Navbar } from './components/Navbar';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { RsvpSection } from './components/RsvpSection';
import { ScheduleSection } from './components/ScheduleSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-[#2B2520]">
        <Navbar />
        <main>
          <HeroSection />
          <LoveStorySection />
          <ScheduleSection />
          <PhotoGallerySection />
          <GiftingSection />
          <RsvpSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

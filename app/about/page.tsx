"use client";

import { motion } from "framer-motion";
import ImageCarousel from "@/components/ImageCarousel";
import { CORE_VALUES, CAROUSEL_IMAGES } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";

// Hero carousel: same image repeated so it swipes through until you add more images
const ABOUT_HERO_IMAGES = [
  { src: "/images/hero.png", alt: "The Dialogue Society" },
  { src: "/images/hero.png", alt: "The Dialogue Society" },
  { src: "/images/hero.png", alt: "The Dialogue Society" },
];

export default function AboutPage() {
  // Filter out empty carousel images for the content carousel below
  const validImages = CAROUSEL_IMAGES.filter(img => img.src !== "");
  
  return (
    <>
      {/* Hero: carousel with "About Us" in white on top */}
      <section className="relative min-h-[55vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageCarousel
            images={ABOUT_HERO_IMAGES}
            showPlaceholders={false}
            interval={4500}
            hero
          />
        </div>
        {/* Dark overlay for white text */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 via-primary-900/60 to-primary-900/40 z-[1]" />
        <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl text-white text-center drop-shadow-lg"
          >
            About Us
          </motion.h1>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={staggerContainer}
            >
              <motion.h2
                variants={staggerItem}
                className="font-serif text-4xl text-ink mb-6"
              >
                Our Mission
              </motion.h2>
              <motion.div
                variants={staggerItem}
                className="space-y-4 font-sans text-muted leading-relaxed"
              >
                <p>
                  At The Dialogue Society, our vision is to be a leading platform
                  for civil discourse at UT Dallas. We empower students through
                  thoughtful discussions, diverse perspectives, and respectful
                  debate to drive positive change on campus and beyond.
                </p>
                <p>
                  We create spaces where curiosity is celebrated, where
                  disagreement is approached with respect, and where every voice
                  is valued. Through our events and community initiatives, we aim
                  to develop the next generation of thoughtful leaders.
                </p>
              </motion.div>
            </motion.div>

            {/* Mission Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              variants={fadeInUp}
              className="bg-white rounded-2xl p-8 shadow-card"
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-ink mb-2">Our Goal</h3>
                    <p className="font-sans text-sm text-muted">
                      Foster an environment where students engage in meaningful
                      discourse on important issues.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-coral/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-coral" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-ink mb-2">Our Vision</h3>
                    <p className="font-sans text-sm text-muted">
                      Build a campus culture that values listening, understanding,
                      and constructive dialogue.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-ink mb-2">Our Approach</h3>
                    <p className="font-sans text-sm text-muted">
                      Create structured, welcoming spaces for open discussion on
                      diverse topics.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-ink mb-4">
              Core Values
            </h2>
            <p className="font-sans text-lg text-muted max-w-2xl mx-auto">
              The principles that guide our community and conversations
            </p>
            <div className="w-24 h-1 bg-coral mx-auto mt-6" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {CORE_VALUES.map((value, index) => (
              <motion.div
                key={value.title}
                variants={staggerItem}
                className="bg-offwhite rounded-xl p-6 hover:bg-primary-50 transition-all duration-300 hover:shadow-card group"
              >
                <div className="w-10 h-10 bg-primary-200 text-ink rounded-lg flex items-center justify-center mb-4 font-serif text-lg">
                  {index + 1}
                </div>
                <h3 className="font-serif text-xl text-ink mb-3 group-hover:text-primary-500 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="font-sans text-sm text-muted leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-primary-100 text-ink">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-4">Our Pillars</h2>
            <p className="font-sans text-lg text-muted max-w-2xl mx-auto">
              Our work is organized around three core pillars that drive meaningful impact.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                title: "Discussion",
                description:
                  "Weekly dialogues on contemporary issues spanning politics, ethics, technology, and culture. Everyone's perspective is valued.",
              },
              {
                title: "Community",
                description:
                  "Building lasting connections among students who share a passion for thoughtful discourse and intellectual growth.",
              },
              {
                title: "Development",
                description:
                  "Cultivating critical thinking, public speaking, and leadership skills through active participation and engagement.",
              },
            ].map((pillar) => (
              <motion.div
                key={pillar.title}
                variants={staggerItem}
                className="bg-primary-200/50 backdrop-blur-sm rounded-xl p-8 hover:bg-primary-200 transition-all duration-300"
              >
                <h3 className="font-serif text-2xl mb-4 text-ink">{pillar.title}</h3>
                <p className="font-sans text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

"use client";

import { motion } from "framer-motion";
import { EXTERNAL_LINKS } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";

const whyJoinCards = [
  {
    title: "Critical Thinking Development",
    description: "Sharpen your analytical skills through debates, seminars, and structured discussions on complex topics that matter.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Networking & Community",
    description: "Connect with intellectually curious students, faculty, and guest speakers who share your passion for meaningful conversation.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    title: "Leadership & Communication",
    description: "Develop public speaking, active listening, and facilitation skills that will serve you throughout your academic and professional career.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
      </svg>
    ),
  },
  {
    title: "Diverse Perspectives",
    description: "Engage with viewpoints different from your own in a respectful environment where productive disagreement leads to growth.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function MembershipPage() {
  return (
    <>
      {/* Hero Section - SSB Style */}
      <section className="min-h-screen flex items-center justify-center bg-primary-100 relative overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        <div className="max-w-4xl mx-auto px-6 py-24 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            {/* Badge */}
            <motion.div
              variants={staggerItem}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-200/30 rounded-full mb-8"
            >
              <svg className="w-5 h-5 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="font-sans text-sm text-muted">
                Join 100+ members making an impact
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              variants={staggerItem}
              className="font-serif text-5xl md:text-6xl lg:text-7xl mb-6 text-ink"
            >
              <span>Become Part of the</span>
              <br />
              <span>Dialogue Society</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg md:text-xl text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Join The Dialogue Society and gain access to exclusive opportunities,
              professional development, and a community of like-minded changemakers.
            </motion.p>

            {/* CTA Button */}
            <motion.div variants={staggerItem}>
            <a
              href={EXTERNAL_LINKS.form}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-200 text-ink font-sans font-semibold rounded-full hover:bg-primary-300 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
            >
              Join Us
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Why Join Section - SSB Style with cards */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-ink mb-4">
              Why Join the Dialogue Society?
            </h2>
            <p className="font-sans text-lg text-muted max-w-2xl mx-auto">
              Membership opens doors to experiences that will shape your perspective and create lasting impact.
            </p>
          </motion.div>

          {/* Cards Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {whyJoinCards.map((card) => (
              <motion.div
                key={card.title}
                variants={staggerItem}
                className="bg-white rounded-xl p-6 text-ink hover:shadow-card-hover transition-all duration-300 group border border-primary-200"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors duration-300 text-ink">
                  <span>{card.icon}</span>
                </div>
                
                {/* Title */}
                <h3 className="font-serif text-xl mb-3">{card.title}</h3>
                
                {/* Description */}
                <p className="font-sans text-sm text-muted leading-relaxed">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How to Join Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl text-ink mb-4">How to Join</h2>
            <div className="w-24 h-1 bg-coral mx-auto" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto"
          >
            {[
              {
                step: "01",
                title: "Attend an Event",
                description: "Come to one of our events to experience our community firsthand.",
              },
              {
                step: "02",
                title: "Connect With Us",
                description: "Join our GroupMe and follow us on Instagram to stay in the loop.",
              },
              {
                step: "03",
                title: "Get Involved",
                description: "Participate actively and become part of our dialogue community.",
              },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={staggerItem}
                className="text-center"
              >
                <span className="font-serif text-6xl text-muted block mb-4">
                  {item.step}
                </span>
                <h3 className="font-serif text-2xl text-ink mb-3">{item.title}</h3>
                <p className="font-sans text-muted">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-24 bg-primary-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            <motion.h2
              variants={staggerItem}
              className="font-serif text-4xl md:text-5xl text-ink mb-6"
            >
              Ready to Join?
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg text-muted mb-10 max-w-2xl mx-auto"
            >
              Take the first step and become part of a community that values
              thoughtful discourse and intellectual growth.
            </motion.p>
            <motion.div
              variants={staggerItem}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href={EXTERNAL_LINKS.form}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 font-sans font-medium bg-primary-200 text-ink rounded-full hover:bg-primary-300 transition-all duration-300 shadow-lg"
              >
                Join Now
              </a>
              <a
                href={EXTERNAL_LINKS.groupme}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 font-sans font-medium border-2 border-ink text-ink rounded-full hover:bg-primary-100 transition-all duration-300"
              >
                Join GroupMe
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInUp, revealUp, staggerContainer, staggerItem, staggerRevealUp, staggerRevealItem, viewportConfig } from "@/lib/animations";
import { EXTERNAL_LINKS } from "@/lib/constants";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src="/images/hero.png"
            alt="The Dialogue Society team"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient overlay - dark for white text */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/85 via-primary-900/60 to-primary-900/40" />
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.div variants={staggerItem} className="mb-6">
              <Image
                src="/images/logo.png"
                alt="The Dialogue Society Logo"
                width={80}
                height={80}
              />
            </motion.div>

            <motion.h1
              variants={staggerItem}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight"
            >
              The Dialogue Society
            </motion.h1>

            <motion.p
              variants={staggerItem}
              className="font-sans text-lg md:text-xl text-white/90 mb-8 leading-relaxed"
            >
              Fostering civil discourse and intellectual curiosity at the
              University of Texas at Dallas. Where every voice matters and ideas
              come together.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href={EXTERNAL_LINKS.form}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 font-sans font-medium bg-white text-primary-900 hover:bg-primary-100 rounded-lg transition-all duration-300 text-center shadow-lg hover:shadow-xl"
              >
                Attend an Event
              </a>
              <Link
                href="/about"
                className="inline-block px-8 py-4 font-sans font-medium border-2 border-white/80 text-white hover:bg-white/10 rounded-lg transition-all duration-300 text-center"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
          >
            <motion.div className="w-1.5 h-3 bg-white/80 rounded-full mt-2" />
          </motion.div>
        </motion.div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerRevealUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { number: "100+", label: "Active Members" },
              { number: "20+", label: "Events Per Year" },
              { number: "50+", label: "Topics Discussed" },
              { number: "5+", label: "Years at UTD" },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                variants={staggerRevealItem}
                className="text-center p-6 rounded-xl bg-primary-50 hover:bg-primary-100 transition-colors duration-300"
              >
                <span className="block font-serif text-4xl md:text-5xl text-primary-500 mb-2">
                  {stat.number}
                </span>
                <span className="font-sans text-sm text-muted">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={revealUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-ink mb-4">
              What We Do
            </h2>
            <p className="font-sans text-lg text-muted max-w-2xl mx-auto">
              We create spaces for meaningful conversations that challenge, inspire, and connect.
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
                title: "Host Dialogues",
                description: "Weekly discussions on pressing topics in society, politics, ethics, and culture. Everyone has a voice.",
              },
              {
                title: "Build Community",
                description: "Connect with like-minded students who value thoughtful discourse and intellectual exploration.",
              },
              {
                title: "Develop Skills",
                description: "Enhance your communication, critical thinking, and leadership abilities through active participation.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={staggerRevealItem}
                className="bg-white rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="font-serif text-2xl text-ink mb-3">{item.title}</h3>
                <p className="font-sans text-muted leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-300">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            <motion.h2
              variants={staggerItem}
              className="font-sans text-4xl md:text-5xl text-ink mb-6 font-semibold"
            >
              Ready to Join the Conversation?
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg text-muted mb-10 max-w-2xl mx-auto"
            >
              We welcome students from all backgrounds, majors, and perspectives. The only requirement is a willingness to engage thoughtfully.
            </motion.p>
            <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={EXTERNAL_LINKS.form}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 font-sans font-medium bg-primary-200 text-ink hover:bg-primary-300 rounded-lg transition-all duration-300 shadow-lg"
              >
                Attend Your First Event
              </a>
              <a
                href={EXTERNAL_LINKS.groupme}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 font-sans font-medium border-2 border-ink text-ink hover:bg-primary-100 rounded-lg transition-all duration-300"
              >
                Join Our GroupMe
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

"use client";

import { motion } from "framer-motion";
import { TEAM_MEMBERS } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";

export default function TeamPage() {
  return (
    <>
      {/* Executive Board Section - Dark background like SSB */}
      <section className="py-24 bg-primary-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header - Left aligned like SSB screenshot */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="mb-16"
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-ink">
              Executive Board
            </h1>
          </motion.div>

          {/* Team Grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {TEAM_MEMBERS.map((member) => (
              <motion.div
                key={member.name + member.role}
                variants={staggerItem}
                className="group"
              >
                <div className="overflow-hidden rounded-xl">
                  {/* Image */}
                  <div className="aspect-[4/5] relative overflow-hidden">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      // Placeholder
                      <div className="w-full h-full bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 flex items-center justify-center">
                        <div className="text-center text-ink">
                          <svg
                            className="w-20 h-20 mx-auto mb-2 opacity-50"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                          </svg>
                          <p className="font-sans text-sm">Photo</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="pt-4">
                    <h3 className="font-serif text-xl text-ink group-hover:text-primary-500 transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="font-sans text-sm text-muted mt-1">
                      {member.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Join the Team Section */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="bg-white rounded-2xl p-8 md:p-12 shadow-card text-center"
          >
            <h2 className="font-serif text-3xl md:text-4xl text-ink mb-4">
              Join Our Team
            </h2>
            <p className="font-sans text-muted mb-8 max-w-lg mx-auto leading-relaxed">
              Interested in taking on a leadership role within The Dialogue
              Society? We&apos;re always looking for passionate individuals who want
              to help build our community.
            </p>
            <a
              href="/membership"
              className="inline-block px-8 py-4 font-sans font-medium bg-primary-200 text-ink rounded-full hover:bg-primary-300 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Become a Member First
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}

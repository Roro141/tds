"use client";

import { motion } from "framer-motion";
import { EXTERNAL_LINKS } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";

const sponsorshipTiers = [
  {
    name: "Supporter",
    price: "TBD",
    featured: false,
    benefits: [
      "Logo featured on website",
      "Social media shoutout",
      "1 event representative",
      "Mention at sponsored event",
    ],
  },
  {
    name: "Partner",
    price: "TBD",
    featured: true,
    benefits: [
      "Everything in Supporter",
      "Logo on all event materials",
      "Speaking opportunity at event",
      "2 event representatives",
      "Featured in newsletter",
      "Priority booth placement",
    ],
  },
  {
    name: "Patron",
    price: "TBD",
    featured: false,
    benefits: [
      "Everything in Partner",
      "Exclusive networking session",
      "Co-branded signature event",
      "4 event representatives",
      "Quarterly impact reports",
      "Advisory board invitation",
    ],
  },
];

export default function SponsorshipPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-24 bg-primary-100 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-64 h-64 border border-white rounded-full" />
          <div className="absolute bottom-20 left-20 w-48 h-48 border border-coral rounded-full" />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            <motion.span
              variants={staggerItem}
              className="font-sans text-sm tracking-[0.2em] text-primary-300 uppercase mb-4 block"
            >
              Partner With Us
            </motion.span>
            <motion.h1
              variants={staggerItem}
              className="font-serif text-5xl md:text-6xl lg:text-7xl text-ink mb-6"
            >
              Sponsorship
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg md:text-xl text-muted max-w-2xl mx-auto leading-relaxed"
            >
              Support the next generation of thoughtful leaders and help us expand
              our mission of fostering civil discourse at UT Dallas.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Why Sponsor Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="text-center"
          >
            <h2 className="font-serif text-4xl text-ink mb-8">
              Why Partner With The Dialogue Society?
            </h2>
            <div className="space-y-6 font-sans text-muted leading-relaxed text-left">
              <p>
                In an age of increasing polarization, The Dialogue Society stands
                as a beacon for thoughtful exchange. By sponsoring our organization,
                you&apos;re investing in a community that values reason, respect, and
                the pursuit of understanding.
              </p>
              <p>
                Your support enables us to host more events, bring in distinguished
                speakers, and expand our reach across the UT Dallas campus. In
                return, you&apos;ll gain visibility among an engaged audience of
                future leaders who value substance and civil discourse.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-ink mb-4">
              Sponsorship Tiers
            </h2>
            <p className="font-sans text-muted max-w-2xl mx-auto">
              Choose the level of partnership that aligns with your goals
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 items-start"
          >
            {sponsorshipTiers.map((tier) => (
              <motion.div
                key={tier.name}
                variants={staggerItem}
                className={`relative rounded-2xl overflow-hidden ${
                  tier.featured
                    ? "bg-primary-200 shadow-2xl md:scale-105 z-10 border-2 border-primary-300"
                    : "bg-white shadow-card"
                }`}
              >
                {tier.featured && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-coral via-primary-300 to-coral" />
                )}
                
                <div className="p-8">
                  {tier.featured && (
                    <span className="inline-block px-4 py-1 bg-coral text-ink text-xs font-sans font-semibold tracking-wider uppercase rounded-full mb-4">
                      Most Popular
                    </span>
                  )}
                  
                  <h3 className="font-serif text-3xl mb-2 text-ink">
                    {tier.name}
                  </h3>
                  
                  <p className={`font-serif text-4xl mb-8 ${tier.featured ? "text-primary-300" : "text-primary-500"}`}>
                    {tier.price}
                  </p>
                  
                  <ul className="space-y-4 mb-8">
                    {tier.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3">
                        <svg
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                            tier.featured ? "text-coral" : "text-primary-500"
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="font-sans text-sm text-muted">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                  
                  <a
                    href={`mailto:${EXTERNAL_LINKS.email}?subject=${tier.name} Sponsorship Inquiry`}
                    className={`block w-full py-4 text-center font-sans font-semibold rounded-full transition-all duration-300 ${
                      "bg-primary-200 text-ink hover:bg-primary-300"
                    }`}
                  >
                    Get Started
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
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
              Ready to Make an Impact?
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg text-muted mb-10 max-w-2xl mx-auto"
            >
              We&apos;d love to discuss how a partnership can benefit both our
              organization and yours. Let&apos;s start the conversation.
            </motion.p>
            <motion.a
              variants={staggerItem}
              href={`mailto:${EXTERNAL_LINKS.email}?subject=Sponsorship Inquiry`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary-200 text-ink font-sans font-semibold rounded-full hover:bg-primary-300 transition-all duration-300 shadow-lg"
            >
              Contact Us for Sponsorship
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
}

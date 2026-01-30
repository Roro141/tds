"use client";

import { motion } from "framer-motion";
import { EXTERNAL_LINKS } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";

export default function EventsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 bg-primary-100">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            <motion.span
              variants={staggerItem}
              className="font-sans text-sm tracking-[0.2em] text-muted uppercase mb-4 block"
            >
              Join the Conversation
            </motion.span>
            <motion.h1
              variants={staggerItem}
              className="font-serif text-5xl md:text-6xl text-ink mb-4"
            >
              Events
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg text-muted max-w-2xl mx-auto"
            >
              Our events bring together curious minds to explore ideas, challenge
              assumptions, and build understanding.
            </motion.p>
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
            <h2 className="font-serif text-4xl text-ink mb-4">How to Get Involved</h2>
            <div className="w-24 h-1 bg-primary-300 mx-auto" />
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-4 gap-6"
          >
            {[
              { step: "01", title: "Sign Up", description: "Complete our event form to get started" },
              { step: "02", title: "Join GroupMe", description: "Stay updated with our community" },
              { step: "03", title: "Follow Us", description: "Connect on Instagram for highlights" },
              { step: "04", title: "Show Up", description: "Come ready to engage and learn" },
            ].map((item) => (
              <motion.div
                key={item.step}
                variants={staggerItem}
                className="bg-offwhite rounded-xl p-6 text-center hover:shadow-card transition-all duration-300"
              >
                <span className="font-serif text-4xl text-primary-500 block mb-4">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl text-ink mb-2">{item.title}</h3>
                <p className="font-sans text-sm text-muted">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Event Types Section */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl text-ink mb-4">What to Expect</h2>
            <p className="font-sans text-muted max-w-2xl mx-auto">
              We host a variety of events designed to foster meaningful dialogue
            </p>
            <div className="w-24 h-1 bg-coral mx-auto mt-6" />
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
                title: "Panel Discussions",
                description:
                  "Hear from experts and thought leaders as they share diverse perspectives on pressing topics.",
                color: "primary-300",
              },
              {
                title: "Open Forums",
                description:
                  "Participate in structured dialogues where every voice matters and respectful debate is encouraged.",
                color: "coral",
              },
              {
                title: "Networking Events",
                description:
                  "Connect with fellow students who share your passion for meaningful conversation and growth.",
                color: "primary-500",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                className="bg-white rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="w-16 h-1 mb-6"
                  style={{
                    backgroundColor:
                      item.color === "primary-300"
                        ? "#A5B8D0"
                        : item.color === "coral"
                        ? "#E8706E"
                        : "#617394",
                  }}
                />
                <h3 className="font-serif text-2xl text-ink mb-4">{item.title}</h3>
                <p className="font-sans text-muted leading-relaxed">
                  {item.description}
                </p>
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
              className="font-serif text-4xl md:text-5xl text-ink mb-6"
            >
              Stay Connected
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg text-muted mb-12 max-w-2xl mx-auto"
            >
              Never miss an event. Join our community channels to receive updates
              and connect with other members.
            </motion.p>

            <motion.div
              variants={staggerItem}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href={EXTERNAL_LINKS.form}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-200 text-ink font-sans font-medium rounded-lg hover:bg-primary-300 transition-all duration-300 shadow-lg"
              >
                <span>Attend an Event</span>
              </a>
              <a
                href={EXTERNAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-ink text-ink font-sans font-medium rounded-lg hover:bg-primary-100 transition-all duration-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
                <span>Follow on Instagram</span>
              </a>
              <a
                href={EXTERNAL_LINKS.groupme}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-ink text-ink font-sans font-medium rounded-lg hover:bg-primary-100 transition-all duration-300"
              >
                <span>Join GroupMe</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

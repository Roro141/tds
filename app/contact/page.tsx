"use client";

import { motion } from "framer-motion";
import { EXTERNAL_LINKS } from "@/lib/constants";
import {
  fadeInUp,
  staggerContainer,
  staggerItem,
  viewportConfig,
} from "@/lib/animations";

const contactMethods = [
  {
    title: "Email",
    description: "Reach out for inquiries, partnerships, or questions",
    value: EXTERNAL_LINKS.email,
    href: `mailto:${EXTERNAL_LINKS.email}`,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Instagram",
    description: "Follow us for updates, highlights, and community moments",
    value: "@tds_utd",
    href: EXTERNAL_LINKS.instagram,
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    title: "GroupMe",
    description: "Join our community for real-time updates and discussions",
    value: "Join the Group",
    href: EXTERNAL_LINKS.groupme,
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
      </svg>
    ),
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
          >
            <motion.span
              variants={staggerItem}
              className="font-sans text-sm tracking-[0.2em] text-primary-500 uppercase mb-4 block"
            >
              Get in Touch
            </motion.span>
            <motion.h1
              variants={staggerItem}
              className="font-serif text-5xl md:text-6xl text-ink mb-4"
            >
              Contact Us
            </motion.h1>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg text-muted max-w-2xl mx-auto"
            >
              Whether you have a question, want to collaborate, or simply want to
              learn more about The Dialogue Society, we&apos;d love to hear from you.
            </motion.p>
            <motion.div
              variants={staggerItem}
              className="w-24 h-1 bg-primary-300 mx-auto mt-8"
            />
          </motion.div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-24 bg-offwhite">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8"
          >
            {contactMethods.map((method) => (
              <motion.a
                key={method.title}
                href={method.href}
                target={method.href.startsWith("mailto") ? undefined : "_blank"}
                rel={method.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                variants={staggerItem}
                className="group bg-white rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors duration-300 text-primary-500">
                  {method.icon}
                </div>
                <h3 className="font-serif text-2xl text-ink mb-2 group-hover:text-primary-500 transition-colors duration-300">
                  {method.title}
                </h3>
                <p className="font-sans text-sm text-muted mb-4">
                  {method.description}
                </p>
                <span className="font-sans text-primary-500 font-medium">
                  {method.value}
                </span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            variants={fadeInUp}
            className="bg-primary-50 rounded-2xl p-8 md:p-12 text-center"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary-200 flex items-center justify-center text-ink">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h2 className="font-serif text-3xl text-ink mb-4">
              Find Us on Campus
            </h2>
            <p className="font-sans text-muted mb-2">
              The Dialogue Society at
            </p>
            <p className="font-serif text-2xl text-primary-500 mb-4">
              The University of Texas at Dallas
            </p>
            <p className="font-sans text-muted">
              800 W Campbell Rd, Richardson, TX 75080
            </p>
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
              Let&apos;s Start a Conversation
            </motion.h2>
            <motion.p
              variants={staggerItem}
              className="font-sans text-lg text-muted mb-10 max-w-2xl mx-auto"
            >
              The best dialogues begin with a simple hello. Reach out through any
              of our channels and become part of the conversation.
            </motion.p>
            <motion.a
              variants={staggerItem}
              href={EXTERNAL_LINKS.form}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-primary-200 text-ink font-sans font-medium rounded-lg hover:bg-primary-300 transition-all duration-300 shadow-lg"
            >
              Attend an Event
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
}

"use client";

import { motion } from "framer-motion";
import { artist, contact, bookingCategories } from "@/data/artist";

export function Booking() {
  return (
    <section id="contact" className="py-24 md:py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Heading & Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm text-foreground-subtle uppercase tracking-[0.2em] font-medium">
              Bookings & Inquiries
            </span>

            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Book
              <br />
              <span className="text-foreground-muted">{artist.name}</span>
            </h2>

            <p className="mt-8 text-lg text-foreground-muted max-w-md">
              Available for festivals, concerts, clubs, K-pop events, brand partnerships,
              and private events worldwide.
            </p>

            {/* Categories */}
            <div className="mt-12">
              <h3 className="text-sm text-foreground-subtle uppercase tracking-wider mb-6">
                Available For
              </h3>
              <div className="flex flex-wrap gap-3">
                {bookingCategories.map((category) => (
                  <span
                    key={category}
                    className="px-4 py-2 border border-border text-sm text-foreground-muted"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:pt-8"
          >
            {/* Booking */}
            <div className="pb-10 border-b border-border-subtle">
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                Booking
              </h3>
              <a
                href={`mailto:${contact.bookingEmail}`}
                className="text-lg md:text-xl text-foreground-muted hover:text-foreground transition-colors break-all"
              >
                {contact.bookingEmail}
              </a>
            </div>

            {/* Press (if available) */}
            {contact.pressEmail && (
              <div className="py-10 border-b border-border-subtle">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                  Press
                </h3>
                <a
                  href={`mailto:${contact.pressEmail}`}
                  className="text-lg md:text-xl text-foreground-muted hover:text-foreground transition-colors break-all"
                >
                  {contact.pressEmail}
                </a>
              </div>
            )}

            {/* Management (if available) */}
            {contact.managementEmail && (
              <div className="py-10 border-b border-border-subtle">
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
                  Management
                </h3>
                <a
                  href={`mailto:${contact.managementEmail}`}
                  className="text-lg md:text-xl text-foreground-muted hover:text-foreground transition-colors break-all"
                >
                  {contact.managementEmail}
                </a>
              </div>
            )}

            {/* Location */}
            <div className="pt-10">
              <h3 className="text-sm text-foreground-subtle uppercase tracking-wider mb-3">
                Location
              </h3>
              <p className="text-lg font-medium">{artist.location}</p>
              <p className="text-foreground-muted">{artist.availability}</p>
            </div>

            {/* Primary CTA */}
            <div className="mt-12">
              <a
                href={`mailto:${contact.bookingEmail}?subject=Booking Inquiry for ${artist.name}`}
                className="inline-block px-10 py-4 bg-foreground text-background text-base font-medium uppercase tracking-wider hover:bg-foreground/90 transition-all duration-200"
              >
                Send Booking Inquiry
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

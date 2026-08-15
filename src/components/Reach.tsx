"use client";

import { motion } from "framer-motion";
import { reach } from "@/data/artist";

export function Reach() {
  return (
    <section id="reach" className="py-24 md:py-32 lg:py-40 bg-background-elevated overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-sm text-foreground-subtle uppercase tracking-[0.2em] font-medium">
            Creator + DJ
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Reach
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-8 lg:gap-16">
          {/* Followers */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="block text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold tracking-tighter leading-none"
              >
                {reach.followers}
              </motion.span>
              <p className="text-lg md:text-xl text-foreground-muted uppercase tracking-wider">
                {reach.followersLabel}
              </p>
            </div>
          </motion.div>

          {/* Views */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="block text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-bold tracking-tighter leading-none"
              >
                {reach.views}
              </motion.span>
              <p className="text-lg md:text-xl text-foreground-muted uppercase tracking-wider">
                {reach.viewsLabel}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Context Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-sm text-foreground-subtle max-w-xl"
        >
          Cross-platform audience across Instagram, TikTok, YouTube, and other social platforms.
          Every show produces content. Every piece of content reaches a global audience.
        </motion.p>
      </div>
    </section>
  );
}

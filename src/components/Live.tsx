"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { performances } from "@/data/artist";

export function Live() {
  const featuredPerformances = performances.filter((p) => p.featured);
  const hasPerformances = performances.length > 0;

  if (!hasPerformances) {
    return null;
  }

  return (
    <section id="live" className="py-24 md:py-32 lg:py-40">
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
            Selected
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Live
          </h2>
        </motion.div>

        {/* Featured Performances */}
        <div className="space-y-16 md:space-y-24">
          {featuredPerformances.map((performance, index) => (
            <motion.article
              key={performance.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group"
            >
              <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
                {/* Image */}
                <div className="relative aspect-[4/3] md:aspect-[3/2] bg-background-elevated overflow-hidden">
                  {performance.image ? (
                    <Image
                      src={performance.image}
                      alt={`${performance.event} at ${performance.location}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    // Placeholder
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-6xl md:text-7xl font-bold text-foreground/5">
                          {performance.year}
                        </div>
                        <p className="mt-2 text-xs text-foreground-subtle uppercase tracking-wider">
                          Photo coming soon
                        </p>
                      </div>
                    </div>
                  )}
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Info */}
                <div className={index % 2 === 1 ? "md:order-first" : ""}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-sm text-foreground-subtle uppercase tracking-wider">
                      <span>{performance.year}</span>
                      <span className="w-8 h-px bg-border" />
                      <span>{performance.country}</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                      {performance.event}
                    </h3>

                    {performance.venue && (
                      <p className="text-xl md:text-2xl text-foreground-muted">
                        {performance.venue}
                      </p>
                    )}

                    <p className="text-lg text-foreground-subtle">
                      {performance.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* All Performances List (if more than featured) */}
        {performances.length > featuredPerformances.length && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-24 md:mt-32 pt-16 border-t border-border-subtle"
          >
            <h3 className="text-sm text-foreground-subtle uppercase tracking-[0.2em] font-medium mb-8">
              All Performances
            </h3>
            <div className="space-y-0">
              {performances.map((performance) => (
                <div
                  key={performance.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between py-5 border-b border-border-subtle group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <span className="text-sm text-foreground-subtle uppercase tracking-wider min-w-[80px]">
                      {performance.year}
                    </span>
                    <span className="font-medium text-lg group-hover:text-foreground-muted transition-colors">
                      {performance.event}
                    </span>
                  </div>
                  <span className="text-foreground-subtle mt-1 sm:mt-0">
                    {performance.location}, {performance.country}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

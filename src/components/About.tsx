"use client";

import { motion } from "framer-motion";
// import Image from "next/image"; // TODO: Uncomment when press photo is available
import { artist } from "@/data/artist";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 lg:py-40 bg-background-elevated">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] lg:aspect-[4/5] bg-background overflow-hidden">
              {/* TODO: Replace with actual press photo */}
              {/*
              <Image
                src="/images/press/about-photo.jpg"
                alt="JadenIsBored"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              */}
              {/* Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-background to-background-elevated">
                <div className="text-center">
                  <div className="text-8xl lg:text-9xl font-bold text-foreground/5">
                    J
                  </div>
                  <p className="mt-4 text-xs text-foreground-subtle uppercase tracking-wider">
                    Press photo
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-border -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:py-8"
          >
            <span className="text-sm text-foreground-subtle uppercase tracking-[0.2em] font-medium">
              About
            </span>

            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-tight">
              Built for the Stage and the Feed
            </h2>

            <div className="mt-8 space-y-6 text-lg text-foreground-muted leading-relaxed">
              <p>{artist.bio}</p>
            </div>

            {/* Quick Facts */}
            <div className="mt-12 pt-8 border-t border-border-subtle">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <span className="text-sm text-foreground-subtle uppercase tracking-wider">
                    Based In
                  </span>
                  <p className="mt-2 text-lg font-medium">{artist.location}</p>
                </div>
                <div>
                  <span className="text-sm text-foreground-subtle uppercase tracking-wider">
                    Available
                  </span>
                  <p className="mt-2 text-lg font-medium">Worldwide</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

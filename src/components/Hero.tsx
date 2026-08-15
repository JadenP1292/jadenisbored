"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { artist, heroMedia, contact } from "@/data/artist";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Media */}
      <div className="absolute inset-0">
        {heroMedia.type === "video" ? (
          <>
            {/* Video Background */}
            <video
              autoPlay
              muted
              loop
              playsInline
              // poster={heroMedia.videoPoster}
              className="absolute inset-0 w-full h-full object-cover"
            >
              {/* <source src={heroMedia.videoSrc} type="video/mp4" /> */}
            </video>
          </>
        ) : (
          <>
            {/* Image Background - Placeholder gradient until real image is added */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-background-elevated to-background" />
            {/* Uncomment when hero image is available:
            <Image
              src={heroMedia.imageSrc}
              alt={heroMedia.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            */}
          </>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Artist Name */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-none"
        >
          {artist.name}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-sm sm:text-base md:text-lg text-foreground-muted uppercase tracking-[0.2em] font-medium"
        >
          {artist.tagline}
        </motion.p>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 text-xs sm:text-sm text-foreground-subtle uppercase tracking-[0.15em]"
        >
          {artist.location} · {artist.availability}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#live"
            className="px-8 py-3.5 border border-foreground text-sm font-medium uppercase tracking-wider hover:bg-foreground hover:text-background transition-all duration-200 min-w-[180px]"
          >
            Watch Live
          </a>
          <a
            href={`mailto:${contact.bookingEmail}`}
            className="px-8 py-3.5 bg-foreground text-background text-sm font-medium uppercase tracking-wider hover:bg-foreground/90 transition-all duration-200 min-w-[180px]"
          >
            Booking
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#live"
          className="flex flex-col items-center gap-2 text-foreground-subtle hover:text-foreground transition-colors"
          aria-label="Scroll to content"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}

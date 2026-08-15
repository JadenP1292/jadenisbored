"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { music, socials } from "@/data/artist";

export function Music() {
  const hasMusic = music.length > 0;

  return (
    <section id="music" className="py-24 md:py-32 lg:py-40">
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
            Listen
          </span>
          <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            Music
          </h2>
        </motion.div>

        {hasMusic ? (
          /* Music Grid */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {music.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                {/* Cover Art */}
                <div className="relative aspect-square bg-background-elevated overflow-hidden mb-4">
                  {item.coverImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-background-elevated to-background">
                      <span className="text-6xl font-bold text-foreground/5">
                        {item.type === "mix" ? "MIX" : "♪"}
                      </span>
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-2">
                  <span className="text-xs text-foreground-subtle uppercase tracking-wider">
                    {item.type} {item.year && `· ${item.year}`}
                  </span>
                  <h3 className="text-lg font-medium group-hover:text-foreground-muted transition-colors">
                    {item.title}
                  </h3>
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-foreground-subtle hover:text-foreground transition-colors"
                    >
                      Listen on {item.platform}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* Placeholder State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <div className="max-w-xl mx-auto">
              <p className="text-lg text-foreground-muted mb-8">
                New music and mixes coming soon. Follow on social media for updates.
              </p>

              {/* Platform Links */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                {socials.soundcloud && (
                  <a
                    href={socials.soundcloud}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-border hover:border-foreground text-sm font-medium uppercase tracking-wider transition-colors"
                  >
                    SoundCloud
                  </a>
                )}
                {socials.spotify && (
                  <a
                    href={socials.spotify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-border hover:border-foreground text-sm font-medium uppercase tracking-wider transition-colors"
                  >
                    Spotify
                  </a>
                )}
                {socials.youtube && (
                  <a
                    href={socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 border border-border hover:border-foreground text-sm font-medium uppercase tracking-wider transition-colors"
                  >
                    YouTube
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

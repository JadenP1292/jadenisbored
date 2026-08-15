"use client";

import { motion } from "framer-motion";
import { artist, socials, contact } from "@/data/artist";

// Custom social icons (Lucide doesn't include brand icons)
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function SoundCloudIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M1.175 12.225c-.051 0-.094.046-.101.1l-.233 2.154.233 2.105c.007.058.05.098.101.098.05 0 .09-.04.099-.098l.255-2.105-.27-2.154c-.009-.06-.05-.1-.1-.1m-.899.828c-.06 0-.091.037-.104.094L0 14.479l.165 1.308c.014.057.045.094.09.094.044 0 .09-.037.099-.094l.21-1.308-.21-1.332c-.01-.057-.045-.094-.09-.094M2.496 11.5c-.063 0-.105.048-.112.113l-.21 2.857.21 2.776c.007.066.05.113.112.113.06 0 .104-.047.113-.113l.24-2.776-.24-2.857c-.01-.065-.053-.113-.113-.113m.93-.796c-.073 0-.119.053-.125.125l-.195 3.652.195 3.553c.006.073.052.125.125.125.07 0 .118-.052.125-.125l.22-3.553-.22-3.652c-.007-.072-.055-.125-.125-.125m.945-.61c-.075 0-.127.058-.133.134l-.18 4.262.18 4.107c.006.075.058.133.133.133s.127-.058.135-.133l.2-4.107-.2-4.262c-.008-.076-.06-.134-.135-.134m.96-.494c-.083 0-.138.063-.143.145l-.165 4.756.165 4.56c.005.08.06.144.143.144.082 0 .135-.064.143-.144l.186-4.56-.186-4.756c-.008-.082-.061-.145-.143-.145m.97-.386c-.09 0-.148.067-.152.155l-.15 5.142.15 4.892c.004.088.062.155.152.155.088 0 .148-.067.153-.155l.17-4.892-.17-5.142c-.005-.088-.065-.155-.153-.155m.98-.265c-.098 0-.16.073-.163.166l-.135 5.407.135 5.11c.003.094.065.164.163.164.096 0 .158-.07.163-.164l.15-5.11-.15-5.407c-.005-.093-.067-.166-.163-.166m1.985-.022c-.012-.097-.077-.17-.176-.17-.097 0-.163.073-.175.17l-.12 5.43.12 5.322c.012.097.078.17.175.17.1 0 .164-.073.176-.17l.135-5.322-.135-5.43m.99-.042c-.014-.105-.083-.18-.188-.18-.104 0-.173.075-.187.18l-.105 5.472.105 5.378c.014.104.083.18.187.18.105 0 .174-.076.188-.18l.12-5.378-.12-5.472m1 .066c-.016-.115-.09-.194-.2-.194-.112 0-.186.079-.2.194l-.09 5.406.09 5.42c.014.115.088.194.2.194.11 0 .184-.079.2-.194l.1-5.42-.1-5.406m2.99-.69c-.5 0-.975.117-1.4.322-.147-1.653-1.553-2.95-3.276-2.95-.42 0-.83.08-1.21.233-.146.058-.185.118-.187.233v10.86c.002.12.083.22.198.237h5.875c1.39 0 2.5-1.13 2.5-2.533 0-1.402-1.11-2.533-2.5-2.533" />
    </svg>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Instagram", url: socials.instagram, icon: InstagramIcon },
    { name: "TikTok", url: socials.tiktok, icon: TikTokIcon },
    { name: "YouTube", url: socials.youtube, icon: YouTubeIcon },
    { name: "SoundCloud", url: socials.soundcloud, icon: SoundCloudIcon },
  ].filter((link) => link.url);

  return (
    <footer className="py-16 md:py-24 bg-background-elevated border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          {/* Artist Name */}
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {artist.name}
          </h2>

          {/* Tagline */}
          <p className="mt-3 text-sm text-foreground-subtle uppercase tracking-[0.15em]">
            {artist.tagline}
          </p>

          {/* Location */}
          <p className="mt-2 text-sm text-foreground-subtle">
            {artist.location} · {artist.availability}
          </p>

          {/* Social Links */}
          {socialLinks.length > 0 && (
            <div className="mt-10 flex items-center gap-6">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground-muted hover:text-foreground transition-colors"
                  aria-label={link.name}
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          )}

          {/* Booking Email */}
          <a
            href={`mailto:${contact.bookingEmail}`}
            className="mt-8 text-sm text-foreground-muted hover:text-foreground transition-colors"
          >
            {contact.bookingEmail}
          </a>

          {/* Copyright */}
          <p className="mt-12 text-xs text-foreground-subtle">
            © {currentYear} {artist.name}. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

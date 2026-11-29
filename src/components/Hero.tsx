"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Mail } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-border pb-16 pt-28">
      <div
        className="pointer-events-none absolute inset-0 bg-grid opacity-60"
        style={{ maskImage: "linear-gradient(to bottom, black, transparent)" }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-5 lg:items-start">
        <div className="lg:col-span-3">
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-display max-w-xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl"
          >
            {site.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 max-w-lg text-lg leading-relaxed text-muted"
          >
            {site.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 grid max-w-lg grid-cols-3 border border-border"
          >
            {site.heroStats.map((s, i) => (
              <div
                key={s.label}
                className={`px-4 py-3 ${i > 0 ? "border-l border-border" : ""}`}
              >
                <p className="font-mono-label text-[11px] text-muted">{s.label}</p>
                <p className="mt-1 text-sm font-medium">{s.value}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="border border-fg bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:border-accent"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="border border-border px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Get in touch
            </a>
            <div className="ml-2 flex items-center gap-4 text-muted">
              <a href={site.socials.github} className="transition-colors hover:text-fg" aria-label="GitHub">
                <GithubIcon size={19} />
              </a>
              <a href={site.socials.linkedin} className="transition-colors hover:text-fg" aria-label="LinkedIn">
                <LinkedinIcon size={19} />
              </a>
              <a href={site.socials.email} className="transition-colors hover:text-fg" aria-label="Email">
                <Mail size={19} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="lg:col-span-2"
        >
          <Link href="/projects/low-noise-amplifier" className="card-hover group block border border-border">
            <div className="relative aspect-[4/3] w-full bg-bg-raised">
              <Image
                src="/projects/low-noise-amplifier/schematic.png"
                alt="KiCad schematic of a low-noise MEMS microphone amplifier"
                fill
                className="object-contain p-4"
                sizes="(min-width: 1024px) 420px, 100vw"
                priority
              />
            </div>
            <p className="font-mono-label border-t border-border px-4 py-2.5 text-xs text-muted transition-colors group-hover:text-accent">
              Fig. 1: Low-noise amplifier schematic
            </p>
          </Link>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="relative mx-auto mt-16 flex w-fit items-center gap-2 px-6 text-xs text-muted transition-colors hover:text-accent lg:mt-20"
      >
        <ArrowDown size={14} />
        Scroll
      </a>
    </section>
  );
}

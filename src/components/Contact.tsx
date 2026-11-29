import { Mail } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { GithubIcon, LinkedinIcon } from "./icons";

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="05" title="Contact" />
        <Reveal className="max-w-xl">
          <p className="text-muted leading-relaxed">
            I&apos;m searching for internships where I can grow my hands-on electronics skills. If
            you&apos;re hiring or starting a project, please reach out.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={site.socials.email}
              className="flex items-center gap-2 border border-fg bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent hover:border-accent"
            >
              <Mail size={16} />
              {site.email}
            </a>
          </div>
          <div className="mt-8 flex items-center gap-6 text-muted">
            <a href={site.socials.github} className="transition-colors hover:text-fg" aria-label="GitHub">
              <GithubIcon size={22} />
            </a>
            <a href={site.socials.linkedin} className="transition-colors hover:text-fg" aria-label="LinkedIn">
              <LinkedinIcon size={22} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

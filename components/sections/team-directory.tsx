"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Clock, Maximize2 } from "lucide-react";
import MotionReveal from "@/components/shared/motion-reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TEAM_MEMBERS, PENDING, type TeamMember } from "@/lib/team";

/**
 * Team directory.
 *
 * The card deliberately carries only photo, name, designation and a short
 * verbatim intro — the full biography, experience and expertise used to sit on
 * the card and made the section a wall of text. Everything else is one
 * interaction away: a quick-view dialog for a scan, or the dedicated
 * /about/team/[slug] page for the whole profile.
 */

function MemberDialog({
  member,
  open,
  onOpenChange,
}: {
  member: TeamMember | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!member) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* Wider than the default sm:max-w-sm and capped in height, so long
          biographies scroll inside the dialog instead of overflowing on a
          phone. Overrides only — the shared component is untouched. */}
      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-4 pr-8">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-slate-100">
              <Image
                src={member.image}
                alt=""
                fill
                sizes="64px"
                className={`${member.portraitFit === "cover" ? "object-cover" : "object-contain"} object-center`}
              />
            </div>
            <div className="min-w-0">
              <DialogTitle className="text-xl font-bold text-slate-900">
                {member.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm font-semibold text-brand">
                {member.profileTitle}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline gap-x-2 border-t border-slate-100 pt-4 text-sm">
            <span className="flex items-center gap-1.5 font-semibold text-slate-900">
              <Clock className="h-4 w-4 text-brand" aria-hidden="true" />
              Experience:
            </span>
            <span className={member.experience === PENDING ? "italic text-slate-500" : "text-slate-600"}>
              {member.experience}
            </span>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Areas of expertise
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {member.expertise.map((area) => (
                <li key={area} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="min-w-0">{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Professional background
            </h4>
            <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
              {member.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <Link
            href={`/about/team/${member.slug}`}
            className="group inline-flex items-center gap-1.5 rounded-sm border-t border-slate-100 pt-4 text-sm font-semibold text-brand transition-colors duration-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            Open full profile page
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function TeamDirectory() {
  const [active, setActive] = useState<TeamMember | null>(null);

  return (
    <section id="team" className="scroll-mt-24 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Maction Team</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
            Our team
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Meet the experienced researchers, consultants, analysts and operations professionals
            responsible for delivering Maction projects across global markets.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, index) => (
            <li key={member.slug} className="h-full">
              <MotionReveal
                y={16}
                duration={0.45}
                delay={Math.min(index * 0.06, 0.24)}
                className="h-full"
              >
                <article className="hover-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-xl focus-within:-translate-y-1.5 focus-within:border-brand/30 focus-within:shadow-xl">
                  {/* Every portrait uses the SAME 4:5 frame and object-contain,
                      so no face is ever cropped and all four cards match. The
                      source files are currently mismatched (three are 270x240
                      landscape, one is 768x987 portrait), so the shorter ones
                      letterbox against this background until replacements at a
                      single 4:5 ratio are supplied — at which point `contain`
                      fills the frame edge to edge with no bars. */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                    <Image
                      src={member.image}
                      alt={`${member.name}, ${member.role}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    {/* Quiet scrim so the designation chip stays readable over
                        any portrait. Decorative only. */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-snug text-slate-900">
                      <Link
                        href={`/about/team/${member.slug}`}
                        className="rounded-sm transition-colors duration-200 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        {member.name}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-brand">{member.profileTitle}</p>

                    {/* Short intro only — the rest lives behind the controls below. */}
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {member.intro}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => setActive(member)}
                        className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-brand transition-colors duration-200 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Quick view
                        <span className="sr-only"> of {member.name}</span>
                      </button>
                      <Link
                        href={`/about/team/${member.slug}`}
                        className="group/link inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-slate-500 transition-colors duration-200 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        Full profile
                        <span className="sr-only"> for {member.name}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/link:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            </li>
          ))}
        </ul>

        <MotionReveal y={18}>
          <div className="mt-12 rounded-2xl bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-10 text-center text-white md:px-10">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-400">
              Get in touch
            </p>
            <h3 className="mt-3 text-2xl font-black md:text-3xl">
              Learn how our team can support your project
            </h3>
            <Link
              href="/contact-us"
              className="hover-lift group mt-7 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:translate-y-0"
            >
              Find out more
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </MotionReveal>
      </div>

      <MemberDialog
        member={active}
        open={active !== null}
        onOpenChange={(open) => !open && setActive(null)}
      />
    </section>
  );
}

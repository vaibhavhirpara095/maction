import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Briefcase, Check, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import MotionReveal from "@/components/shared/motion-reveal";
import { TEAM_MEMBERS, getTeamMemberBySlug, PENDING } from "@/lib/team";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TEAM_MEMBERS.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) return {};

  return {
    title: `${member.name} — ${member.profileTitle}`,
    // First paragraph of the approved biography; no generated marketing copy.
    description: member.paragraphs[0],
    alternates: { canonical: `/about/team/${member.slug}` },
    openGraph: {
      title: `${member.name} | Maction Consulting`,
      description: member.paragraphs[0],
      images: [{ url: member.image }],
    },
  };
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);
  if (!member) notFound();

  const others = TEAM_MEMBERS.filter((m) => m.slug !== member.slug);

  return (
    <article className="bg-slate-50">
      {/* Back control, matching the pattern blog and case-study detail pages
          already use: a ghost button on a light surface at the top of the page,
          where it is unmissable. Returns to the team listing on /about. */}
      <div className="mx-auto max-w-5xl px-6 pt-8">
        <Link href="/about#team" className="group inline-flex">
          <Button variant="ghost" size="sm" className="gap-2 text-slate-500 hover:text-slate-900">
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Back to the team
          </Button>
        </Link>
      </div>

      {/* Identity band. Breadcrumbs live here because the shared Breadcrumbs
          component is styled for dark surfaces. */}
      <header className="mt-6 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-12 text-white md:py-16">
        <div className="mx-auto max-w-5xl">
          <Breadcrumbs
            items={[
              { label: "About", href: "/about" },
              { label: "Team", href: "/about#team" },
              { label: member.name },
            ]}
          />

          <div className="flex flex-col gap-7 sm:flex-row sm:items-end">
            <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-white/5">
              <Image
                src={member.image}
                alt={`${member.name}, ${member.role}`}
                fill
                sizes="144px"
                priority
                className={`${member.portraitFit === "cover" ? "object-cover" : "object-contain"} object-center`}
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-3xl font-black leading-tight tracking-tight break-words md:text-5xl">
                {member.name}
              </h1>
              <p className="mt-3 text-lg font-semibold text-blue-400">{member.profileTitle}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Profile */}
      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[1.6fr_1fr]">
          <MotionReveal className="min-w-0" y={16}>
            <h2 className="text-2xl font-bold text-slate-900">Professional background</h2>
            <div className="mt-5 space-y-5 text-base leading-7 text-slate-700">
              {member.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </MotionReveal>

          <MotionReveal y={16} delay={0.08}>
            <aside className="h-fit space-y-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-500">
                  <Briefcase className="h-4 w-4 text-brand" aria-hidden="true" />
                  Designation
                </h3>
                <p className="mt-3 text-sm font-semibold text-slate-800">{member.profileTitle}</p>
              </div>

              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-slate-500">
                  <Clock className="h-4 w-4 text-brand" aria-hidden="true" />
                  Experience
                </h3>
                {member.experience === PENDING ? (
                  <p className="mt-3 text-sm font-medium italic text-slate-500">{PENDING}</p>
                ) : (
                  <p className="mt-3 text-sm font-semibold text-slate-800">{member.experience}</p>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">
                  Areas of expertise
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {member.expertise.map((area) => (
                    <li key={area} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                      <span className="min-w-0">{area}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                asChild
                variant="brand"
                size="lg"
                className="hover-lift w-full gap-2 whitespace-normal transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0"
              >
                <Link href="/contact-us">
                  Work with our team
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </aside>
          </MotionReveal>
        </div>
      </section>

      {/* Other members */}
      {others.length > 0 && (
        <section className="border-t border-slate-200 bg-white px-6 py-16 md:py-20">
          <div className="mx-auto max-w-5xl">
            <h2 className="text-2xl font-black text-slate-900">Meet the rest of the team</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((other, index) => (
                <li key={other.slug} className="h-full">
                  <MotionReveal
                    y={14}
                    duration={0.4}
                    delay={Math.min(index * 0.06, 0.18)}
                    className="h-full"
                  >
                    <Link
                      href={`/about/team/${other.slug}`}
                      className="hover-lift group flex h-full items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg focus-visible:-translate-y-1 focus-visible:border-brand/30 focus-visible:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 active:translate-y-0"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-slate-100">
                        <Image
                          src={other.image}
                          alt={`${other.name}, ${other.role}`}
                          fill
                          sizes="56px"
                          className={`${other.portraitFit === "cover" ? "object-cover" : "object-contain"} object-center`}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-brand">
                          {other.name}
                        </p>
                        <p className="mt-0.5 text-xs leading-snug text-slate-500">{other.role}</p>
                      </div>
                      <ArrowRight
                        className="ml-auto h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-brand"
                        aria-hidden="true"
                      />
                    </Link>
                  </MotionReveal>
                </li>
              ))}
            </ul>

            {/* Second back route, for visitors who have read to the end. */}
            <div className="mt-10 border-t border-slate-200 pt-8">
              <Link href="/about#team" className="group inline-flex">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-slate-500 hover:text-slate-900"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  Back to the team
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

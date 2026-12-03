import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Briefcase, Check, ClipboardList, Search } from "lucide-react";
import { ACCREDITATIONS, COMPANY_STATS } from "@/lib/site";
import { SERVICES } from "@/lib/services";
import { TEAM_MEMBERS, PENDING } from "@/lib/team";
import { INQUIRY_OPTIONS } from "@/lib/validation/contact";

export const metadata: Metadata = {
  title: "Brand Direction Preview",
  robots: { index: false, follow: false },
};

/**
 * TEMPORARY design-review page — delete once the direction is signed off.
 *
 * Demonstrates the proposed navy-primary / orange-secondary treatment on light
 * surfaces using the real approved copy and the existing component system. No
 * live page reads the navy tokens, so nothing on the site changes until this is
 * approved and applied.
 */

const SERVICE_ICONS = [Search, BarChart3, Briefcase, ClipboardList];

function Swatch({ name, value, className }: { name: string; value: string; className: string }) {
  return (
    <div>
      <div className={`h-20 rounded-lg border border-line ${className}`} />
      <p className="mt-2 text-xs font-semibold text-navy">{name}</p>
      <p className="font-mono text-[11px] text-slate-500">{value}</p>
    </div>
  );
}

export default function BrandDirectionPreviewPage() {
  const member = TEAM_MEMBERS[0];

  return (
    <div className="bg-white text-navy">
      <div className="border-b border-line bg-navy px-6 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-white">
        Preview only · proposed navy + orange direction · not applied to the live site
      </div>

      {/* 1 — Palette */}
      <section className="border-b border-line px-6 py-14 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">01 · Palette</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">Navy primary, orange secondary</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Navy carries structure and emphasis; orange is reserved for accents so it stays
            meaningful. Backgrounds remain white or a near-white tint.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
            <Swatch name="Navy" value="#0f2a4a" className="bg-navy" />
            <Swatch name="Navy soft" value="#1c3f66" className="bg-navy-soft" />
            <Swatch name="Navy tint" value="#eef2f7" className="bg-navy-tint" />
            <Swatch name="Orange" value="logo orange" className="bg-brand-orange" />
            <Swatch name="Orange tint" value="#fff2e8" className="bg-brand-orange-tint" />
            <Swatch name="Line" value="#e4e8ee" className="bg-line" />
          </div>
          <p className="mt-6 text-sm text-slate-500">
            The logo is used unmodified. Its cerulean is intentionally not a UI colour — navy
            replaces it so the mark stays distinct from the interface.
          </p>
        </div>
      </section>

      {/* 2 — Hero */}
      <section className="border-b border-line px-6 py-14 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">02 · Homepage hero</p>

          <div className="mt-8 rounded-2xl border border-line bg-navy-tint p-8 md:p-14">
            <Image
              src="/logo.png"
              alt="Maction Consulting"
              width={543}
              height={181}
              className="h-12 w-auto object-contain"
            />
            <p className="mt-8 text-sm font-bold uppercase tracking-[0.18em] text-brand-orange">
              Research. Insights. Impact.
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-navy md:text-6xl">
              Your Trusted Partner for Market Research, Data Analytics &amp; Research Execution
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              We partner with global businesses, research agencies and academic institutions to
              deliver reliable research, actionable insights and end-to-end data solutions.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <span className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white">
                Request a proposal <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="inline-flex items-center justify-center rounded-full border border-navy/25 px-7 py-3 text-sm font-semibold text-navy">
                Explore our services
              </span>
            </div>

            {/* Verified facts only — unsourced counts were removed. */}
            <div className="mt-12 flex flex-wrap gap-x-14 gap-y-6 border-t border-line pt-8">
              {COMPANY_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-navy">{stat.value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3 — Cards */}
      <section className="border-b border-line px-6 py-14 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">03 · Service cards</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">Flatter cards, clearer hierarchy</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index] ?? Search;
              return (
                <article
                  key={service.slug}
                  className="flex h-full flex-col rounded-xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_14px_30px_rgba(15,42,74,0.07)]"
                >
                  <span className="inline-flex w-fit rounded-lg bg-navy-tint p-2.5 text-navy">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-base font-semibold leading-snug text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 border-t border-line pt-4 text-xs font-bold uppercase tracking-[0.12em] text-brand-orange">
                    Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 — Team card */}
      <section className="border-b border-line px-6 py-14 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">04 · Team card</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">Name links to the full profile</h2>
          <div className="mt-8 max-w-sm overflow-hidden rounded-xl border border-line bg-white">
            <div className="relative aspect-[4/3] bg-navy-tint">
              <Image
                src={member.image}
                alt={`${member.name}, ${member.role}`}
                fill
                sizes="384px"
                className="object-contain object-center"
              />
            </div>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-navy">
                <Link href={`/about/team/${member.slug}`} className="hover:text-brand-orange">
                  {member.name}
                </Link>
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-brand-orange">{member.profileTitle}</p>
              <dl className="mt-4 border-t border-line pt-4 text-sm">
                <div className="flex gap-2">
                  <dt className="font-semibold text-navy">Experience:</dt>
                  <dd className={member.experience === PENDING ? "italic text-slate-500" : "text-slate-600"}>
                    {member.experience}
                  </dd>
                </div>
              </dl>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
                {member.expertise.slice(0, 3).map((area) => (
                  <li key={area} className="flex items-start gap-2">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-brand-orange" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5 — Form */}
      <section className="border-b border-line px-6 py-14 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">05 · Form controls</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">Enquiry types and field states</h2>
          <div className="mt-8 grid max-w-3xl gap-5 rounded-xl border border-line bg-white p-6 md:p-8">
            <div className="space-y-1.5">
              <label htmlFor="preview-name" className="block text-sm font-medium text-navy">
                First Name (required)
              </label>
              <input
                id="preview-name"
                readOnly
                placeholder="Jane"
                className="w-full rounded-lg border border-line bg-white px-4 py-3 text-[15px] text-slate-700 outline-none placeholder:text-slate-400"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="preview-error" className="block text-sm font-medium text-navy">
                Work email address (required)
              </label>
              <input
                id="preview-error"
                readOnly
                aria-invalid
                defaultValue="jane@"
                className="w-full rounded-lg border border-red-400 bg-white px-4 py-3 text-[15px] text-slate-700 outline-none ring-4 ring-red-100"
              />
              <p className="text-sm font-medium text-red-600">
                Please enter a valid work email address
              </p>
            </div>

            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-navy">
                What is your enquiry about? (required)
              </legend>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_OPTIONS.map((option) => (
                  <span
                    key={option}
                    className="rounded-full border border-line bg-navy-tint px-3.5 py-1.5 text-sm font-medium text-navy"
                  >
                    {option}
                  </span>
                ))}
              </div>
            </fieldset>

            <span className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-navy px-7 py-3 text-sm font-semibold text-white">
              Submit
            </span>
          </div>
        </div>
      </section>

      {/* 6 — Credentials */}
      <section className="px-6 py-14 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-orange">06 · Accreditations</p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight">Three credentials, no status claims</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Insights Association and D&amp;B removed. Labels state only what each asset shows —
            no &ldquo;Member&rdquo; or &ldquo;Certified&rdquo; wording, pending your confirmation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-10 rounded-xl border border-line bg-navy-tint p-8">
            {ACCREDITATIONS.map((cert) => (
              <div key={cert.name} className="flex flex-col items-center gap-3">
                <Image
                  src={cert.src}
                  alt={cert.alt}
                  width={110}
                  height={70}
                  className="h-14 w-auto object-contain"
                  unoptimized
                />
                <span className="text-xs font-semibold text-slate-600">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

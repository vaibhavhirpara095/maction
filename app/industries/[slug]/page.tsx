import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Faq from "@/components/sections/faq";
import MotionReveal from "@/components/shared/motion-reveal";
import { INDUSTRIES, getIndustryBySlug } from "@/lib/industries";
import Breadcrumbs from "@/components/shared/breadcrumbs";
import ServiceJsonLd from "@/components/seo/service-json-ld";
import { SITE_URL } from "@/lib/env";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};
  return {
    title: industry.seoTitle ?? `${industry.name} Research & Analytics`,
    description: industry.seoDescription ?? industry.description,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: `${industry.seoTitle ?? industry.name} | Maction Consulting`,
      description: industry.seoDescription ?? industry.description,
    },
  };
}

/** Section shell — one place for the page's vertical rhythm and anchor offset. */
function Section({
  id,
  tone = "base",
  children,
}: {
  id?: string;
  tone?: "base" | "raised" | "deep";
  children: React.ReactNode;
}) {
  const toneClass =
    tone === "deep"
      ? "bg-slate-950 text-white"
      : tone === "raised"
        ? "bg-ind-raised text-slate-900"
        : "bg-ind-base text-slate-900";

  return (
    <section id={id} className={`scroll-mt-24 px-6 py-16 md:px-12 md:py-24 ${toneClass}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

/** Eyebrow + heading pair, so every section announces itself identically. */
function SectionHead({
  eyebrow,
  title,
  lead,
  onDeep = false,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  onDeep?: boolean;
}) {
  return (
    // One reveal per section head. MotionReveal renders a plain wrapper with no
    // animation when the visitor prefers reduced motion.
    <MotionReveal className="max-w-3xl" y={16} duration={0.45}>
      <p
        className={`text-xs font-bold uppercase tracking-[0.18em] ${
          onDeep ? "text-blue-400" : "text-brand"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-4 font-serif text-3xl leading-[1.15] tracking-[-0.025em] break-words sm:text-4xl ${
          onDeep ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p
          className={`mt-5 text-lg leading-relaxed ${
            onDeep ? "text-slate-300" : "text-slate-700"
          }`}
        >
          {lead}
        </p>
      )}
    </MotionReveal>
  );
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug).slice(0, 6);

  // Only advertise anchors for sections this sector actually renders.
  const sectionLinks = [
    { href: "#overview", label: "Overview" },
    industry.researchServices?.length ? { href: "#services", label: "Services" } : null,
    industry.businessQuestions?.length ? { href: "#questions", label: "Questions" } : null,
    industry.executionSteps?.length ? { href: "#execution", label: "How we work" } : null,
    industry.deliverables?.length ? { href: "#deliverables", label: "Deliverables" } : null,
    industry.clientSupport?.length ? { href: "#clients", label: "Who we support" } : null,
    industry.faqs?.length ? { href: "#faqs", label: "FAQs" } : null,
  ].filter((x): x is { href: string; label: string } => x !== null);

  return (
    <article className="bg-ind-base">
      <ServiceJsonLd
        name={`${industry.name} market research`}
        description={industry.seoDescription ?? industry.description}
        url={`${SITE_URL}/industries/${industry.slug}`}
        serviceType={`${industry.name} research`}
      />

      {/* Header. Uses the same gradient as every other page hero on the site, so
          sector pages open the way the rest of the site does. Breadcrumbs are
          styled for dark backgrounds by the shared component, so they finally
          sit on one. */}
      <header className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-14 text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-6xl">
          <Breadcrumbs
            items={[{ label: "Industries", href: "/industries" }, { label: industry.name }]}
          />

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
            {industry.editorialEyebrow ?? "Industry research"}
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-[1.08] tracking-[-0.03em] break-words hyphens-auto sm:text-5xl md:text-6xl">
            {industry.h1 ?? `${industry.name} market research`}
          </h1>

          {/* The editorial slogan, kept as a smaller supporting line rather than
              a second full-size headline competing with the H1. */}
          {industry.editorialHero && (
            <p className="mt-5 max-w-2xl font-serif text-xl leading-snug text-slate-300 sm:text-2xl">
              {industry.editorialHero}{" "}
              <span className="italic text-blue-400">{industry.editorialAccent}</span>
            </p>
          )}

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            {industry.description}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact-us"
              className="hover-lift group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:translate-y-0"
            >
              Discuss a {industry.name} project
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/industries"
              className="hover-lift inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:translate-y-0"
            >
              All sectors
            </Link>
          </div>

          {/* On-page navigation — the same pattern /services/[slug] already
              uses. Scrolls horizontally rather than wrapping on narrow screens. */}
          {sectionLinks.length > 1 && (
            <nav aria-label="On this page" className="mt-10 border-t border-ind-line-deep pt-6">
              <ul className="-mx-6 flex gap-2 overflow-x-auto px-6 pb-1 md:mx-0 md:flex-wrap md:px-0">
                {sectionLinks.map((link) => (
                  <li key={link.href} className="shrink-0">
                    <a
                      href={link.href}
                      className="hover-lift inline-block rounded-full border border-ind-line-deep px-4 py-2 text-sm font-medium text-slate-300 transition-[transform,border-color,color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-blue-400/60 hover:bg-white/5 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 active:translate-y-0"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </header>

      {/* Overview */}
      <Section id="overview">
        <SectionHead
          eyebrow={`The ${industry.name} brief`}
          title={industry.editorialSectionHeading ?? `Understanding the ${industry.name} market`}
          lead={industry.editorialSectionLead}
        />

        {industry.editorialTopics && industry.editorialTopics.length > 0 && (
          <ul className="mt-10 grid gap-5 border-t border-ind-line pt-8 sm:grid-cols-3">
            {industry.editorialTopics.map((item, index) => (
              <li key={item} className="flex gap-4">
                <span className="font-serif text-2xl text-brand" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="min-w-0 pt-1 font-semibold">{item}</p>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <div className="hover-lift rounded-2xl border border-ind-line bg-ind-raised p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-600">
              The tension
            </p>
            <h3 className="mt-4 text-xl font-bold">{industry.editorialTensionHeading}</h3>
            <p className="mt-3 leading-relaxed text-slate-700">{industry.challenge}</p>
          </div>
          <div className="hover-lift rounded-2xl bg-slate-950 p-7 text-white shadow-sm transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:shadow-lg">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
              The opportunity
            </p>
            <h3 className="mt-4 text-xl font-bold">{industry.editorialOpportunityHeading}</h3>
            <p className="mt-3 leading-relaxed text-slate-300">{industry.opportunity}</p>
          </div>
        </div>
      </Section>

      {/* Research services */}
      {industry.researchServices && industry.researchServices.length > 0 && (
        <Section id="services" tone="raised">
          <SectionHead
            eyebrow="What we investigate"
            title={industry.servicesHeading ?? `${industry.name} research services.`}
            lead="Choose the lens that matches the decision in front of your team."
          />
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {industry.researchServices.map((service, index) => (
              <li key={service} className="flex gap-5 border-t border-ind-line py-5">
                <span className="font-serif text-xl text-brand" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="min-w-0 pt-0.5 font-semibold">{service}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Business questions */}
      {industry.businessQuestions && industry.businessQuestions.length > 0 && (
        <Section id="questions" tone="deep">
          <SectionHead
            onDeep
            eyebrow="Questions worth answering"
            title="The right question changes the result."
          />
          <ul className="mt-10 grid gap-0">
            {industry.businessQuestions.map((question, index) => (
              <li
                key={question}
                className="flex gap-5 border-b border-ind-line-deep py-5 text-lg leading-relaxed text-slate-300"
              >
                <span className="font-serif text-blue-400" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="min-w-0">{question}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Execution */}
      {industry.executionSteps && industry.executionSteps.length > 0 && (
        <Section id="execution">
          <SectionHead
            eyebrow="How the work gets done"
            title="Research execution, end to end."
            lead={industry.executionLead}
          />
          <div className="mt-10 grid gap-x-10 md:grid-cols-2">
            {industry.executionSteps.map((step, index) => (
              <div key={step.title} className="border-t border-ind-line py-6">
                <div className="flex gap-5">
                  <span className="font-serif text-xl text-brand" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold">{step.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-700">{step.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Deliverables */}
      {industry.deliverables && industry.deliverables.length > 0 && (
        <Section id="deliverables" tone="raised">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
            <SectionHead
              eyebrow="What you take forward"
              title="Evidence your team can use."
              lead="Every engagement ends with a clear point of view, practical recommendations, and the working assets needed to move from insight to action."
            />
            <ul className="lg:pt-2">
              {industry.deliverables.map((deliverable, index) => (
                <li
                  key={deliverable}
                  className="flex items-baseline gap-5 border-b border-ind-line py-4 first:border-t"
                >
                  <span className="font-serif text-lg text-brand" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 font-semibold">{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      )}

      {/* Who we support */}
      {industry.clientSupport && industry.clientSupport.length > 0 && (
        <Section id="clients">
          <SectionHead
            eyebrow="Who we work with"
            title="Support shaped around the organisation."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {industry.clientSupport.map((group) => (
              <div
                key={group.audience}
                className="hover-lift h-full rounded-2xl border border-ind-line bg-ind-raised p-7 shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg"
              >
                <h3 className="font-serif text-xl leading-tight text-slate-900">
                  {group.audience}
                </h3>
                <p className="mt-3 leading-relaxed text-slate-700">{group.detail}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* FAQ — shared component, unmodified */}
      {industry.faqs && industry.faqs.length > 0 && (
        <Faq
          id="faqs"
          items={industry.faqs}
          title={`${industry.name} research — common questions`}
          className="scroll-mt-24 bg-ind-raised py-16 md:py-24"
        />
      )}

      {/* Closing call to action */}
      <Section tone="deep">
        <div className="flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-400">
              Ready when you are
            </p>
            <h2 className="mt-4 font-serif text-3xl leading-[1.15] tracking-[-0.025em] break-words sm:text-4xl">
              Make your next {industry.name} decision with more confidence.
            </h2>
          </div>
          <Link
            href="/contact-us"
            className="hover-lift group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-500 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 active:translate-y-0 sm:w-auto"
          >
            Discuss your project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Section>

      {/* Related sectors */}
      {others.length > 0 && (
        <Section>
          <h2 className="font-serif text-2xl leading-tight tracking-[-0.02em] break-words md:text-3xl">
            Other sectors we research
          </h2>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug} className="border-t border-ind-line">
                <Link
                  href={`/industries/${other.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-md py-4 font-semibold transition-colors duration-200 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <span className="min-w-0">{other.name}</span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </article>
  );
}

import IndustriesGrid from "@/components/sections/industries-grid";
import { pageMetadata } from "@/lib/seo";
import MotionReveal from "@/components/shared/motion-reveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = pageMetadata({
  title: "Industry Market Research & Analytics",
  description:
    "Industry market research, fieldwork, data collection and analytics across 17 sectors — supporting corporate clients, international research agencies and academic institutions.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <div className="bg-ind-base">
      {/* Same gradient hero the rest of the site uses, so the index sits inside
          the brand and matches each sector page. */}
      <section className="bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-6 py-16 text-white md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-400">
            Industries we serve
          </p>
          <h1 className="mt-5 max-w-3xl font-serif text-4xl leading-[1.08] tracking-[-0.03em] break-words sm:text-5xl md:text-6xl">
            Industry market research and analytics
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Specialized research and analytics across 17 sectors, grounded in the decisions each
            market demands.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-slate-400">
            Each sector brief sets out the research services available, the questions they answer,
            and how fieldwork, data collection, processing and analysis are run — for corporate
            clients, international research agencies and academic institutions.
          </p>
        </div>
      </section>

      <section className="px-6 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <IndustriesGrid />

          <MotionReveal y={18}>
            <div className="mt-16 rounded-2xl border border-ind-line bg-ind-raised p-8 shadow-sm md:mt-20 md:p-12">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <h2 className="font-serif text-2xl leading-tight tracking-[-0.02em] text-slate-900 md:text-3xl">
                    Need insight for a different market?
                  </h2>
                  <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
                    Our research teams adapt methodology to your sector, audience, and growth
                    question.
                  </p>
                </div>
                <Link
                  href="/contact-us"
                  className="hover-lift group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 active:translate-y-0 sm:w-auto"
                >
                  Talk to our team
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}

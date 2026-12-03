"use client";

import { useId, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search as SearchIcon } from "lucide-react";
import MotionReveal from "@/components/shared/motion-reveal";
import { INDUSTRIES, INDUSTRY_GROUPS, type Industry } from "@/lib/industries";

/**
 * Sector index. Browsing shows the catalogue grouped by theme so 17 sectors can
 * be scanned quickly; searching flattens to a single ranked list, because
 * groups get in the way once the user knows what they are looking for.
 */

function SectorCard({ industry, index = 0 }: { industry: Industry; index?: number }) {
  const Icon = industry.icon;

  return (
    <li className="h-full">
      {/* Short, capped stagger so a row settles quickly rather than trickling
          in. MotionReveal renders a plain wrapper — and no animation at all —
          under prefers-reduced-motion. */}
      <MotionReveal
        y={14}
        duration={0.4}
        delay={Math.min(index * 0.04, 0.24)}
        className="h-full"
      >
        <Link
        href={`/industries/${industry.slug}`}
        className="hover-lift group flex h-full flex-col rounded-2xl border border-ind-line bg-ind-raised p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-200 ease-out hover:-translate-y-1 hover:border-brand/30 hover:shadow-lg focus-visible:-translate-y-1 focus-visible:border-brand/30 focus-visible:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ind-base active:translate-y-0 active:shadow-sm"
      >
        <span className="inline-flex w-fit rounded-xl bg-blue-50 p-2.5 text-brand transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-lg font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-brand">
          {industry.name}
        </h3>
        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {industry.description}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 border-t border-ind-line pt-4 text-xs font-bold uppercase tracking-[0.12em] text-brand">
          View sector brief
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-1"
              aria-hidden="true"
            />
          </span>
        </Link>
      </MotionReveal>
    </li>
  );
}

export default function IndustriesGrid() {
  const [query, setQuery] = useState("");
  const searchId = useId();

  const q = query.trim().toLowerCase();

  const bySlug = useMemo(
    () => Object.fromEntries(INDUSTRIES.map((i) => [i.slug, i])),
    [],
  );

  const filtered = useMemo(
    () =>
      q
        ? INDUSTRIES.filter(
            (ind) =>
              ind.name.toLowerCase().includes(q) ||
              ind.description.toLowerCase().includes(q),
          )
        : INDUSTRIES,
    [q],
  );

  // Any sector missing from INDUSTRY_GROUPS still gets rendered, so a renamed
  // or newly added slug can never silently disappear from the index.
  const groups = useMemo(() => {
    const assigned = new Set(INDUSTRY_GROUPS.flatMap((g) => g.slugs));
    const leftover = INDUSTRIES.filter((i) => !assigned.has(i.slug)).map((i) => i.slug);
    return leftover.length > 0
      ? [...INDUSTRY_GROUPS, { label: "More sectors", slugs: leftover }]
      : INDUSTRY_GROUPS;
  }, []);

  return (
    <div className="space-y-12">
      {/* Search */}
      <div className="mx-auto max-w-xl">
        <label htmlFor={searchId} className="sr-only">
          Search industry sectors
        </label>
        <div className="relative">
          <input
            id={searchId}
            type="search"
            placeholder="Search sectors…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-full border border-slate-200 bg-ind-raised py-3.5 pl-12 pr-5 text-slate-900 shadow-sm transition-[border-color,box-shadow] duration-200 placeholder-slate-400 hover:border-slate-300 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
          />
          <SearchIcon
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
        </div>
        <p aria-live="polite" className="mt-3 text-center text-sm text-slate-600">
          {q
            ? `${filtered.length} ${filtered.length === 1 ? "sector" : "sectors"} matching “${query.trim()}”`
            : `${INDUSTRIES.length} sectors`}
        </p>
      </div>

      {/* Searching → one flat list. Browsing → grouped by theme. */}
      {q ? (
        filtered.length > 0 ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((ind, index) => (
              <SectorCard key={ind.slug} industry={ind} index={index} />
            ))}
          </ul>
        ) : (
          <p className="py-16 text-center text-slate-600">
            No sectors match “{query.trim()}”. Try a broader term, or browse the full list by
            clearing the search.
          </p>
        )
      ) : (
        <div className="space-y-12">
          {groups.map((group) => {
            const members = group.slugs
              .map((slug) => bySlug[slug])
              .filter((i): i is Industry => Boolean(i));
            if (members.length === 0) return null;

            return (
              <section key={group.label} aria-labelledby={`group-${group.label.replace(/\W+/g, "-")}`}>
                <div className="flex items-baseline gap-4 border-b border-ind-line pb-3">
                  <h2
                    id={`group-${group.label.replace(/\W+/g, "-")}`}
                    className="text-sm font-bold uppercase tracking-[0.16em] text-brand"
                  >
                    {group.label}
                  </h2>
                  <span className="text-sm text-slate-600">
                    {members.length} {members.length === 1 ? "sector" : "sectors"}
                  </span>
                </div>
                <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {members.map((ind, index) => (
                    <SectorCard key={ind.slug} industry={ind} index={index} />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

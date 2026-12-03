import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  ClipboardList,
  Compass,
  Users,
  type LucideIcon,
} from "lucide-react";
import MotionReveal from "@/components/shared/motion-reveal";

/**
 * Maction Team section (/about#team).
 *
 * Individual member profiles were removed at the client's request. The section
 * now describes the teams behind each stage of an engagement instead.
 *
 * SOURCING RULE: every capability below restates the service catalogue
 * (lib/services.ts) or the company FAQs (lib/site.ts). No headcounts, names,
 * years of experience, locations or credentials.
 */
const TEAMS: {
  icon: LucideIcon;
  title: string;
  description: string;
  focus: string[];
}[] = [
  {
    icon: Compass,
    title: "Research & Consulting",
    description:
      "Scopes each study around the decision it needs to inform, then designs the approach and turns the findings into clear recommendations.",
    focus: [
      "Research design & instruments",
      "Qualitative & quantitative studies",
      "Market sizing & competitive analysis",
      "Strategy, positioning & pricing",
    ],
  },
  {
    icon: Users,
    title: "Fieldwork & Data Collection",
    description:
      "Runs the data collection behind every project and manages respondents and panels so the sample matches the research design.",
    focus: [
      "Fieldwork & panel management",
      "Multi-country fieldwork coordination",
      "Transcription & translation",
      "Quality checks during fieldwork",
    ],
  },
  {
    icon: ClipboardList,
    title: "Survey Programming & Data Processing",
    description:
      "Builds the survey instruments and turns raw responses into clean, coded and tabulated data, in the format the project needs.",
    focus: [
      "Survey programming & scripting",
      "Data cleaning & validation",
      "Coding of open-ended responses",
      "Tabulation & charting",
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    description:
      "Analyses the data to find the patterns that matter to the decision, and packages them as reports and dashboards teams can use.",
    focus: [
      "Statistical & predictive modelling",
      "Segmentation & clustering",
      "Dashboards & BI reporting",
      "Insight reports & executive readouts",
    ],
  },
];

/** How the teams work together. Restates the published engagement model. */
const PRINCIPLES = [
  {
    title: "One team, end to end",
    description:
      "Design, fieldwork, processing and analysis are handled together, so nothing is lost between stages. Clients can also bring us in for a single stage.",
  },
  {
    title: "Quality built into every stage",
    description:
      "Quality controls are agreed up front and applied to every output, from the questionnaire through to the final tables.",
  },
  {
    title: "Working alongside your team",
    description:
      "We work with in-house insight, marketing and product teams, and with research agencies under their own client relationship.",
  },
];

export default function TeamDirectory() {
  return (
    <section id="team" className="scroll-mt-24 bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand">Maction Team</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
            Our team
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Maction projects are delivered by researchers, consultants, analysts and operations
            specialists, organised around each stage of a research engagement: from research
            design and fieldwork through data processing, analysis and consulting.
          </p>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAMS.map((team, index) => {
            const Icon = team.icon;
            return (
              <li key={team.title} className="h-full">
                <MotionReveal
                  y={16}
                  duration={0.45}
                  delay={Math.min(index * 0.06, 0.24)}
                  className="h-full"
                >
                  <article className="hover-lift group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-xl">
                    <span className="inline-flex w-fit rounded-xl bg-blue-50 p-3 text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold leading-snug text-slate-900">
                      {team.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {team.description}
                    </p>
                    <ul className="mt-5 flex-1 space-y-2 border-t border-slate-100 pt-4">
                      {team.focus.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand"
                            aria-hidden="true"
                          />
                          <span className="min-w-0">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </MotionReveal>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((principle, index) => (
            <MotionReveal key={principle.title} y={16} duration={0.45} delay={index * 0.06}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-base font-bold text-slate-900">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {principle.description}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>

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
    </section>
  );
}

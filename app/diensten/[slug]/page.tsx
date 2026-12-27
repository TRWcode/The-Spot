import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { WorkGrid } from "@/components/sections/WorkGrid";
import { ServiceStructuredData } from "@/components/site/StructuredData";
import { about, servicePages, serviceProcess } from "@/lib/content";

type Params = { slug: string };

/** Alle diensten staan in lib/content.ts, dus dit zijn statische pagina's. */
export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = servicePages.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.description,
    alternates: { canonical: `/diensten/${slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = servicePages.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = servicePages.filter((s) => s.slug !== slug);

  return (
    <>
      <ServiceStructuredData service={service} />

      <article className="pt-[128px]">
        <div className="shell">
          <Reveal>
            <div className="grad-rule mb-7 max-w-[96px] origin-left" />
            <p className="eyebrow">Diensten</p>
            <h1 className="mt-4 max-w-[16ch] text-h1">{service.title}</h1>
            <p className="lead mt-7 max-w-[54ch] text-ink-2">{service.lead}</p>
            <Link href="/contact" className="btn-grad mt-10">
              {about.cta.label}
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="shell section-y-tight">
          <Reveal>
            <h2 className="max-w-[18ch] text-h2">{service.usesTitle}</h2>
          </Reveal>
          <Reveal stagger y={20} delay={0.1} className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {service.uses.map((u) => (
              <div key={u.title}>
                <div className="grad-rule mb-5 max-w-[54px] origin-left" />
                <h3 className="text-[19px] font-medium">{u.title}</h3>
                <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-ink-2">{u.body}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {service.cases.length > 0 && (
          <section className="section-y-tight border-t border-line bg-paper">
            <div className="shell">
              <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
                <h2 className="max-w-[18ch] text-h2">Eerder gemaakt</h2>
                <Link href="/werk" className="btn-text hover:text-blue">
                  Alle cases <span aria-hidden>→</span>
                </Link>
              </Reveal>
              <WorkGrid className="mt-12" slugs={service.cases} />
            </div>
          </section>
        )}

        <section className="section-y-tight border-t border-line">
          <div className="shell">
            <Reveal>
              <h2 className="max-w-[18ch] text-h2">{serviceProcess.title}</h2>
            </Reveal>
            <Reveal stagger y={20} delay={0.1} className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {serviceProcess.steps.map((step, i) => (
                <div key={step.title}>
                  <p className="eyebrow" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 text-[19px] font-medium">{step.title}</h3>
                  <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-ink-2">{step.body}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="section-y-tight border-t border-line bg-paper">
          <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
            <Reveal>
              <h2 className="max-w-[14ch] text-h2">Veelgestelde vragen</h2>
            </Reveal>
            {/* Gewoon uitgeschreven, geen uitklapmenu: drie antwoorden passen,
                en zo staat alles er ook voor wie de pagina laat voorlezen. */}
            <Reveal y={20} delay={0.1} className="flex flex-col gap-10">
              {service.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="text-[19px] font-medium">{f.q}</h3>
                  <p className="mt-2 max-w-[56ch] leading-relaxed text-ink-2">{f.a}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </section>
      </article>

      <section className="section-y-tight border-t border-line">
        <div className="shell flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="max-w-[18ch] text-h2">{about.cta.title}</h2>
            <p className="lead mt-5 max-w-[40ch] text-ink-2">{about.cta.body}</p>
            <ul className="mt-6 flex flex-wrap gap-x-7">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/diensten/${o.slug}`} className="btn-text hover:text-blue">
                    {o.label} <span aria-hidden>→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/contact" className="btn-grad">
              {about.cta.label}
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

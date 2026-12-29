import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  Globe,
  GraduationCap,
  MapPin,
  Users,
} from "lucide-react";
import { PROFILE, STATS } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Counter } from "@/components/ui/counter";

const FOCUS_AREAS = [
  "Cyber Defense",
  "OSINT & Telemetry",
  "AI Systems",
  "Game & Sim Dev",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-pad relative overflow-hidden border-t border-line bg-bg-elev"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 size-[34rem] rounded-full bg-accent opacity-[0.07] blur-[120px]"
      />
      <div className="container-x relative">
        <SectionHeading
          index="02"
          eyebrow="About"
          title={
            <>
              Built for the digital{" "}
              <em className="font-serif font-normal italic tracking-[-0.025em] text-accent">
                frontline.
              </em>
            </>
          }
          description="I engineer systems where situational awareness, defense, and real-time speed decide the outcome."
        />

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* Portrait + quick facts */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[5/6] overflow-hidden rounded-[26px] border border-line-strong bg-surface-2">
                <Image
                  src={PROFILE.avatar}
                  alt="Sarveshwaran Krishnan"
                  fill
                  sizes="(min-width: 1024px) 480px, 92vw"
                  className="object-cover object-center contrast-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-black/25" />
                <div className="bg-grid pointer-events-none absolute inset-0 opacity-30 mix-blend-overlay" />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 p-5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/75 sm:p-6">
                  <span>Sarveshwaran Krishnan</span>
                  <span className="hidden sm:inline">11.01° N / 76.95° E</span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-7">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff8b67]">
                    Personal motto
                  </p>
                  <blockquote className="mt-3 font-serif text-[clamp(1.65rem,2.7vw,2.25rem)] italic leading-[1.08] tracking-[-0.015em]">
                    “The modern battlefield runs on signal, deception, and speed.”
                  </blockquote>
                  <p className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/55">
                    — Sarveshwaran Krishnan
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent">
                    <MapPin className="size-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="label-mono text-subtle">Based in</p>
                    <p className="mt-1 text-[13.5px] leading-snug text-fg">
                      Coimbatore, Tamil Nadu, India
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent">
                    <Globe className="size-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="label-mono text-subtle">Speaks</p>
                    <p className="mt-1 text-[13.5px] leading-snug text-fg">
                      English · Tamil · Hindi · Telugu
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Story + facts */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="max-w-[28ch] text-balance text-[clamp(1.45rem,2.3vw,1.95rem)] font-medium leading-[1.35] tracking-[-0.028em] text-fg sm:max-w-[34ch]">
                I&apos;m Sarveshwaran Krishnan — a software and game developer
                from Coimbatore building where modern conflict, cyber defense,
                and real-time code meet.
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-6 grid gap-5 text-[15.5px] leading-[1.8] text-muted">
                <p>
                  As a Computer Science &amp; Engineering undergraduate at Sri
                  Ramakrishna Engineering College coding since 2020, I treat
                  software like tactical infrastructure. From OSINT consoles
                  like BLACKWIRE that fuse live aircraft, naval AIS, and
                  satellite telemetry into one battlespace picture, to
                  multi-protocol honeypots like ATHENA that turn attacker probes
                  into intelligence, I build systems made for pressure.
                </p>
                <p>
                  As Student Coordinator at the OWASP SREC Chapter, I sharpen
                  adversarial and defensive craft alongside peers — while using
                  game development as a proving ground for real-time simulation,
                  autonomous logic, and split-second decision making.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-6 flex flex-wrap gap-2">
                {FOCUS_AREAS.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-line-strong bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg/80"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col bg-surface p-5 transition-colors duration-300 hover:bg-surface-2/60"
                  >
                    <dt className="order-2 mt-2.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-muted">
                      {stat.label}
                    </dt>
                    <dd className="order-1 text-[clamp(2rem,3.4vw,2.65rem)] font-medium leading-none tracking-[-0.045em] text-fg">
                      <Counter
                        value={stat.value}
                        suffix={stat.suffix}
                        pad={stat.pad}
                        plain={stat.plain}
                      />
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-line-strong sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="size-[18px] text-accent" strokeWidth={1.8} />
                    <p className="label-mono text-muted">Education</p>
                  </div>
                  <h3 className="mt-4 text-[17px] font-medium leading-snug tracking-[-0.02em] text-fg">
                    B.E. Computer Science &amp; Engineering
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Sri Ramakrishna Engineering College, Coimbatore
                  </p>
                  <p className="mt-4 border-t border-line pt-3.5 text-[13.5px] leading-relaxed text-muted">
                    Schooling at Delhi Public School, Coimbatore.
                  </p>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-line-strong sm:p-6">
                  <div className="flex items-center gap-2.5">
                    <Users className="size-[18px] text-accent" strokeWidth={1.8} />
                    <p className="label-mono text-muted">Leadership</p>
                  </div>
                  <h3 className="mt-4 text-[17px] font-medium leading-snug tracking-[-0.02em] text-fg">
                    Student Coordinator
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    OWASP SREC Chapter
                  </p>
                  <p className="mt-4 border-t border-line pt-3.5 text-[13.5px] leading-relaxed text-muted">
                    Working with peers on security awareness and chapter
                    initiatives.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a
                  href={PROFILE.resume}
                  download="Sarveshwaran-Krishnan-Resume.pdf"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-colors duration-300 hover:bg-accent-strong"
                >
                  <Download className="size-4" strokeWidth={2} />
                  Download résumé
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-fg"
                >
                  More on GitHub
                  <ArrowUpRight className="size-4 text-accent" strokeWidth={2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

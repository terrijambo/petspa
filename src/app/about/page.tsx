import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BUSINESS, TEAM, TEAM_INTRO, WHO_WE_ARE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Meet the groomers behind Pet Spa & Grooming in Colchester, Vermont — over ${BUSINESS.yearsCombined} years of combined experience in a quiet, clean and intimate salon.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const memberNames = TEAM.map((member) => member.name);
  const teamHeading = `${memberNames.slice(0, -1).join(", ")} & ${memberNames[memberNames.length - 1]}`;
  const coOwners = TEAM.filter((member) => member.role.startsWith("Co-owner"));
  const teamMembers = TEAM.filter((member) => !member.role.startsWith("Co-owner"));

  return (
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Meet our
            <br />
            <span className="italic text-plum-light">expert groomers.</span>
          </>
        }
        lede={TEAM_INTRO}
      />

      {/* ------------------------------------------------------------ story */}
      <section className="section bg-cream">
        <div className="mx-auto w-full max-w-3xl">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-plum-soft">The salon</p>
            <h2 className="mt-6 font-display text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.05] text-balance">
              A quiet, clean and intimate pet spa.
            </h2>
            <div className="mt-8 space-y-5 text-[1rem] leading-relaxed text-ink-soft text-pretty">
              {WHO_WE_ARE.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <p className="mt-8 rounded-2xl bg-sand p-6 text-sm leading-relaxed text-ink-soft text-pretty">
              Located at {BUSINESS.neighborhood} in {BUSINESS.city}, and grooming dogs
              from across Chittenden County for decades.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- team */}
      <section className="section bg-sand">
        <div className="mx-auto w-full max-w-5xl">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-plum-soft">The team</p>
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.02] text-balance">
              {teamHeading}
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {coOwners.map((member, i) => (
              <Reveal key={member.name} delay={i * 120}>
                <article className="flex h-full flex-col rounded-2xl bg-cream p-9 shadow-soft">
                  <h3 className="font-display text-[1.8rem] leading-none tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-[0.68rem] font-bold tracking-[0.19em] uppercase text-gold-deep">
                    {member.role}
                  </p>
                  {member.bio.length > 0 ? (
                    <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-soft text-pretty">
                      {member.bio.map((para) => (
                        <p key={para.slice(0, 24)}>{para}</p>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-6 text-sm leading-relaxed text-ink-soft text-pretty">
                      Co-owner and groomer at Pet Spa &amp; Grooming, working alongside{" "}
                      {TEAM[0].name} to keep every appointment calm, careful and
                      unhurried.
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {teamMembers.map((member, i) => (
              <Reveal key={member.name} delay={i * 90} className="h-full">
                <article className="flex h-full flex-col rounded-2xl bg-cream p-7 shadow-soft">
                  <h3 className="font-display text-[1.65rem] leading-none tracking-tight">
                    {member.name}
                  </h3>
                  <p className="mt-3 text-[0.68rem] font-bold tracking-[0.19em] uppercase text-gold-deep">
                    {member.role}
                  </p>
                  {member.bio.length > 0 ? (
                    <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-soft text-pretty">
                      {member.bio.map((para) => (
                        <p key={para.slice(0, 24)}>{para}</p>
                      ))}
                    </div>
                  ) : null}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- cta */}
      <section className="pad-x bg-plum py-[clamp(3.5rem,7vw,6rem)] text-cream">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-8">
          <p className="max-w-lg font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight text-balance">
            Contact our pet spa to introduce your dog to some new and caring friends.
          </p>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-sm font-bold tracking-wide text-plum-ink transition hover:bg-gold hover:text-cream"
          >
            <Phone size={16} strokeWidth={2.5} />
            {BUSINESS.phone}
          </a>
        </div>
      </section>
    </>
  );
}

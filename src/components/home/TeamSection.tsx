import Image from "next/image";
import { TEAM } from "@/data/vcm";
import { Reveal } from "@/components/Reveal";

export function TeamSection() {
  return (
    <section id="team" className="bg-[#101114] py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
            09 — The People
          </p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            The minds behind the momentum.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#A5A5AD]">
            Small team. Outsized impact. Every person here was handpicked for their ability to
            think, execute, and care about outcomes—not just outputs.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <Reveal
              key={member.name}
              delay={(i % 3) * 0.07}
              className="group overflow-hidden rounded-2xl border border-white/12 bg-[#191A1F]"
            >
              <div className="relative aspect-[4/4] overflow-hidden bg-[#22242B]">
                <Image
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#191A1F] via-transparent to-transparent opacity-70" />
              </div>
              <div className="p-6">
                <span className="font-mono text-xs uppercase tracking-widest text-[#FF693D]">
                  {member.role}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                  {member.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5AD]">{member.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import Recognition from "@/components/recognition";
import NowStrip from "@/components/nowstrip";
import WorkExperience from "@/components/workexperience";
import Portfolio from "@/components/portfolio";
import Skills from "@/components/skills";
import Reading from "@/components/reading";
import LeetCode from "@/components/leetcode";
import Connect from "@/components/connect";
import ScrollReveal from "@/components/scroll-reveal";
import CursorEffects from "@/components/cursor-effects";
import ScrollProgress from "@/components/scroll-progress";
import CommandPalette from "@/components/command-palette";
import Snow from "@/components/snow";
import AccentCycle from "@/components/accent-cycle";

export default function Home() {
  return (
    <div>
      <section
        id="top"
        className="mx-auto max-w-[1440px] px-5 pb-14 pt-8 lg:px-14 lg:pt-14"
      >
        <div className="label text-mute">
          Drexel CS &apos;29 · Philadelphia · Open to AI engineering roles
        </div>
        <h1 className="mt-4 font-display text-[clamp(60px,10.5vw,156px)] font-medium leading-[0.92] tracking-[-0.03em]">
          Bulat <span className="text-accent">Gareev</span>
        </h1>

        <div className="mt-14 flex flex-wrap items-start gap-x-14 gap-y-12">
          <div className="min-w-0 flex-[1_1_440px]">
            <p className="max-w-[760px] text-balance font-display text-[clamp(28px,3vw,40px)] font-medium leading-[1.12] tracking-[-0.03em]">
              I build AI-powered web and mobile apps, with a focus on testing
              and evals.
            </p>
            <p className="mt-5 max-w-[560px] font-light text-mute">
              Android engineer at URBN, now a GenAI co-op at PhoenixTeam.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/docs/BulatGareevResumeDec_26/BulatGareevResume.pdf"
                download
                className="btn btn-solid"
              >
                Download CV
              </Link>
              <Link href="https://github.com/gareev-bulat" className="btn">
                GitHub
              </Link>
              <Link
                href="https://www.linkedin.com/in/bulat-gareev-295a95338/"
                className="btn"
              >
                LinkedIn
              </Link>
              <Link href="#contact" className="btn">
                Email
              </Link>
            </div>
          </div>

          <div className="relative min-w-0 flex-[1_1_420px] lg:pl-10">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-[20px] border border-line shadow-soft">
              <Image
                src="/images/bulat_image.jpeg"
                alt="Bulat Gareev"
                fill
                priority
                sizes="380px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <Recognition />
      <NowStrip />
      <WorkExperience />
      <Portfolio />
      <Skills />
      <Reading />
      <LeetCode />
      <Connect />
      <ScrollReveal />
      <CursorEffects />
      <ScrollProgress />
      <CommandPalette />
      <Snow />
      <AccentCycle />
    </div>
  );
}

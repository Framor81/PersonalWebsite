"use client";

import Image from "next/image";

type FeaturedProject = {
  title: string;
  tagline: string;
  description: string;
  proofPoints: string[];
  tags: string[];
  linkLabel: string;
  href: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition?: string;
};

type MoreProject = {
  title: string;
  description: string;
  meta: string;
  href: string;
  imageSrc: string;
};

const featured: FeaturedProject[] = [
  {
    title: "Eyes in Motion",
    tagline: "A low-cost gaze interface for assistive mobility.",
    description:
      "I built a real-time eye-tracking system that uses an ordinary webcam to translate gaze into movement commands, then continued it as my CS senior thesis: letting users draw paths with their gaze instead of issuing constant commands, while the system reads the room around them. The project grew from a personal interest in preserving independence for people whose mobility is limited.",
    proofPoints: [
      "Earned 3rd Place in the undergraduate ACM Student Research Competition at Tapia 2025 with the first version, tested on a JetBot",
      "Rebuilt the tracker with MediaPipe and a small custom CNN trained on about 5 minutes of personal calibration data",
      "Selected the correct cell of a 3x3 grid in 112 of 135 trials",
      "Added SegFormer floor, wall, and person segmentation with movement-direction cues for the people in view",
    ],
    tags: ["Python", "MediaPipe", "OpenCV", "Computer Vision", "Accessibility"],
    linkLabel: "Read the senior thesis",
    href: "/publications/EyesInContinuedMotion_CSSeniorThesis.pdf",
    imageSrc: "/about/Robot.jpeg",
    imageAlt: "JetBot mobility platform used to test the gaze interface",
  },
  {
    title: "P-ickup",
    tagline: "Campus-scale ride matching for the trips students actually take.",
    description:
      "I cofounded and led engineering on a rideshare coordination platform for Pomona students traveling to and from regional airports. Its matching system balances overlapping travel windows, airport and terminal constraints, group size, and luggage capacity.",
    proofPoints: [
      "Reached 900+ unique student users traveling to and from regional airports",
      "Built a Python matching engine that turns time windows, destinations, terminals, group size, and baggage limits into automated ride assignments",
      "Built operations tooling in Next.js, React, and TypeScript with role-based access and explainable failure handling",
      "Generated 1,600+ matches at roughly an 88% match rate, processing 500+ submissions in a single Spring Break cycle",
      "Sold it to Pomona's student government for a $10,000 contract in a unanimous vote",
    ],
    tags: ["TypeScript", "Python", "Next.js", "Supabase", "Optimization"],
    linkLabel: "See how matching works",
    href: "https://p-ickup.com/",
    imageSrc: "/about/Pickup.jpg",
    imageAlt: "The P-ickup team at Pomona College",
  },
  {
    title: "Robot Learning in Simulation",
    tagline: "Training navigation systems before putting robots in the real world.",
    description:
      "At Pomona's ARCS Lab, I helped create dynamic simulation environments for low-cost robot research. I connected Unreal Engine, Python, and machine-learning workflows to generate data, control simulations, and test indoor navigation models.",
    proofPoints: [
      "Built environments and control tools in Unreal Engine 5 and Blender",
      "Created real-time communication between Unreal Engine and Python using OSC",
      "Improved an image-classification model from 22% to 61.2% through iterative experiments",
      "Contributed to research presented at the 2023 and 2024 Southern California Robotics Symposiums",
    ],
    tags: ["Unreal Engine 5", "Python", "PyTorch", "FastAI", "Simulation"],
    linkLabel: "View the research",
    href: "/publications/SCR2024Submission.pdf",
    imageSrc: "/publications/2023Poster.jpg",
    imageAlt: "ARCS Lab research poster on Unreal Engine 5 robot simulation",
  },
  {
    title: "Strum Coach",
    tagline: "A guitar practice app that listens to you play.",
    description:
      "A browser app I built to practice guitar. It grades your strumming against the beat through the mic and tells you whether you played the right chord. All of the signal processing is written from scratch and runs locally, so nothing is uploaded.",
    proofPoints: [
      "Grades each strum as on time, early, late, missed, or extra, with a replayable timing chart",
      "Recognizes chords by fitting each string's harmonics to the sound, across a 58-chord library",
      "Measures audio latency from the metronome clicks on every take instead of trusting the browser",
      "About 9,000 lines of TypeScript with 137 tests on synthesized audio",
    ],
    tags: ["TypeScript", "Web Audio", "Signal Processing", "MediaPipe"],
    linkLabel: "Try it live",
    href: "/strum",
    imageSrc: "/projects/strum-coach.png",
    imagePosition: "28% center",
    imageAlt: "Strum Coach strumming practice screen with the arrow guide",
  },
];

// Compact cards for other valid projects. Add new entries here as they mature.
const moreProjects: MoreProject[] = [
  {
    title: "Cenzis",
    description: "Feedback widget that sorts reports from a note and screenshot, about 7x faster than Claude Haiku 5.5 at similar accuracy.",
    meta: "Live demo",
    href: "https://cenzis-jev-demo.vercel.app",
    imageSrc: "/projects/cenzis.jpg",
  },
  {
    title: "OpenArena",
    description: "Free browser platform for 2 to 4 player Commander card games.",
    meta: "Contributor",
    href: "https://openarena-jack.duckdns.org/",
    imageSrc: "/projects/openarena.jpg",
  },
  {
    title: "3D Museum",
    description: "A personal museum of saved artwork you can walk through in 3D.",
    meta: "In progress",
    href: "https://museum.franciscomoralespuente.com/",
    imageSrc: "/projects/3dmuseum.jpg",
  },
  {
    title: "UnrealCV",
    description: "Merged C++ commands for changing object materials in Unreal Engine scenes.",
    meta: "Open source",
    href: "https://github.com/unrealcv/unrealcv/pull/328",
    imageSrc: "/projects/unrealcv.jpg",
  },
  {
    title: "BoxSim",
    description: "Draw to-scale paths in Unreal Engine 5 for a simulated robot to follow.",
    meta: "In progress",
    href: "https://github.com/Framor81/BoxSim",
    imageSrc: "/projects/boxsim.jpg",
  },
];

function ProjectLink({ href, label }: { href: string; label: string }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-foreground transition-colors"
    >
      {label}
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
      </svg>
    </a>
  );
}

export default function Projects() {
  return (
    <div className="w-full space-y-6">
      {/* Featured projects */}
      <div className="divide-y divide-white/10">
        {featured.map((project, idx) => (
          <article
            key={project.title}
            className="group grid grid-cols-1 md:grid-cols-[minmax(0,300px)_1fr] md:items-center gap-6 md:gap-12 py-12 first:pt-4"
          >
            <a
              href={project.href}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="relative block aspect-[4/3] md:aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-zinc-900"
              aria-label={`${project.title}: ${project.linkLabel}`}
            >
              {project.imageSrc && (
                <Image
                  src={project.imageSrc}
                  alt={project.imageAlt ?? project.title}
                  fill
                  style={{ objectPosition: project.imagePosition ?? "center" }}
                  className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              )}
            </a>

            <div className="min-w-0">
              <div className="flex items-baseline gap-3 -mt-1">
                <span className="text-sm tabular-nums text-zinc-500">{String(idx + 1).padStart(2, "0")}</span>
                <h3 className="text-[28px] leading-none font-semibold text-foreground">{project.title}</h3>
              </div>
              <p className="mt-3 text-lg text-zinc-50 font-medium leading-snug">{project.tagline}</p>
              <p className="mt-3 text-[15px] text-zinc-300 leading-7 max-w-prose">{project.description}</p>

              <h4 className="mt-6 mb-2.5 text-xs font-semibold uppercase tracking-[0.12em] !text-zinc-400">Highlights</h4>
              <ul className="space-y-2">
                {project.proofPoints.map((point, i) => (
                  <li key={i} className="flex gap-3 text-[15px] text-zinc-100 leading-6">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff753e]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Built with">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-white/15 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-zinc-200"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <ProjectLink href={project.href} label={project.linkLabel} />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* More projects */}
      <div className="pt-8 border-t border-white/10">
        <h3 className="!text-zinc-400 text-sm font-medium uppercase tracking-[0.14em] mb-4">More projects</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-7">
          {moreProjects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block focus:outline-none"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-zinc-900">
                <Image
                  src={project.imageSrc}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3">
                <h4 className="text-[15px] font-semibold text-zinc-100 group-hover:text-white group-focus-visible:underline">
                  {project.title}
                  <span
                    aria-hidden="true"
                    className="inline-block ml-1.5 text-zinc-500 transition-transform duration-200 ease-out motion-safe:group-hover:translate-x-0.5 group-hover:text-[#ff753e]"
                  >
                    ↗
                  </span>
                </h4>
                <span className="text-xs text-zinc-500 shrink-0">{project.meta}</span>
              </div>
              <p className="mt-1 text-sm text-zinc-400 leading-snug">{project.description}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

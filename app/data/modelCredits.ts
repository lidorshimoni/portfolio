/**
 * Third-party 3D models behind the hero turntable loops.
 *
 * The hero loops are pre-rendered turntables of third-party models used as
 * visual stand-ins; they are illustrations, not renders of Lidor's own
 * builds. Each slide links to Lidor's closest related project, and full
 * attribution (TASL: Title, Author, Source, License) lives on /credits/,
 * linked from the footer, per CC BY 4.0 and Apache-2.0 notice requirements.
 * Licenses verified against the Sketchfab API and GitHub on 2026-10-25.
 */
export type ModelCredit = {
  slideId: string;
  modelTitle: string;
  creator: string;
  creatorUrl: string;
  sourceUrl: string;
  licenseLabel: string;
  licenseUrl: string;
  note: string;
  projectHref: string;
  projectTitle: string;
};

export const MODEL_CREDITS: ModelCredit[] = [
  {
    slideId: "arm",
    modelTitle: "SO-ARM100 (SO-101) official CAD",
    creator: "TheRobotStudio",
    creatorUrl: "https://github.com/TheRobotStudio",
    sourceUrl: "https://github.com/TheRobotStudio/SO-ARM100",
    licenseLabel: "Apache-2.0",
    licenseUrl: "https://www.apache.org/licenses/LICENSE-2.0",
    note: "Rendered from the official open-source CAD of the arm Lidor actually builds.",
    projectHref: "/projects/sys_39/",
    projectTitle: "SO-101 AUTONOMOUS ARM",
  },
  {
    slideId: "plane",
    modelTitle: "Spitfire",
    creator: "manilov.ap",
    creatorUrl: "https://sketchfab.com/manilov.ap",
    sourceUrl: "https://sketchfab.com/3d-models/spitfire-3e20bf74f3d448d8ae53616a2f15c8d8",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in model, not Lidor's build.",
    projectHref: "/projects/sys_48/",
    projectTitle: "SPITFIRE FOAM BOARD PLANE",
  },
  {
    slideId: "printer",
    modelTitle: "01 MAIN ASM Ender 3 Pro",
    creator: "aarin1304",
    creatorUrl: "https://sketchfab.com/aarin1304",
    sourceUrl: "https://sketchfab.com/3d-models/01-main-asm-ender-3-pro-25accd3c8aeb47f68f49dae693f049e0",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in model, not one of Lidor's printers.",
    projectHref: "/projects/sys_10/",
    projectTitle: "CUSTOM 3D PRINTERS & MODS",
  },
  {
    slideId: "engine",
    modelTitle: "Animated Engine V8",
    creator: "meeww",
    creatorUrl: "https://sketchfab.com/meeww",
    sourceUrl: "https://sketchfab.com/3d-models/animated-engine-v8-b0dbf778b81e4afba4edf11336e2a099",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in illustration; Lidor has no engine project, so this slide links to the full project archive.",
    projectHref: "/projects/",
    projectTitle: "SYSTEMS REGISTRY (ALL PROJECTS)",
  },
  {
    slideId: "scope",
    modelTitle: "Reflector telescope",
    creator: "GhInko",
    creatorUrl: "https://sketchfab.com/GhInko",
    sourceUrl: "https://sketchfab.com/3d-models/reflector-telescope-62549e8c60d24ee5adb2a01a2c226a03",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in model, not Lidor's build.",
    projectHref: "/projects/sys_06/",
    projectTitle: "NEWTONIAN TELESCOPE",
  },
  {
    slideId: "tesla",
    modelTitle: "Tesla Coil",
    creator: "Pretend Labs",
    creatorUrl: "https://sketchfab.com/pretendlabs",
    sourceUrl: "https://sketchfab.com/3d-models/tesla-coil-ebf82bbb494e43388fee954d8359011e",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in model; the animated arcs are an illustration.",
    projectHref: "/projects/sys_24/",
    projectTitle: "RESONANT AIR-CORE TESLA COIL",
  },
  {
    slideId: "crt",
    modelTitle: "Retro CRT TV",
    creator: "meipal",
    creatorUrl: "https://sketchfab.com/ashabbugaev12",
    sourceUrl: "https://sketchfab.com/3d-models/retro-crt-tv-6bc462b233ce4c78904dfcadf5123e29",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in model; the on-screen vector trace is an illustration.",
    projectHref: "/projects/sys_27/",
    projectTitle: "CRT TV VECTOR OSCILLOSCOPE",
  },
  {
    slideId: "hackrf",
    modelTitle: "Hack RF",
    creator: "Aleksander Buzlaev",
    creatorUrl: "https://sketchfab.com/aleksander2020",
    sourceUrl: "https://sketchfab.com/3d-models/hack-rf-c6eafb5edd4040eaad2330a59294f859",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in model; the helical antenna is an illustration.",
    projectHref: "/projects/sys_07/",
    projectTitle: "HACKRF ONE: RF AUDIT & NOAA",
  },
  {
    slideId: "drone",
    modelTitle: "FPV Racing Drone",
    creator: "jbabs",
    creatorUrl: "https://sketchfab.com/jbabs",
    sourceUrl: "https://sketchfab.com/3d-models/fpv-racing-drone-22f2ba667d6a4b7eaebd05539cb9ffb9",
    licenseLabel: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Stand-in model, not Lidor's build.",
    projectHref: "/projects/sys_17/",
    projectTitle: "CUSTOM FPV RACER DRONES",
  },
];

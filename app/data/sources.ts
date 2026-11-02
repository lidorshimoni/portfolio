// The channels Lidor actually watches and recommends, arranged as workbench
// stations. List approved by Lidor (WhatsApp, Oct 25 2026).
// handle: YouTube @handle when verified; null renders a non-linked letter tile.

export interface SourceChannel {
  name: string;
  handle: string | null;
}

export interface SourceStation {
  id: string;
  name: string;
  tag: string;
  color: string;
  hint: string;
  channels: SourceChannel[];
}

export const SOURCE_STATIONS: SourceStation[] = [
  {
    id: "mon",
    name: "THE_MONITOR",
    tag: "CODE_AI_GAMES",
    color: "#33e3e8",
    hint: "browse the channels on the screen",
    channels: [
      { name: "Sebastian Lague", handle: "sebastianlague" },
      { name: "The Cherno", handle: "thecherno" },
      { name: "Two Minute Papers", handle: "twominutepapers" },
      { name: "Fireship", handle: "fireship" },
      { name: "AI Search", handle: null },
      { name: "Seytonic", handle: "seytonic" },
      { name: "soiboi soft", handle: null },
      { name: "Blackthornprod", handle: "blackthornprod" },
      { name: "Brackeys", handle: "brackeys" },
      { name: "Code Bullet", handle: "codebullet" },
      { name: "sentdex", handle: "sentdex" },
      { name: "SimonDev", handle: null },
      { name: "Guided Hacking", handle: "guidedhacking" },
      { name: "The Coding Train", handle: "thecodingtrain" },
      { name: "LiveOverflow", handle: "liveoverflow" },
    ],
  },
  {
    id: "rob",
    name: "ROBOT_BAY",
    tag: "ROBOTS_DRONES_SPACE",
    color: "#ff3d8b",
    hint: "lift the card by the robot arm",
    channels: [
      { name: "Robotic Systems Lab (ETH)", handle: null },
      { name: "How To Mechatronics", handle: "howtomechatronics" },
      { name: "Nicholas Rehm", handle: "nicholasrehm" },
      { name: "NVIDIA Developer", handle: "nvidiadeveloper" },
      { name: "AeroStuff FPV", handle: null },
      { name: "OpenDrone", handle: null },
      { name: "Boston Dynamics", handle: "bostondynamics" },
      { name: "PRO ROBOTS", handle: null },
      { name: "BPS.space", handle: "bpspace" },
    ],
  },
  {
    id: "sld",
    name: "SOLDER_STATION",
    tag: "ELECTRONICS",
    color: "#ffe14d",
    hint: "open the electronics drawer",
    channels: [
      { name: "ElectroBOOM", handle: "electroboom" },
      { name: "GreatScott!", handle: "greatscott" },
      { name: "Electronoobs", handle: "electronoobs" },
      { name: "DiodeGoneWild", handle: "diodegonewild" },
      { name: "Carl Bugeja", handle: "carlbugeja" },
    ],
  },
  {
    id: "bnch",
    name: "THE_BENCH",
    tag: "BUILD_AND_INVENT",
    color: "#ff3d8b",
    hint: "see what is clamped down this week",
    channels: [
      { name: "Stuff Made Here", handle: "stuffmadehere" },
      { name: "Zack Freedman", handle: "zackfreedman" },
      { name: "The Thought Emporium", handle: "thethoughtemporium" },
      { name: "Tech Ingredients", handle: "techingredients" },
      { name: "Xyla Foxlin", handle: "xylafoxlin" },
      { name: "Applied Science", handle: "appliedscience" },
      { name: "colinfurze", handle: "colinfurze" },
      { name: "MARKO", handle: null },
      { name: "Greer Viau", handle: null },
      { name: "Mark Rober", handle: "markrober" },
      { name: "Integza", handle: "integza" },
      { name: "James Bruton", handle: "jamesbruton" },
      { name: "Michael Reeves", handle: "michaelreeves" },
      { name: "JLaservideo", handle: "jlaservideo" },
      { name: "Advanced Tinkering", handle: null },
      { name: "From Scratch", handle: null },
      { name: "HTX Studio", handle: null },
      { name: "ZURAD", handle: null },
      { name: "Simone Giertz", handle: "simonegiertz" },
      { name: "I did a thing", handle: "ididathing" },
      { name: "ProjectAir", handle: "projectair" },
      { name: "This Old Tony", handle: "thisoldtony" },
      { name: "Will Cogley", handle: "willcogley" },
    ],
  },
  {
    id: "p3d",
    name: "PRINTER_3D",
    tag: "PRINTING_AND_CAD",
    color: "#33e3e8",
    hint: "check what is on the build plate",
    channels: [
      { name: "3D Printing Nerd", handle: "3dprintingnerd" },
      { name: "SOLIDWORKS", handle: "solidworks" },
    ],
  },
  {
    id: "sci",
    name: "SCIENCE_SHELF",
    tag: "SCIENCE_AND_ENGINEERING",
    color: "#ffe14d",
    hint: "pull a book from the shelf",
    channels: [
      { name: "SmarterEveryDay", handle: "smartereveryday" },
      { name: "Veritasium", handle: "veritasium" },
      { name: "3Blue1Brown", handle: "3blue1brown" },
      { name: "Kurzgesagt", handle: "kurzgesagt" },
      { name: "Vsauce", handle: "vsauce" },
      { name: "Practical Engineering", handle: "practicalengineering" },
      { name: "Real Engineering", handle: "realengineering" },
      { name: "The Action Lab", handle: "theactionlab" },
      { name: "Tom Scott", handle: "tomscott" },
    ],
  },
];

export const SOURCE_CHANNEL_COUNT = SOURCE_STATIONS.reduce(
  (n, s) => n + s.channels.length,
  0
);

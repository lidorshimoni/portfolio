export interface ProjectLink {
  label: string;
  url: string;
  type?: "github" | "hackaday" | "hackster" | "pypi" | "live" | "docs";
}

export interface ProjectImage {
  src: string;
  caption: string;
  video?: string; // optional mp4; src is then used as the poster frame
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export type ProjectCategory = 
  | "ALL"
  | "HARDWARE & FABRICATION"
  | "TOOLS I BUILT"
  | "ROBOTICS & AEROSPACE"
  | "RF, EMBEDDED & SECURITY"
  | "SOFTWARE & SYSTEMS";

export type SchematicType =
  | "robot-titan"
  | "ct-scanner"
  | "cloud-chamber"
  | "shelfie"
  | "spot-welder"
  | "telescope"
  | "hackrf-sdr"
  | "furnace"
  | "lichtenberg"
  | "3d-printer"
  | "cnc-laser"
  | "rc-esp32"
  | "rc-3dprint"
  | "rc-hotwire"
  | "rc-wing"
  | "face-dcgan"
  | "vae"
  | "fpv"
  | "drone"
  | "flysky"
  | "pwnagotchi"
  | "deauther"
  | "homeassistant"
  | "octoprint"
  | "tesla-coil"
  | "electrolysis"
  | "psu"
  | "crt-vector"
  | "fire-cnn"
  | "icy-tower-neat"
  | "pneumonia-xray"
  | "kernel"
  | "tir-erp"
  | "ai-enterprise"
  | "robot-arm"
  | "so101-arm"
  | "hdd"
  | "wings"
  | "rover"
  | "generic";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tags: string[];
  year: string;
  status: string;
  featured?: boolean;
  shortDescription: string;
  detailedDescription: string;
  technicalSpecs: ProjectSpec[];
  highlights: string[];
  schematicType: SchematicType;
  links: ProjectLink[];
  images?: ProjectImage[];
}

export const CATEGORIES: ProjectCategory[] = [
  "ALL",
  "HARDWARE & FABRICATION",
  "TOOLS I BUILT",
  "ROBOTICS & AEROSPACE",
  "RF, EMBEDDED & SECURITY",
  "SOFTWARE & SYSTEMS"
];

export const PROJECTS: Project[] = [
  {
    id: "SYS_01",
    title: "TINY TITAN",
    subtitle: "GUINNESS WORLD RECORD ATTEMPT, 95MM HUMANOID (CONCLUDED)",
    category: "ROBOTICS & AEROSPACE",
    tags: ["BLE-NORDIC", "WITMOTION", "REVERSE-ENGINEERING", "PYTHON", "3D-PRINTING", "MICRO-SERVOS"],
    year: "2024",
    status: "PROTOTYPE_VERIFIED",
    featured: true,
    shortDescription: "Ultra-miniature 95mm humanoid robot built as a Guinness World Record attempt (concluded). Reverse-engineered the proprietary WitMotion binary protocol over UART and BLE Nordic UART Service, creating custom Python drivers published to PyPI.",
    detailedDescription: "Designed and built to challenge the Guinness World Record for the smallest humanoid robot (then 141mm; at 95mm it was 32% smaller, but a 57.676mm robot claimed the record before verification concluded - attempt concluded, no record held). Powered by 2g sub-micro servos and an all-in-one WitMotion 16-channel Bluetooth PWM driver board stepped up from dual 200mAh 1S LiPo cells. When vendor software proved inadequate and restricted, reverse-engineered the serial protocol by packet sniffing, identified the 5-byte motor command packet, and bypassed Android restrictions by reverse-engineering Nordic UART Service (NUS) over BLE on iOS. Authored and published two open-source Python drivers on PyPI enabling full wireless teleoperation.",
    technicalSpecs: [
      { label: "Height", value: "95 mm" },
      { label: "Controller", value: "WitMotion 16CH BLE PWM Board" },
      { label: "Power Subsystem", value: "2x 200mAh 1S LiPo + Mini 5V Boost" },
      { label: "Protocol", value: "5-byte binary packet over Nordic UART BLE" },
      { label: "Libraries Published", value: "Witmotion16chServoDriverV2, NordicUARTSerialDriver" }
    ],
        highlights: [
      "Guinness World Record attempt for the smallest humanoid robot (then 141mm): 95mm, 32% smaller - concluded when the record moved to 57.676mm before verification completed.",
      "Reverse-engineered proprietary binary UART protocol via serial hex packet sniffing.",
      "Implemented a polymorphic Python communication module matching PySerial for serial and BLE transparency.",
      "Custom 3D-printed chassis with tight tolerances and wide footprint feet for balance stability.",
      "Featured on Hackaday and Hackster.io."
    ],
    schematicType: "robot-titan",
        links: [
      { label: "HACKADAY_FEATURE", url: "https://hackaday.com/2024/05/23/almost-breaking-the-world-record-for-the-tiniest-humanoid-robot-but-not-quite/", type: "hackaday" },
      { label: "HACKADAY_IO_LOGS", url: "https://hackaday.io/project/196228-smallest-humanoid-robot-world-record-almost/details", type: "hackaday" },
      { label: "HACKSTER_ARTICLE", url: "https://www.hackster.io/news/lidor-shimoni-s-tiny-titan-was-the-world-s-smallest-humanoid-robot-for-a-brief-while-at-least-f0d7d16466ed", type: "hackster" },
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/TinyTitan", type: "github" },
      { label: "PYPI_WITMOTION", url: "https://pypi.org/project/Witmotion16chServoDriverV2/", type: "pypi" },
      { label: "PYPI_NORDIC_UART", url: "https://pypi.org/project/NordicUARTSerialDriver/", type: "pypi" },
      { label: "GITHUB_WITMOTION_DRIVER", url: "https://github.com/lidorshimoni/Witmotion16chServoDriverV2", type: "github" },
      { label: "GITHUB_NORDIC_UART_DRIVER", url: "https://github.com/lidorshimoni/NordicUARTSerialDriver", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_01/hero-handheld.jpg", caption: "95MM TINY TITAN, HAND-HELD FOR SCALE" },
      { src: "/assets/projects/sys_01/marble-front.jpg", caption: "ASSEMBLED PROTOTYPE, FRONT PROFILE" },
      { src: "/assets/projects/sys_01/marble-kneel.jpg", caption: "POSE ARTICULATION TEST" },
      { src: "/assets/projects/sys_01/witmotion-board.png", caption: "WITMOTION 16CH BLE SERVO DRIVER BOARD" },
      { src: "/assets/projects/sys_01/pc-software.png", caption: "VENDOR PC UTILITY (REPLACED BY CUSTOM DRIVERS)" },
      { src: "/assets/projects/sys_01/tt-hand-2.jpg", caption: "TINY TITAN, HAND-HELD - ALTERNATE VIEW" },
      { src: "/assets/projects/sys_01/tt-hand-3.jpg", caption: "TINY TITAN, REAR VIEW ON PALM" },
      { src: "/assets/projects/sys_01/tt-hand-4.jpg", caption: "TINY TITAN, SIDE VIEW ON PALM" },
      { src: "/assets/projects/sys_01/orig-58.jpg", caption: "RED BIPED ROBOT - 01" },
      { src: "/assets/projects/sys_01/orig-114.jpg", caption: "RED BIPED ROBOT - 02" },
      { src: "/assets/projects/sys_01/orig-260.jpg", caption: "RED BIPED ROBOT - 03" },
      { src: "/assets/projects/sys_01/orig-261.jpg", caption: "RED BIPED ROBOT - 04" },
      { src: "/assets/projects/sys_01/orig-262.jpg", caption: "RED BIPED ROBOT - 05" },
      { src: "/assets/projects/sys_01/orig-263.jpg", caption: "RED BIPED ROBOT - 06" },
      { src: "/assets/projects/sys_01/orig-264.jpg", caption: "RED BIPED ROBOT - 07" },
      { src: "/assets/projects/sys_01/orig-265.jpg", caption: "RED BIPED ROBOT - 08" },
      { src: "/assets/projects/sys_01/orig-266.jpg", caption: "RED BIPED ROBOT - 09" },
      { src: "/assets/projects/sys_01/orig-267.jpg", caption: "RED BIPED ROBOT - 10" },
      { src: "/assets/projects/sys_01/orig-268.jpg", caption: "RED BIPED ROBOT - 11" },
      { src: "/assets/projects/sys_01/orig-269.jpg", caption: "RED BIPED ROBOT - 12" },
      { src: "/assets/projects/sys_01/orig-270.jpg", caption: "RED BIPED ROBOT - 13" },
      { src: "/assets/projects/sys_01/orig-271.jpg", caption: "RED BIPED ROBOT - 14" },
      { src: "/assets/projects/sys_01/orig-272.jpg", caption: "RED BIPED ROBOT - 15" },
      { src: "/assets/projects/sys_01/orig-273.jpg", caption: "RED BIPED ROBOT - 16" },
      { src: "/assets/projects/sys_01/orig-274.jpg", caption: "RED BIPED ROBOT - 17" },
      { src: "/assets/projects/sys_01/orig-275.jpg", caption: "RED BIPED ROBOT - 18" },
      { src: "/assets/projects/sys_01/orig-276.jpg", caption: "RED BIPED ROBOT - 19" },
      { src: "/assets/projects/sys_01/orig-277.jpg", caption: "RED BIPED ROBOT - 20" },
      { src: "/assets/projects/sys_01/orig-70.jpg", caption: "RED BIPED ROBOT - 070" },
      { src: "/assets/projects/sys_01/orig-75.jpg", caption: "RED BIPED ROBOT - 075" },
      { src: "/assets/projects/sys_01/orig-79.jpg", caption: "RED BIPED ROBOT - 079" },
      { src: "/assets/projects/sys_01/orig-108.jpg", caption: "RED BIPED ROBOT - 108" },
      { src: "/assets/projects/sys_01/orig-363.jpg", caption: "RED BIPED ROBOT - 363" },
      { src: "/assets/projects/sys_01/orig-369.jpg", caption: "RED BIPED ROBOT - 369" }
    ]
  },
  {
    id: "SYS_02",
    title: "BENCHTOP CT SCANNER",
    subtitle: "EXPERIMENTAL IMAGING PROJECT",
    category: "TOOLS I BUILT",
    tags: ["X-RAY", "TOMOGRAPHY"],
    year: "2023",
    status: "PROJECT",
    featured: true,
    shortDescription: "A benchtop computed tomography (CT) scanner project.",
    detailedDescription: "A benchtop CT scanner project. Detailed build documentation has not been published yet.",
    technicalSpecs: [
      { label: "Type", value: "Benchtop CT Scanner" }
    ],
    highlights: [
      "Experimental imaging hardware project."
    ],
    schematicType: "ct-scanner",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_03",
    title: "DIFFUSION CLOUD CHAMBER",
    subtitle: "THERMOELECTRIC PARTICLE DETECTOR WITH ELECTROSTATIC SWEEP",
    category: "TOOLS I BUILT",
    tags: ["PELTIER", "HIGH-VOLTAGE", "RADIATION-PHYSICS"],
    year: "2023",
    status: "OPERATIONAL",
    featured: true,
    shortDescription: "Continuous diffusion cloud chamber that visualizes charged-particle tracks, cooled by stacked Peltier modules - no liquid nitrogen or dry ice.",
    detailedDescription: "Built a continuously operating diffusion cloud chamber for observing subatomic particle tracks at atmospheric pressure. A thermoelectric (Peltier) cooling stack drives the baseplate to sub-zero temperatures while isopropyl alcohol vapor forms a supersaturated layer in which particle trails condense; an electric clearing field keeps the active volume free of background ions.",
    technicalSpecs: [
      { label: "Cooling", value: "Stacked Peltier (Thermoelectric) Modules" },
      { label: "Working Fluid", value: "Isopropyl Alcohol" },
      { label: "Clearing Field", value: "Electrostatic Grid" }
    ],
    highlights: [
      "Continuous operation without cryogens.",
      "Real-time subatomic particle track visualization."
    ],
    schematicType: "cloud-chamber",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_03/img72.jpg", caption: "TEC1-12706 PELTIER STACK - COLD STAGE ASSEMBLY" },
      { src: "/assets/projects/sys_03/img82.jpg", caption: "PELTIER COLD-STAGE ICE-BATH CALIBRATION TEST" },
      { src: "/assets/projects/sys_03/orig-159.jpg", caption: "PELTIER THERMOELECTRIC MODULES" },
      { src: "/assets/projects/sys_03/orig-241.jpg", caption: "DRIVER IN CLEAR BOWL WITH ELECTRONICS" }
    ]
  },
  {
    id: "SYS_05",
    title: "MOT SPOT WELDER",
    subtitle: "MICROWAVE-TRANSFORMER BATTERY TAB WELDER",
    category: "TOOLS I BUILT",
    tags: ["HIGH-CURRENT", "SPOT-WELDING"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Battery tab spot welder built around a salvaged microwave oven transformer.",
    detailedDescription: "Built a battery tab spot welder around a microwave oven transformer. The transformer sits in a welded, powder-coated black steel box with a foam-grip carry handle, and two hinged electrode arms reach out to squeeze and weld the tab.",
    technicalSpecs: [
      { label: "Core", value: "Salvaged Microwave Oven Transformer" },
      { label: "Use", value: "Battery Tab Welding" }
    ],
    highlights: [
      "Built around a salvaged microwave oven transformer.",
      "Welded and painted steel enclosure with a carry handle.",
      "Hinged two-arm electrode."
    ],
    schematicType: "spot-welder",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_05/5-spot-welder-1.jpg", caption: "THE FINISHED WELDER - ELECTRODE ARMS EXTENDED" },
      { src: "/assets/projects/sys_05/8-spot-welder-2.jpg", caption: "TOP VIEW - HANDLE, HINGE AND POWER CABLE" },
      { src: "/assets/projects/sys_05/img74.jpg", caption: "DONOR MICROWAVE - MOT TRANSFORMER HARVEST" }
    ]
  },
  {
    id: "SYS_06",
    title: "NEWTONIAN TELESCOPE",
    subtitle: "MY FIRST REFLECTING TELESCOPE BUILD",
    category: "HARDWARE & FABRICATION",
    tags: ["OPTICS", "ASTRONOMY", "CAD-SIMULATION"],
    year: "2023",
    status: "FIRST_BUILD",
    shortDescription: "My first Newtonian reflecting telescope, with a static analysis and topology-optimization (generative design) study of the upper focuser ring.",
    detailedDescription: "A Newtonian reflecting telescope - my first. The project repository holds a static analysis and a topology-optimization (generative design) study of the upper focuser ring.",
    technicalSpecs: [
      { label: "Optical Layout", value: "Newtonian Reflector" },
      { label: "Study", value: "Static Analysis + Topology Optimization (Upper Focuser Ring)" }
    ],
    highlights: [
      "First Newtonian telescope build.",
      "Generative-design study of the focuser ring."
    ],
    schematicType: "telescope",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/NewtonianTelescope", type: "github" }
    ]
  },
  {
    id: "SYS_07",
    title: "HACKRF ONE: RF AUDIT & NOAA",
    subtitle: "SUB-GHZ REPLAY ATTACKS & ORBITAL SATELLITE GROUND STATION",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["SDR", "HACKRF-ONE", "SATELLITE-APT", "QFH-ANTENNA"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Software-defined radio work with a HackRF One: a hand-built QFH antenna for NOAA weather-satellite reception, and sub-GHz signal capture and analysis with Universal Radio Hacker.",
    detailedDescription: "Used a HackRF One transceiver for satellite reception and RF security research. Built a quadrifilar helix (QFH) antenna for the NOAA polar-orbiting weather satellites' APT downlink and decoded the transmissions into weather imagery. On the security side, captured and analyzed sub-GHz ISM-band keyfob transmissions with Universal Radio Hacker (URH).",
    technicalSpecs: [
      { label: "SDR", value: "HackRF One" },
      { label: "Antenna", value: "Hand-Built Quadrifilar Helix (QFH)" },
      { label: "Satellites", value: "NOAA APT Downlink" },
      { label: "Analysis", value: "Universal Radio Hacker (URH), Sub-GHz ISM" }
    ],
    highlights: [
      "Received and decoded NOAA weather-satellite imagery.",
      "Analyzed sub-GHz keyfob transmissions."
    ],
    schematicType: "hackrf-sdr",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_08",
    title: "ELECTRIC FOUNDRY",
    subtitle: "RESISTANCE FURNACE FOR ALUMINUM & COPPER CASTING",
    category: "TOOLS I BUILT",
    tags: ["FOUNDRY", "PID-CONTROLLER", "CASTING"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Electric resistance foundry for melting and casting aluminum and other non-ferrous metals, with PID temperature control.",
    detailedDescription: "Built an electric foundry for melting non-ferrous metals for casting. A resistance heating element inside an insulated enclosure is regulated by a PID temperature controller with a thermocouple and solid-state relay.",
    technicalSpecs: [
      { label: "Heating", value: "Electric Resistance Element" },
      { label: "Control", value: "PID + Thermocouple + Solid-State Relay" },
      { label: "Use", value: "Aluminum Casting" }
    ],
    highlights: [
      "Electric melting without gas burners.",
      "Cast custom aluminum parts."
    ],
    schematicType: "furnace",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_08/16-furnace-4.jpg", caption: "FINISHED FURNACE - BRICK WALLS ON A STEEL STAND, SOLID-STATE RELAYS AT THE BASE" },
      { src: "/assets/projects/sys_08/15-furnace-3.jpg", caption: "INSIDE THE CHAMBER - COILED HEATING ELEMENT ALONG THE WALLS" },
      { src: "/assets/projects/sys_08/13-furnace-2.jpg", caption: "EMPTY BRICK CHAMBER WITH CERAMIC-INSULATED LEAD" },
      { src: "/assets/projects/sys_08/7-furnace-1.jpg", caption: "INSULATING BRICK LID OVER THE STEEL FRAME" },
      { src: "/assets/projects/sys_08/orig-38.jpg", caption: "BRICK STACK WITH TAPE MEASURE" },
      { src: "/assets/projects/sys_08/orig-323.jpg", caption: "BRICK STACK - 01" },
      { src: "/assets/projects/sys_08/orig-324.jpg", caption: "BRICK STACK - 02" },
      { src: "/assets/projects/sys_08/orig-325.jpg", caption: "BRICK STACK - 03" },
      { src: "/assets/projects/sys_08/orig-326.jpg", caption: "BRICK STACK - 04" }
    ]
  },
  {
    id: "SYS_09",
    title: "HIGH-VOLTAGE LICHTENBERG RIG",
    subtitle: "FRACTAL HIGH-VOLTAGE WOOD BURNING",
    category: "TOOLS I BUILT",
    tags: ["HIGH-VOLTAGE", "FRACTAL-BURNING"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "High-voltage Lichtenberg wood-burning rig driven by a microwave oven transformer, producing fractal burn figures in wood.",
    detailedDescription: "Built a high-voltage rig for burning Lichtenberg fractal figures into wood. A microwave oven transformer drives current through dampened wood; the discharge carbonizes branching, lightning-like channels along the grain.",
    technicalSpecs: [
      { label: "Source", value: "Microwave Oven Transformer" },
      { label: "Method", value: "High-Voltage Discharge on Wood" },
      { label: "Output", value: "Fractal Lichtenberg Figures" }
    ],
    highlights: [
      "Fractal discharge figures preserved as art panels."
    ],
    schematicType: "lichtenberg",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_09/img73.jpg", caption: "LICHTENBERG FRACTAL DISCHARGE IN WOOD - PANEL 01" },
      { src: "/assets/projects/sys_09/img75.jpg", caption: "LICHTENBERG FRACTAL DISCHARGE IN WOOD - PANEL 02" },
      { src: "/assets/projects/sys_09/img78.jpg", caption: "LICHTENBERG FRACTAL DISCHARGE IN WOOD - PANEL 03" },
      { src: "/assets/projects/sys_09/orig-183.jpg", caption: "LICHTENBERG BURNS IN WOOD - PANEL" },
      { src: "/assets/projects/sys_09/video-185.jpg", video: "/assets/projects/sys_09/video-185.mp4", caption: "VIDEO - HIGH-VOLTAGE WOOD BURNING" },
      { src: "/assets/projects/sys_09/orig-187.jpg", caption: "MICROWAVE OVEN FOR THE HV RIG" },
      { src: "/assets/projects/sys_09/orig-198.jpg", caption: "LICHTENBERG BURNS IN WOOD - OUTDOORS" }
    ]
  },
  {
    id: "SYS_10",
    title: "CUSTOM 3D PRINTERS & MODS",
    subtitle: "BUILT & UPGRADED FDM MACHINES",
    category: "HARDWARE & FABRICATION",
    tags: ["FDM", "MODS", "UPGRADES", "PROTOTYPING"],
    year: "2023",
    featured: true,
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "3D printers built, rebuilt and heavily upgraded over the years, with printed brackets and custom mods - the manufacturing engine behind the robotics, drone and RC projects here.",
    detailedDescription: "A series of FDM printers built and upgraded over the years: printed brackets and structural mods, motion and wiring work, and heated-bed tuning. They serve as the rapid-manufacturing engine behind the robotics, drone and RC projects on this site.",
    technicalSpecs: [
      { label: "Motion", value: "Leadscrew Z + Belted X/Y" },
      { label: "Mods", value: "Printed Brackets & Custom Parts" },
      { label: "Role", value: "Rapid Prototyping for Robotics & RC Parts" }
    ],
    highlights: [
      "Built and upgraded multiple printers with printed mods.",
      "Manufacturing engine for the site's hardware projects."
    ],
    schematicType: "3d-printer",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_10/img66.jpg", caption: "CUSTOM PRINTER - GANTRY & HEATED BED" },
      { src: "/assets/projects/sys_10/img84.jpg", caption: "CUSTOM PRINTER - FULL FRAME, MID-PRINT" },
      { src: "/assets/projects/sys_10/img83.jpg", caption: "PRINT IN PROGRESS - GEAR SET ON THE BED" },
      { src: "/assets/projects/sys_10/img67.jpg", caption: "CUSTOM PRINTER - FRAME & ELECTRONICS ASSEMBLY" },
      { src: "/assets/projects/sys_10/orig-278.jpg", caption: "3D PRINTER - 01" },
      { src: "/assets/projects/sys_10/orig-291.jpg", caption: "3D PRINTER - 02" },
      { src: "/assets/projects/sys_10/orig-321.jpg", caption: "3D PRINTER - 03" },
      { src: "/assets/projects/sys_10/orig-334.jpg", caption: "3D PRINTER - 04" },
      { src: "/assets/projects/sys_10/orig-301.jpg", caption: "ANET A8 - CONTROL LAPTOP" },
      { src: "/assets/projects/sys_10/video-310.jpg", video: "/assets/projects/sys_10/video-310.mp4", caption: "VIDEO - 3D PRINTER RUNNING" },
      { src: "/assets/projects/sys_10/orig-280.jpg", caption: "FIRST PRINTER BUILD - ANET A8" }
    ]
  },
  {
    id: "SYS_11",
    title: "3018 CNC & 28BYJ-48 PLOTTER FORK",
    subtitle: "LIGHTLY MODIFIED GRBL FORK FOR UNIPOLAR STEPPERS",
    category: "HARDWARE & FABRICATION",
    tags: ["CNC-3018", "GRBL", "FORK", "PLOTTER"],
    year: "2022",
    status: "OPERATIONAL",
    shortDescription: "A 3018 CNC machine, plus a lightly modified GRBL fork that extends 28BYJ-48 unipolar stepper support to all three axes for a 2D plotter.",
    detailedDescription: "A 3018 CNC machine, and a firmware side-project: a modified fork of ruizivo/GRBL-28byj-48-Servo (itself built on robottini/grbl-servo) that extends 28BYJ-48 unipolar stepper support to the X, Y and Z axes, driven through ULN2003 boards on an Arduino Uno - used for a 2D plotter. A fork with light modifications, not original firmware development.",
    technicalSpecs: [
      { label: "Machine", value: "3018 CNC" },
      { label: "Firmware", value: "GRBL Fork: 28BYJ-48 on X/Y/Z via ULN2003 (Arduino Uno)" },
      { label: "Based On", value: "ruizivo/GRBL-28byj-48-Servo + robottini/grbl-servo" }
    ],
    highlights: [
      "Extended a GRBL fork to drive all three axes on 28BYJ-48 steppers."
    ],
    schematicType: "cnc-laser",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/GRBL-28byj-48", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_11/video-cnc-1.jpg", video: "/assets/projects/sys_11/video-cnc-1.mp4", caption: "VIDEO - 3D PRINTER AND CNC LASER IN WOODEN BOX (1)" },
      { src: "/assets/projects/sys_11/video-cnc-2.jpg", video: "/assets/projects/sys_11/video-cnc-2.mp4", caption: "VIDEO - 3D PRINTER AND CNC LASER IN WOODEN BOX (2)" },
      { src: "/assets/projects/sys_11/orig-93.jpg", caption: "LASER ENGRAVING ON CLEAR SHEET - 093" },
      { src: "/assets/projects/sys_11/video-309.jpg", video: "/assets/projects/sys_11/video-309.mp4", caption: "VIDEO - 3018 CNC LASER RUNNING" }
    ]
  },
  {
    id: "SYS_12",
    title: "ESP32 RC PLANE CONTROLLER",
    subtitle: "WI-FI WEB-JOYSTICK CONTROL FOR A TWIN-MOTOR RC PLANE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["ESP32", "C++", "HTTP", "IMU", "RC-PLANE"],
    year: "2024",
    status: "PROTOTYPE",
    shortDescription: "ESP32-based RC plane controller: the ESP32 (Seeed XIAO ESP32-S3) hosts its own Wi-Fi network and a web page with a virtual joystick for two DC motors, plus live IMU data, signal strength and an event log.",
    detailedDescription: "An ESP32 (Seeed XIAO ESP32-S3) controller for a twin-motor RC plane. The board runs a Wi-Fi access point and an embedded web server that serves a virtual-joystick page; joystick positions are posted to the board every 100 ms. Two DC motors are driven through a DRV8835 driver with 5 kHz, 8-bit PWM, and the page shows live accelerometer/gyro data (Adafruit ICM20948 library over I2C), Wi-Fi signal strength and an event log, with per-motor direction-reverse toggles. Built with PlatformIO on the Arduino framework.",
    technicalSpecs: [
      { label: "MCU", value: "Seeed XIAO ESP32-S3" },
      { label: "Link", value: "Wi-Fi AP + Embedded Web Server (HTTP)" },
      { label: "Control", value: "Web Virtual Joystick (100 ms updates)" },
      { label: "Motors", value: "2x DC via DRV8835, 5 kHz 8-bit PWM" },
      { label: "IMU", value: "ICM-20948-class over I2C (Adafruit ICM20948)" },
      { label: "Telemetry", value: "IMU Data, RSSI, Event Log" }
    ],
    highlights: [
      "Fly from any phone browser - no radio transmitter.",
      "Live IMU and signal-strength readout in the web UI.",
      "Per-motor direction-reverse toggles."
    ],
    schematicType: "rc-esp32",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/RCPlaneESP23", type: "github" }
    ]
  },
  {
    id: "SYS_13",
    title: "3D-PRINTED TWIN-MOTOR RC PLANE",
    subtitle: "DIY PRINTED AIRFRAME",
    category: "ROBOTICS & AEROSPACE",
    tags: ["3D-PRINTING", "RC-PLANE", "TWIN-MOTOR"],
    year: "2023",
    status: "FLIGHT_TESTED",
    shortDescription: "A DIY 3D-printed RC plane with twin pusher motors and winglets, designed, printed and flown.",
    detailedDescription: "A DIY 3D-printed RC plane: a printed airframe with twin pusher motors and winglets, built and flown.",
    technicalSpecs: [
      { label: "Airframe", value: "3D-Printed" },
      { label: "Propulsion", value: "Twin Pusher Motors" }
    ],
    highlights: [
      "Printed airframe, built and flown."
    ],
    schematicType: "rc-3dprint",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_13/img95.jpg", caption: "3D-PRINTED AIRFRAME COMPONENTS, PRE-ASSEMBLY" },
      { src: "/assets/projects/sys_13/video-dark-plane.jpg", video: "/assets/projects/sys_13/video-dark-plane.mp4", caption: "VIDEO - DARK PLANE FLYING OVER GREEN FIELD" },
      { src: "/assets/projects/sys_13/video-takeoff.jpg", video: "/assets/projects/sys_13/video-takeoff.mp4", caption: "VIDEO - SMALL PLANE TAKING OFF FROM A ROAD" },
      { src: "/assets/projects/sys_13/orig-69.jpg", caption: "DARK PLANE HELD OVERHEAD - 01" },
      { src: "/assets/projects/sys_13/orig-90.jpg", caption: "DARK PLANE HELD OVERHEAD - 02" },
      { src: "/assets/projects/sys_13/orig-333.jpg", caption: "BLACK 3D-PRINTED AIRFRAME PARTS ON BED - 03" },
      { src: "/assets/projects/sys_13/orig-55.jpg", caption: "DARK PLANE HELD OVERHEAD - 055" },
      { src: "/assets/projects/sys_13/orig-60.jpg", caption: "DARK PLANE HELD OVERHEAD - 060" },
      { src: "/assets/projects/sys_13/orig-374.jpg", caption: "DARK PLANE HELD OVERHEAD - 374" },
      { src: "/assets/projects/sys_13/orig-290.jpg", caption: "3D-PRINTED PLANE PARTS - 01" },
      { src: "/assets/projects/sys_13/orig-375.jpg", caption: "3D-PRINTED PLANE PARTS - 02" }
    ]
  },
  {
    id: "SYS_14",
    title: "STORE-BOUGHT RC GLIDER PLANE",
    subtitle: "GREY RC PLANE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC-PLANE", "GLIDER"],
    year: "2022",
    status: "FLIGHT_TESTED",
    shortDescription: "Store-bought grey RC plane.",
    detailedDescription: "A store-bought grey RC plane. It is not a hot-wire foam build; the hot-wire foam flying wing is a separate project.",
    technicalSpecs: [
      { label: "Source", value: "Store-bought" }
    ],
    highlights: [
      "Store-bought plane, not a hot-wire build."
    ],
    schematicType: "generic",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_14/img53.jpg", caption: "GREY RC PLANE - COMPLETE AIRFRAME, TOP" },
      { src: "/assets/projects/sys_14/img54.jpg", caption: "FUSELAGE & LANDING GEAR - FRONT DETAIL" },
      { src: "/assets/projects/sys_14/img56.jpg", caption: "OVERHEAD - WING & TAIL PLANFORM" },
      { src: "/assets/projects/sys_14/img61.jpg", caption: "TAIL SECTION & WING - OVERHEAD VIEW" },
      { src: "/assets/projects/sys_14/orig-29.jpg", caption: "GREY RC PLANE - NOSE & LANDING GEAR" },
      { src: "/assets/projects/sys_14/orig-30.jpg", caption: "GREY RC PLANE - FULL VIEW ON GRASS" },
      { src: "/assets/projects/sys_14/orig-228.jpg", caption: "GREY RC GLIDER PLANE - 01" },
      { src: "/assets/projects/sys_14/orig-229.jpg", caption: "GREY RC GLIDER PLANE - 02" },
      { src: "/assets/projects/sys_14/orig-230.jpg", caption: "GREY RC GLIDER PLANE - 03" },
      { src: "/assets/projects/sys_14/orig-231.jpg", caption: "GREY RC GLIDER PLANE - 04" },
      { src: "/assets/projects/sys_14/orig-232.jpg", caption: "GREY RC GLIDER PLANE - 05" },
      { src: "/assets/projects/sys_14/orig-233.jpg", caption: "GREY RC GLIDER PLANE - 06" },
      { src: "/assets/projects/sys_14/orig-234.jpg", caption: "GREY RC GLIDER PLANE - 07" },
      { src: "/assets/projects/sys_14/orig-62.jpg", caption: "GREY RC GLIDER PLANE - 062" },
      { src: "/assets/projects/sys_14/orig-255.jpg", caption: "GREY RC GLIDER PLANE - 255" },
      { src: "/assets/projects/sys_14/orig-256.jpg", caption: "GREY RC GLIDER PLANE - 256" },
      { src: "/assets/projects/sys_14/orig-257.jpg", caption: "GREY RC GLIDER PLANE - 257" },
      { src: "/assets/projects/sys_14/orig-258.jpg", caption: "GREY RC GLIDER PLANE - 258" }
    ]
  },
  {
    id: "SYS_15",
    title: "STORE-BOUGHT RC FLYING WING",
    subtitle: "BOUGHT WING PLATFORM",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC-WING", "PUSHER"],
    year: "2022",
    status: "FLIGHT_TESTED",
    shortDescription: "Store-bought RC flying wing.",
    detailedDescription: "A store-bought RC flying wing, shown in several photos. It is not a hot-wire foam build; that is a separate project.",
    technicalSpecs: [
      { label: "Source", value: "Store-bought" }
    ],
    highlights: [
      "One store-bought wing platform shown across all photos."
    ],
    schematicType: "generic",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_15/img7.jpg", caption: "DELTA WING - TOP PROFILE" },
      { src: "/assets/projects/sys_15/img9.jpg", caption: "WING UNDERSIDE - SERVOS & MOTOR MOUNT" },
      { src: "/assets/projects/sys_15/img10.jpg", caption: "FLYING WING - FULL TOP VIEW" },
      { src: "/assets/projects/sys_15/img26.jpg", caption: "NOSE-ON VIEW - ELEVONS & WINGLETS" },
      { src: "/assets/projects/sys_15/orig-13.jpg", caption: "ORANGE FLYING WING - VIEW 1" },
      { src: "/assets/projects/sys_15/orig-14.jpg", caption: "ORANGE FLYING WING - VIEW 2" },
      { src: "/assets/projects/sys_15/orig-15.jpg", caption: "ORANGE FLYING WING - VIEW 3" },
      { src: "/assets/projects/sys_15/orig-16.jpg", caption: "ORANGE FLYING WING - VIEW 4" },
      { src: "/assets/projects/sys_15/orig-23.jpg", caption: "WHITE WING - ELEVON TAPE ON GRASS" },
      { src: "/assets/projects/sys_15/orig-09.jpg", caption: "ORANGE FLYING WING - HANDLED OUTDOORS" },
      { src: "/assets/projects/sys_15/orig-05.jpg", caption: "WHITE FLYING WING - HELD OUTDOORS"},
      { src: "/assets/projects/sys_15/orig-02.jpg", caption: "FIELD DAY - SELFIE ON A TRUCK" },
      { src: "/assets/projects/sys_15/orig-04.jpg", caption: "FIELD DAY - FILMING THE SKY" },
      { src: "/assets/projects/sys_15/orig-06.jpg", caption: "FIELD DAY - RED PLANE IN THE SKY" },
      { src: "/assets/projects/sys_15/video-field.jpg", video: "/assets/projects/sys_15/video-field.mp4", caption: "VIDEO - FLIGHT OVER THE FIELD" },
      { src: "/assets/projects/sys_15/orig-45.jpg", caption: "ORANGE FLYING WING - 01" },
      { src: "/assets/projects/sys_15/orig-52.jpg", caption: "ORANGE FLYING WING - 02" },
      { src: "/assets/projects/sys_15/orig-89.jpg", caption: "ORANGE FLYING WING - 03" },
      { src: "/assets/projects/sys_15/orig-145.jpg", caption: "ORANGE FLYING WING - 04" },
      { src: "/assets/projects/sys_15/orig-146.jpg", caption: "ORANGE FLYING WING - 05" },
      { src: "/assets/projects/sys_15/orig-147.jpg", caption: "ORANGE FLYING WING - 06" },
      { src: "/assets/projects/sys_15/orig-148.jpg", caption: "ORANGE FLYING WING - 07" },
      { src: "/assets/projects/sys_15/orig-149.jpg", caption: "ORANGE FLYING WING - 08" },
      { src: "/assets/projects/sys_15/orig-150.jpg", caption: "ORANGE FLYING WING - 09" },
      { src: "/assets/projects/sys_15/orig-151.jpg", caption: "ORANGE FLYING WING - 10" },
      { src: "/assets/projects/sys_15/orig-152.jpg", caption: "ORANGE FLYING WING - 11" },
      { src: "/assets/projects/sys_15/orig-160.jpg", caption: "ORANGE FLYING WING - 12" },
      { src: "/assets/projects/sys_15/orig-161.jpg", caption: "ORANGE FLYING WING - 13" },
      { src: "/assets/projects/sys_15/orig-172.jpg", caption: "ORANGE FLYING WING - 14" },
      { src: "/assets/projects/sys_15/orig-173.jpg", caption: "ORANGE FLYING WING - 15" },
      { src: "/assets/projects/sys_15/orig-174.jpg", caption: "ORANGE FLYING WING - 16" },
      { src: "/assets/projects/sys_15/orig-178.jpg", caption: "ORANGE FLYING WING - 17" },
      { src: "/assets/projects/sys_15/orig-354.jpg", caption: "ORANGE FLYING WING - 18" },
      { src: "/assets/projects/sys_15/orig-366.jpg", caption: "ORANGE FLYING WING - 19" },
      { src: "/assets/projects/sys_15/orig-368.jpg", caption: "ORANGE FLYING WING - 20" },
      { src: "/assets/projects/sys_15/orig-91.jpg", caption: "WHITE FLYING WING - 21" },
      { src: "/assets/projects/sys_15/orig-106.jpg", caption: "WHITE FLYING WING - 22" },
      { src: "/assets/projects/sys_15/orig-162.jpg", caption: "WHITE FLYING WING - 23" },
      { src: "/assets/projects/sys_15/orig-163.jpg", caption: "WHITE FLYING WING - 24" },
      { src: "/assets/projects/sys_15/orig-164.jpg", caption: "WHITE FLYING WING - 25" },
      { src: "/assets/projects/sys_15/orig-175.jpg", caption: "WHITE FLYING WING - 26" },
      { src: "/assets/projects/sys_15/orig-176.jpg", caption: "WHITE FLYING WING - 27" },
      { src: "/assets/projects/sys_15/orig-177.jpg", caption: "WHITE FLYING WING - 28" },
      { src: "/assets/projects/sys_15/orig-196.jpg", caption: "WHITE FLYING WING - 29" },
      { src: "/assets/projects/sys_15/orig-199.jpg", caption: "WHITE FLYING WING - 30" },
      { src: "/assets/projects/sys_15/orig-200.jpg", caption: "WHITE FLYING WING - 31" },
      { src: "/assets/projects/sys_15/orig-358.jpg", caption: "WHITE FLYING WING - 32" },
      { src: "/assets/projects/sys_15/orig-367.jpg", caption: "WHITE FLYING WING - 33" },
      { src: "/assets/projects/sys_15/orig-383.jpg", caption: "WHITE FLYING WING - 34" },
      { src: "/assets/projects/sys_15/orig-44.jpg", caption: "FIELD DAY - 35" },
      { src: "/assets/projects/sys_15/orig-46.jpg", caption: "FIELD DAY - 36" },
      { src: "/assets/projects/sys_15/orig-76.jpg", caption: "FIELD DAY - 37" },
      { src: "/assets/projects/sys_15/orig-77.jpg", caption: "FIELD DAY - 38" },
      { src: "/assets/projects/sys_15/orig-81.jpg", caption: "FIELD DAY - 41" },
      { src: "/assets/projects/sys_15/orig-82.jpg", caption: "FIELD DAY - 42" },
      { src: "/assets/projects/sys_15/orig-83.jpg", caption: "FIELD DAY - 43" },
      { src: "/assets/projects/sys_15/orig-94.jpg", caption: "FIELD DAY - 44" },
      { src: "/assets/projects/sys_15/orig-95.jpg", caption: "FIELD DAY - 45" },
      { src: "/assets/projects/sys_15/orig-96.jpg", caption: "FIELD DAY - 46" },
      { src: "/assets/projects/sys_15/orig-98.jpg", caption: "FIELD DAY - 47" },
      { src: "/assets/projects/sys_15/orig-112.jpg", caption: "FIELD DAY - 50" },
      { src: "/assets/projects/sys_15/orig-113.jpg", caption: "FIELD DAY - 51" },
      { src: "/assets/projects/sys_15/orig-120.jpg", caption: "FIELD DAY - 53" },
      { src: "/assets/projects/sys_15/orig-142.jpg", caption: "FIELD DAY - 54" },
      { src: "/assets/projects/sys_15/orig-353.jpg", caption: "FIELD DAY - 55" },
      { src: "/assets/projects/sys_15/orig-357.jpg", caption: "FIELD DAY - 56" },
      { src: "/assets/projects/sys_15/orig-364.jpg", caption: "FIELD DAY - 57" },
      { src: "/assets/projects/sys_15/orig-365.jpg", caption: "FIELD DAY - 58" },
      { src: "/assets/projects/sys_15/orig-371.jpg", caption: "FIELD DAY - 59" },
      { src: "/assets/projects/sys_15/orig-376.jpg", caption: "FIELD DAY - 60" },
      { src: "/assets/projects/sys_15/orig-381.jpg", caption: "FIELD DAY - 62" },
      { src: "/assets/projects/sys_15/orig-382.jpg", caption: "FIELD DAY - 63" },
      { src: "/assets/projects/sys_15/orig-387.jpg", caption: "FIELD DAY - 64" },
      { src: "/assets/projects/sys_15/video-78.jpg", video: "/assets/projects/sys_15/video-78.mp4", caption: "VIDEO - FIELD DAY, COACHING" },
      { src: "/assets/projects/sys_15/video-80.jpg", video: "/assets/projects/sys_15/video-80.mp4", caption: "VIDEO - FIELD DAY, WHITE PLANE" },
      { src: "/assets/projects/sys_15/video-117.jpg", video: "/assets/projects/sys_15/video-117.mp4", caption: "VIDEO - FIELD DAY AT SUNSET" },
      { src: "/assets/projects/sys_15/video-379.jpg", video: "/assets/projects/sys_15/video-379.mp4", caption: "VIDEO - RED WING IN THE SKY" },
      { src: "/assets/projects/sys_15/orig-63.jpg", caption: "FIELD DAY - 58" },
      { src: "/assets/projects/sys_15/orig-73.jpg", caption: "FIELD DAY - 59" },
      { src: "/assets/projects/sys_15/orig-378.jpg", caption: "FIELD DAY - 60" },
      { src: "/assets/projects/sys_15/video-350.jpg", video: "/assets/projects/sys_15/video-350.mp4", caption: "VIDEO - FIELD DAY FLIGHT - 01" },
      { src: "/assets/projects/sys_15/video-351.jpg", video: "/assets/projects/sys_15/video-351.mp4", caption: "VIDEO - FIELD DAY FLIGHT - 02" },
      { src: "/assets/projects/sys_15/video-352.jpg", video: "/assets/projects/sys_15/video-352.mp4", caption: "VIDEO - FIELD DAY FLIGHT - 03" }
    ]
  },
  {
    id: "SYS_16",
    title: "DEEP CONVOLUTIONAL FACE SYNTHESIZER",
    subtitle: "DCGAN & CGAN FACIAL GENERATION & ATTRIBUTE MORPHING",
    category: "SOFTWARE & SYSTEMS",
    tags: ["TENSORFLOW", "DCGAN", "CGAN", "OPENCV", "LATENT-SPACE"],
    year: "N/A",
    status: "COMPLETED",
    shortDescription: "Deep learning generative modeling system using a conditional deep convolutional GAN to synthesize and edit faces by attributes (gender, hair, hat, eyeglasses, smiling), with a small desktop app.",
    detailedDescription: "A conditional deep convolutional GAN implemented in TensorFlow: a generator and discriminator trained with attribute condition vectors, with OpenCV Haar-cascade face detection and alignment in the data pipeline and latent-space interpolation between generated identities. A Kivy desktop app provides random-face, sketch and face-manipulation screens. Repo examples: 128x128 faces at 150 epochs (female, male, hat, bald, eyeglasses, blond, anime).",
    technicalSpecs: [
      { label: "Framework", value: "TensorFlow" },
      { label: "Architecture", value: "Conditional DCGAN (BatchNorm + LeakyReLU)" },
      { label: "Conditioning", value: "Attribute Vectors (Bald, Blond, Eyeglasses, Hat, Smiling, ...)" },
      { label: "Preprocessing", value: "OpenCV Haar-Cascade Face Detection & Alignment" },
      { label: "Latent Dimension", value: "100" },
      { label: "App", value: "Kivy Desktop UI" }
    ],
    highlights: [
      "Attribute-conditioned face generation and morphing.",
      "Haar-cascade face alignment pipeline.",
      "Latent-space interpolation between identities."
    ],
    schematicType: "face-dcgan",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Face-DCGAN---Keras", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_16/faces-female.jpg", caption: "DCGAN SYNTHESIS GRID, FEMALE LATENT SAMPLES" },
      { src: "/assets/projects/sys_16/faces-male.jpg", caption: "DCGAN SYNTHESIS GRID, MALE LATENT SAMPLES" },
      { src: "/assets/projects/sys_16/faces-anime.jpg", caption: "ANIME-DOMAIN TRANSFER SAMPLES" }
    ]
  },
  {
    id: "SYS_17",
    title: "CUSTOM FPV RACER DRONES",
    subtitle: "BETAFLIGHT FREESTYLE & RACING PLATFORMS",
    category: "ROBOTICS & AEROSPACE",
    tags: ["FPV", "DRONE", "BETAFLIGHT"],
    year: "2023",
    featured: true,
    status: "FLIGHT_VERIFIED",
    shortDescription: "Custom-built FPV racing and freestyle quadcopters, assembled from individual components and tuned in Betaflight.",
    detailedDescription: "Built and flew custom FPV quadcopters: frame, motors, ESCs, flight controller, video transmitter and FPV camera assembled from individual components, wired, and tuned in Betaflight for freestyle and racing.",
    technicalSpecs: [
      { label: "Type", value: "FPV Racing / Freestyle Quadcopter" },
      { label: "Firmware", value: "Betaflight" },
      { label: "Build", value: "Component-Level Assembly" }
    ],
    highlights: [
      "Component-level quad builds.",
      "Betaflight tuning."
    ],
    schematicType: "fpv",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_17/img6.jpg", caption: "CUSTOM FPV FREESTYLE QUAD - CARBON FRAME" },
      { src: "/assets/projects/sys_17/img31.jpg", caption: "CINEWHOOP - DUCTED FPV QUAD, TOP VIEW" },
      { src: "/assets/projects/sys_17/img34.jpg", caption: "CINEWHOOP FPV - FRONT PROFILE WITH DUCTS" },
      { src: "/assets/projects/sys_17/img88.jpg", caption: "TS832 5.8GHZ VTX WIRING - BUILD IN PROGRESS" },
      { src: "/assets/projects/sys_17/quad-5in-grass.jpg", caption: "5-INCH FPV QUAD ON GRASS" },
      { src: "/assets/projects/sys_17/orig-41.jpg", caption: "PILOT WITH FPV GOGGLES AND TRANSMITTER" },
      { src: "/assets/projects/sys_17/video-bench.jpg", video: "/assets/projects/sys_17/video-bench.mp4", caption: "VIDEO - SMALL OBJECT BY A PARK BENCH" },
      { src: "/assets/projects/sys_17/orig-54.jpg", caption: "FPV QUAD - 01" },
      { src: "/assets/projects/sys_17/orig-92.jpg", caption: "FPV QUAD - 02" },
      { src: "/assets/projects/sys_17/orig-97.jpg", caption: "FPV QUAD - 03" },
      { src: "/assets/projects/sys_17/orig-99.jpg", caption: "FPV QUAD - 04" },
      { src: "/assets/projects/sys_17/orig-119.jpg", caption: "FPV QUAD - 06" },
      { src: "/assets/projects/sys_17/orig-125.jpg", caption: "FPV QUAD - 07" },
      { src: "/assets/projects/sys_17/orig-134.jpg", caption: "FPV QUAD - 09" },
      { src: "/assets/projects/sys_17/orig-141.jpg", caption: "FPV QUAD - 10" },
      { src: "/assets/projects/sys_17/orig-165.jpg", caption: "FPV QUAD - 11" },
      { src: "/assets/projects/sys_17/orig-166.jpg", caption: "FPV QUAD - 12" },
      { src: "/assets/projects/sys_17/orig-167.jpg", caption: "FPV QUAD - 13" },
      { src: "/assets/projects/sys_17/orig-168.jpg", caption: "FPV QUAD - 14" },
      { src: "/assets/projects/sys_17/orig-169.jpg", caption: "FPV QUAD - 15" },
      { src: "/assets/projects/sys_17/orig-170.jpg", caption: "FPV QUAD - 16" },
      { src: "/assets/projects/sys_17/orig-171.jpg", caption: "FPV QUAD - 17" },
      { src: "/assets/projects/sys_17/orig-281.jpg", caption: "FPV QUAD - 18" },
      { src: "/assets/projects/sys_17/orig-298.jpg", caption: "FPV QUAD - 19" },
      { src: "/assets/projects/sys_17/orig-320.jpg", caption: "FPV QUAD - 20" },
      { src: "/assets/projects/sys_17/orig-348.jpg", caption: "FPV QUAD - 21" },
      { src: "/assets/projects/sys_17/orig-360.jpg", caption: "FPV QUAD - 22" },
      { src: "/assets/projects/sys_17/orig-370.jpg", caption: "FPV QUAD - 23" },
      { src: "/assets/projects/sys_17/orig-386.jpg", caption: "FPV QUAD - 24" },
      { src: "/assets/projects/sys_17/orig-201.jpg", caption: "FPV GOGGLES & TRANSMITTER - 25" },
      { src: "/assets/projects/sys_17/orig-202.jpg", caption: "FPV GOGGLES & TRANSMITTER - 26" },
      { src: "/assets/projects/sys_17/orig-203.jpg", caption: "FPV GOGGLES & TRANSMITTER - 27" },
      { src: "/assets/projects/sys_17/orig-204.jpg", caption: "FPV GOGGLES & TRANSMITTER - 28" },
      { src: "/assets/projects/sys_17/orig-205.jpg", caption: "FPV GOGGLES & TRANSMITTER - 29" },
      { src: "/assets/projects/sys_17/orig-206.jpg", caption: "FPV GOGGLES & TRANSMITTER - 30" },
      { src: "/assets/projects/sys_17/orig-219.jpg", caption: "FPV GOGGLES & TRANSMITTER - 31" },
      { src: "/assets/projects/sys_17/orig-220.jpg", caption: "FPV GOGGLES & TRANSMITTER - 32" },
      { src: "/assets/projects/sys_17/orig-221.jpg", caption: "FPV GOGGLES & TRANSMITTER - 33" },
      { src: "/assets/projects/sys_17/orig-315.jpg", caption: "FPV GOGGLES & TRANSMITTER - 34" },
      { src: "/assets/projects/sys_17/orig-380.jpg", caption: "FPV GOGGLES & TRANSMITTER - 35" },
      { src: "/assets/projects/sys_17/orig-360.jpg", caption: "DUCTED CINEWHOOP-STYLE QUAD - 36" },
      { src: "/assets/projects/sys_17/orig-207.jpg", caption: "DUCTED CINEWHOOP-STYLE QUAD - 37" },
      { src: "/assets/projects/sys_17/orig-208.jpg", caption: "DUCTED CINEWHOOP-STYLE QUAD - 38" },
      { src: "/assets/projects/sys_17/orig-209.jpg", caption: "DUCTED CINEWHOOP-STYLE QUAD - 39" },
      { src: "/assets/projects/sys_17/orig-210.jpg", caption: "DUCTED CINEWHOOP-STYLE QUAD - 40" },
      { src: "/assets/projects/sys_17/orig-211.jpg", caption: "DUCTED CINEWHOOP-STYLE QUAD - 41" },
      { src: "/assets/projects/sys_17/orig-212.jpg", caption: "DUCTED CINEWHOOP-STYLE QUAD - 42" },
      { src: "/assets/projects/sys_17/video-47.jpg", video: "/assets/projects/sys_17/video-47.mp4", caption: "VIDEO - QUAD ON A ROAD" },
      { src: "/assets/projects/sys_17/video-139.jpg", video: "/assets/projects/sys_17/video-139.mp4", caption: "VIDEO - FPV QUAD IN GRASS" },
      { src: "/assets/projects/sys_17/video-140.jpg", video: "/assets/projects/sys_17/video-140.mp4", caption: "VIDEO - QUAD FLYING OVER GREEN FIELD" },
      { src: "/assets/projects/sys_17/video-156.jpg", video: "/assets/projects/sys_17/video-156.mp4", caption: "VIDEO - QUAD IN GRASS FIELD" },
      { src: "/assets/projects/sys_17/video-197.jpg", video: "/assets/projects/sys_17/video-197.mp4", caption: "VIDEO - QUAD IN A STREET" },
      { src: "/assets/projects/sys_17/video-299.jpg", video: "/assets/projects/sys_17/video-299.mp4", caption: "VIDEO - QUAD FRAME CLOSE-UP" },
      { src: "/assets/projects/sys_17/video-300.jpg", video: "/assets/projects/sys_17/video-300.mp4", caption: "VIDEO - QUAD CLOSE-UP" },
      { src: "/assets/projects/sys_17/video-336.jpg", video: "/assets/projects/sys_17/video-336.mp4", caption: "VIDEO - PARK PATH" },
      { src: "/assets/projects/sys_17/video-337.jpg", video: "/assets/projects/sys_17/video-337.mp4", caption: "VIDEO - PARK PATH" },
      { src: "/assets/projects/sys_17/video-128.jpg", video: "/assets/projects/sys_17/video-128.mp4", caption: "VIDEO - QUAD PARTS ON PAVEMENT" },
      { src: "/assets/projects/sys_17/orig-118.jpg", caption: "3D-PRINTED QUAD FRAME WITH ELECTRONICS" },
      { src: "/assets/projects/sys_17/orig-133.jpg", caption: "QUAD WIRING HARNESS AND MOTORS" },
      { src: "/assets/projects/sys_17/orig-316.jpg", caption: "BRUSHLESS MOTOR AND BUILD ELECTRONICS" },
      { src: "/assets/projects/sys_17/orig-346.jpg", caption: "WIRES PREPARED FOR THE BUILD" },
      { src: "/assets/projects/sys_17/video-301.jpg", video: "/assets/projects/sys_17/video-301.mp4", caption: "VIDEO - DIATONE CINEWHOOP CLOSE-UP" }
    ]
  },
  {
    id: "SYS_18",
    title: "ARDUCOPTER GPS DRONE",
    subtitle: "AUTONOMOUS WAYPOINT MISSION MULTIROTOR & TELEMETRY",
    category: "ROBOTICS & AEROSPACE",
    tags: ["ARDUCOPTER", "GPS", "DRONE", "TELEMETRY"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "ArduCopter-based GPS drone flying autonomous waypoint missions with ground-station telemetry.",
    detailedDescription: "Built a multirotor running the ArduCopter firmware: autonomous waypoint mission planning, GPS positioning and live telemetry to a ground station.",
    technicalSpecs: [
      { label: "Firmware", value: "ArduCopter" },
      { label: "Modes", value: "Autonomous Waypoint Missions" },
      { label: "Telemetry", value: "Ground-Station Link" }
    ],
    highlights: [
      "Autonomous waypoint flights."
    ],
    schematicType: "drone",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_18/img1.jpg", caption: "ARDUCOPTER HEXACOPTER - FIELD ASSEMBLY" },
      { src: "/assets/projects/sys_18/orig-100.jpg", caption: "HEXACOPTER ON GRASS" },
      { src: "/assets/projects/sys_18/video-153.jpg", video: "/assets/projects/sys_18/video-153.mp4", caption: "VIDEO - HEXACOPTER BUILD ON THE BENCH" }
    ]
  },
  {
    id: "SYS_19",
    title: "FLYSKY FS-I6 FIRMWARE MOD",
    subtitle: "10-CHANNEL OPEN-SOURCE TRANSMITTER & TELEMETRY MODIFICATION",
    category: "ROBOTICS & AEROSPACE",
    tags: ["FLYSKY", "FIRMWARE", "RC", "MOD"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "FlySky FS-i6 transmitter modified with community open-source firmware for extra channels and telemetry.",
    detailedDescription: "Modified a FlySky FS-i6 radio transmitter with community open-source firmware, extending its channel count and enabling telemetry display.",
    technicalSpecs: [
      { label: "Radio", value: "FlySky FS-i6" },
      { label: "Mod", value: "Community Open-Source Firmware" }
    ],
    highlights: [
      "Extended a budget transmitter's capabilities."
    ],
    schematicType: "flysky",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_19/img18.jpg", caption: "FLYSKY FS-I6 - FIRMWARE-MODDED TRANSMITTER" },
      { src: "/assets/projects/sys_19/img19.jpg", caption: "FS-I6 FACEPLATE & GIMBAL CONTROLS" },
      { src: "/assets/projects/sys_19/img20.jpg", caption: "MODDED FS-I6 PAIR WITH TRAINER LINK" },
      { src: "/assets/projects/sys_19/img21.jpg", caption: "DUAL MODDED TRANSMITTERS - FIELD SET" },
      { src: "/assets/projects/sys_19/img22.jpg", caption: "FS-I6 TRANSMITTER PAIR, TOP PROFILE" },
      { src: "/assets/projects/sys_19/fsi6-grass-2.jpg", caption: "FS-I6 TRANSMITTER, TOP VIEW ON GRASS" },
      { src: "/assets/projects/sys_19/orig-189.jpg", caption: "FLYSKY TRANSMITTER - 01" },
      { src: "/assets/projects/sys_19/orig-190.jpg", caption: "FLYSKY TRANSMITTER - 02" },
      { src: "/assets/projects/sys_19/orig-191.jpg", caption: "FLYSKY TRANSMITTER - 03" },
      { src: "/assets/projects/sys_19/orig-192.jpg", caption: "FLYSKY TRANSMITTER - 04" },
      { src: "/assets/projects/sys_19/orig-222.jpg", caption: "FLYSKY TRANSMITTER - 05" },
      { src: "/assets/projects/sys_19/orig-223.jpg", caption: "FLYSKY TRANSMITTER - 06" },
      { src: "/assets/projects/sys_19/orig-224.jpg", caption: "FLYSKY TRANSMITTER - 07" },
      { src: "/assets/projects/sys_19/orig-225.jpg", caption: "FLYSKY TRANSMITTER - 08" },
      { src: "/assets/projects/sys_19/orig-226.jpg", caption: "FLYSKY TRANSMITTER - 09" },
      { src: "/assets/projects/sys_19/orig-227.jpg", caption: "FLYSKY TRANSMITTER - 10" },
      { src: "/assets/projects/sys_19/orig-154.jpg", caption: "FLYSKY FS-IA6B RECEIVER" },
      { src: "/assets/projects/sys_19/video-155.jpg", video: "/assets/projects/sys_19/video-155.mp4", caption: "VIDEO - FLYSKY TRANSMITTER OPENED" },
      { src: "/assets/projects/sys_19/video-157.jpg", video: "/assets/projects/sys_19/video-157.mp4", caption: "VIDEO - FLYSKY TRANSMITTER AND RECEIVER BINDING" }
    ]
  },
  {
    id: "SYS_20",
    title: "PWNAGOTCHI: AI WPA AUDITOR",
    subtitle: "REINFORCEMENT LEARNING HANDSHAKE HARVESTER & E-PAPER RIG",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["PWNAGOTCHI", "RASPBERRY-PI", "WIFI-SECURITY", "E-PAPER"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "A Pwnagotchi build: the open-source, AI-driven WPA handshake-capture rig on a Raspberry Pi Zero with an e-paper display.",
    detailedDescription: "Built a Pwnagotchi - the open-source project that uses a neural network to drive Wi-Fi handshake capture for WPA security auditing - on a Raspberry Pi Zero with an e-paper face display.",
    technicalSpecs: [
      { label: "Platform", value: "Raspberry Pi Zero" },
      { label: "Display", value: "E-Paper" },
      { label: "Software", value: "Pwnagotchi (Open-Source)" }
    ],
    highlights: [
      "Portable WPA security-auditing rig."
    ],
    schematicType: "pwnagotchi",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_21",
    title: "ESP8266/ESP32 WIFI DEAUTHER",
    subtitle: "802.11 RAW FRAME INJECTION & SECURITY AUDITING PLATFORM",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["ESP32", "WIFI-SECURITY", "802.11"],
    year: "2022",
    status: "OPERATIONAL",
    shortDescription: "ESP8266/ESP32 Wi-Fi deauther build for 802.11 security research - raw frame injection and deauthentication testing.",
    detailedDescription: "Built a Wi-Fi deauther on ESP8266/ESP32: raw 802.11 frame injection for deauthentication and security-auditing experiments in a controlled environment.",
    technicalSpecs: [
      { label: "Platform", value: "ESP8266 / ESP32" },
      { label: "Focus", value: "802.11 Frame Injection & Deauth Testing" }
    ],
    highlights: [
      "Hands-on 802.11 protocol security research."
    ],
    schematicType: "deauther",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_22",
    title: "LOCAL HOME ASSISTANT HUB",
    subtitle: "LOCAL-FIRST SMART HOME AUTOMATION & TELEMETRY HUB",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["HOME-ASSISTANT", "AUTOMATION", "SELF-HOSTED"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Self-hosted Home Assistant hub running the home's automation and telemetry - local-first, no cloud dependence.",
    detailedDescription: "Set up a local Home Assistant server for smart-home automation: devices, automations and telemetry dashboards running on-premises.",
    technicalSpecs: [
      { label: "Platform", value: "Home Assistant" },
      { label: "Scope", value: "Home Automation & Telemetry" }
    ],
    highlights: [
      "Local-first smart home."
    ],
    schematicType: "homeassistant",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_23",
    title: "HEADLESS OCTOPRINT SERVERS",
    subtitle: "DISTRIBUTED 3D PRINT FARM MANAGEMENT & G-CODE TELEMETRY",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["OCTOPRINT", "3D-PRINTING", "HEADLESS"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Headless OctoPrint servers for remote 3D-print management and monitoring.",
    detailedDescription: "Run headless OctoPrint servers to manage, queue and monitor 3D printers remotely.",
    technicalSpecs: [
      { label: "Software", value: "OctoPrint" },
      { label: "Use", value: "Remote Print Management" }
    ],
    highlights: [
      "Remote management of the print fleet."
    ],
    schematicType: "octoprint",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_23/img2.jpg", caption: "OCTOPRINT WEB INTERFACE - LIVE JOB TELEMETRY" }
    ]
  },
  {
    id: "SYS_24",
    title: "RESONANT AIR-CORE TESLA COIL",
    subtitle: "SPARK-GAP HIGH-FREQUENCY HIGH-VOLTAGE GENERATOR",
    category: "TOOLS I BUILT",
    tags: ["TESLA-COIL", "HIGH-VOLTAGE"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "A spark-gap air-core Tesla coil built around a hand-wound secondary.",
    detailedDescription: "Built a spark-gap Tesla coil: a hand-wound air-core secondary, a primary tank circuit and a spark gap, generating high-voltage, high-frequency discharges.",
    technicalSpecs: [
      { label: "Type", value: "Spark-Gap Air-Core Tesla Coil" },
      { label: "Secondary", value: "Hand-Wound" }
    ],
    highlights: [
      "High-voltage resonant discharges."
    ],
    schematicType: "tesla-coil",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_25",
    title: "ELECTROLYSIS METAL PLATING",
    subtitle: "ELECTROCHEMICAL NICKEL PLATING & RUST REMOVAL",
    category: "HARDWARE & FABRICATION",
    tags: ["ELECTROCHEMISTRY", "PLATING", "RESTORATION"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Electrochemistry bench work: nickel plating and electrolysis-based rust removal.",
    detailedDescription: "Electrochemical surface work: nickel plating of metal parts and electrolysis rust removal, with home-built bath setups.",
    technicalSpecs: [
      { label: "Processes", value: "Nickel Plating, Electrolysis Rust Removal" }
    ],
    highlights: [
      "Plated and restored metal parts."
    ],
    schematicType: "electrolysis",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_25/img103.jpg", caption: "NICKEL ELECTROPLATING BATH IN PROGRESS" },
      { src: "/assets/projects/sys_25/img71.jpg", caption: "ELECTROLYTIC RUST REMOVAL - ELECTROLYSIS BATH" },
      { src: "/assets/projects/sys_25/orig-297.jpg", caption: "NICKEL PLATING BATH AND WIRING" }
    ]
  },
  {
    id: "SYS_26",
    title: "CUSTOM MULTI-RAIL BENCH LAB PSU",
    subtitle: "REGULATED HIGH-PRECISION CC/CV LABORATORY POWER SUPPLY",
    category: "TOOLS I BUILT",
    tags: ["PSU", "ELECTRONICS", "BENCH"],
    year: "2022",
    status: "OPERATIONAL",
    shortDescription: "Custom multi-rail bench power supply built for the electronics workbench.",
    detailedDescription: "Built a multi-output bench power supply for lab electronics work.",
    technicalSpecs: [
      { label: "Type", value: "Multi-Rail Bench PSU" }
    ],
    highlights: [
      "Powers the electronics workbench."
    ],
    schematicType: "psu",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_26/img77.jpg", caption: "FRONT PANEL LAYOUT - OUTPUT POSTS & METER CUTOUT" },
      { src: "/assets/projects/sys_26/img79.jpg", caption: "ENCLOSURE ASSEMBLY - TOP CONTROLS" },
      { src: "/assets/projects/sys_26/img80.jpg", caption: "ATX DONOR SUPPLY & WIRING HARNESS - BUILD BENCH" },
      { src: "/assets/projects/sys_26/img81.jpg", caption: "COMPLETED FRONT PANEL - DUAL LED V/A DISPLAY" }
    ]
  },
  {
    id: "SYS_27",
    title: "CRT TV VECTOR OSCILLOSCOPE",
    subtitle: "MAGNETIC YOKE ANALOG X-Y VECTOR MONITOR",
    category: "TOOLS I BUILT",
    tags: ["CRT", "ANALOG", "VECTOR-DISPLAY"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "CRT television converted into an X-Y vector display by driving its deflection yoke directly.",
    detailedDescription: "Converted a CRT television into an analog X-Y vector monitor: custom drive circuitry feeds the magnetic deflection yoke to draw vector graphics on the tube.",
    technicalSpecs: [
      { label: "Display", value: "Salvaged CRT (Magnetic Deflection)" },
      { label: "Drive", value: "Custom X-Y Deflection Circuit" }
    ],
    highlights: [
      "Vector graphics on a salvaged tube."
    ],
    schematicType: "crt-vector",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_28",
    title: "FIRE & SMOKE DETECTION CNN",
    subtitle: "VGG16 TRANSFER-LEARNING IMAGE CLASSIFIER",
    category: "SOFTWARE & SYSTEMS",
    tags: ["DEEP-LEARNING", "KERAS", "VGG16", "COMPUTER-VISION"],
    year: "2019",
    status: "COMPLETED",
    shortDescription: "A Keras image classifier that detects fire and smoke in images, using transfer learning on a VGG16 base.",
    detailedDescription: "A fire and smoke image classifier built in Keras: a frozen ImageNet-pretrained VGG16 base with a dense head, trained on a fire/smoke dataset in three classes (fire, neutral, smoke) at 150x150 input with data augmentation, early stopping and checkpointing. The repo includes training, continued-training, augmentation and test scripts.",
    technicalSpecs: [
      { label: "Framework", value: "Keras" },
      { label: "Base", value: "VGG16 (ImageNet, Frozen) + Dense Head" },
      { label: "Classes", value: "Fire / Neutral / Smoke" },
      { label: "Input", value: "150x150" },
      { label: "Training", value: "Augmentation, Early Stopping, Checkpointing" }
    ],
    highlights: [
      "Transfer learning on VGG16.",
      "Three-class fire/smoke/neutral classifier."
    ],
    schematicType: "fire-cnn",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Real-Time-Fire-Detection-CNN", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_28/model-architecture.png", caption: "CNN ARCHITECTURE (KERAS PLOT)" },
      { src: "/assets/projects/sys_28/sample-fire.jpg", caption: "POSITIVE CLASS SAMPLE, FIRE" },
      { src: "/assets/projects/sys_28/sample-negative.jpg", caption: "NEGATIVE CLASS SAMPLE, NO FIRE" }
    ]
  },
  {
    id: "SYS_29",
    title: "NEAT AUTONOMOUS GAMING AGENT",
    subtitle: "NEUROEVOLUTION OF AUGMENTING TOPOLOGIES IN ICY TOWER",
    category: "SOFTWARE & SYSTEMS",
    tags: ["NEAT", "PYGAME", "NEUROEVOLUTION", "GAME-AI"],
    year: "2020",
    status: "COMPLETED",
    shortDescription: "An Icy Tower clone built in PyGame, with a bot trained using the NEAT neuroevolution algorithm - play, train and test modes.",
    detailedDescription: "A clone of the Icy Tower game built in PyGame, written as a platform for developing an AI bot: the bot is trained with NEAT (NeuroEvolution of Augmenting Topologies), and the game has play, train-bot and test-bot modes. A second iteration of the same game retrains the agent with Deep Q-learning (DQN) instead of NEAT (work in progress).",
    technicalSpecs: [
      { label: "Game", value: "PyGame Icy Tower Clone" },
      { label: "AI", value: "NEAT (python-neat)" },
      { label: "Modes", value: "Play / Train Bot / Test Bot" }
    ],
    highlights: [
      "Neuroevolved game bot."
    ],
    schematicType: "icy-tower-neat",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Icy-Tower_NEAT_AI", type: "github" },
      { label: "GITHUB_DQN_VERSION", url: "https://github.com/lidorshimoni/Icy-Tower-DQN-", type: "github" }
    ],
        images: [
      { src: "/assets/projects/sys_29/gameplay.png", caption: "NEAT AGENT POPULATION TRAINING RUN" }
    ]
  },
  {
    id: "SYS_30",
    title: "PNEUMONIA X-RAY CLASSIFIER",
    subtitle: "KERAS VGG16 TRANSFER LEARNING ON CHEST X-RAYS",
    category: "SOFTWARE & SYSTEMS",
    tags: ["DEEP-LEARNING", "KERAS", "MEDICAL-IMAGING", "TRANSFER-LEARNING"],
    year: "N/A",
    status: "COMPLETED",
    shortDescription: "A Keras model (VGG16 with two added dense layers) that distinguishes a healthy chest X-ray from one with pneumonia. Reached 92% accuracy (author-reported; the test split is not documented in the repo). A learning project.",
    detailedDescription: "A chest X-ray classifier built in Keras: a pretrained VGG16 with two added dense layers, trained to distinguish healthy torso X-rays from pneumonia. Reached 92% accuracy (author-reported; the dataset split is not documented in the repository). A learning project.",
    technicalSpecs: [
      { label: "Framework", value: "Keras" },
      { label: "Architecture", value: "VGG16 + Two Dense Layers" },
      { label: "Task", value: "Healthy vs Pneumonia Chest X-Ray" },
      { label: "Accuracy", value: "92% (author-reported)" }
    ],
    highlights: [
      "92% accuracy (author-reported).",
      "VGG16 transfer learning on chest X-rays."
    ],
    schematicType: "pneumonia-xray",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Pneomonia-Detector", type: "github" }
    ]
  },
  {
    id: "SYS_31",
    title: "RING-0 KERNEL DRIVER & MEMORY EXPLOITATION",
    subtitle: "WINDOWS KERNEL DRIVER, PROCESS MEMORY ACCESS & HEAP EXPLOITATION",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["KERNEL-MODE", "C++", "REVERSE-ENGINEERING", "HEAPLAB", "DLL-INJECTION"],
    year: "2023",
    status: "VERIFIED",
    shortDescription: "Windows kernel-mode driver serving memory read/write to a usermode client through a hooked dispatch routine, plus DLL-injection game hacks and glibc heap-exploitation challenges.",
    detailedDescription: "Low-level Windows security research in three parts. KernelCheat: a kernel-mode driver that hooks a driver dispatch routine to serve custom control codes, reading and writing process memory from Ring 0 with MmCopyVirtualMemory, with a usermode client. AC-hack: an internal Assault Cube hack built as an injected DLL, alongside a collection of DLL and shellcode injection techniques. HeapLab: hands-on glibc heap exploitation course challenges - house of force, fastbin duplication and one-byte overflow.",
    technicalSpecs: [
      { label: "Driver", value: "Windows Kernel-Mode (Ring 0), Hooked Dispatch + Control Codes" },
      { label: "Memory", value: "MmCopyVirtualMemory Process Read/Write" },
      { label: "Usermode", value: "Client + DLL Injection (AC-hack)" },
      { label: "Exploitation", value: "HeapLab (House of Force, Fastbin Dup, One-Byte)" }
    ],
    highlights: [
      "Ring-0 memory access served to usermode.",
      "Injected-DLL game hack.",
      "Completed glibc heap-exploitation challenges."
    ],
    schematicType: "kernel",
        links: [
      { label: "GITHUB_KERNEL_CHEAT", url: "https://github.com/lidorshimoni/KernelCheat", type: "github" },
      { label: "GITHUB_AC_HACK", url: "https://github.com/lidorshimoni/AC-hack", type: "github" },
      { label: "GITHUB_HEAPLAB", url: "https://github.com/lidorshimoni/HeapLab", type: "github" },
      { label: "GITHUB_PWNABLE_WRITEUPS", url: "https://github.com/lidorshimoni/PwnableWriteups", type: "github" }
    ]
  },
  {
    id: "SYS_32",
    title: "AUTOMOTIVE REPAIR ERP PLATFORM",
    subtitle: "ERP SOFTWARE FOR TIRE & AUTO REPAIR SHOPS",
    category: "SOFTWARE & SYSTEMS",
    tags: ["ERP", "AUTOMOTIVE"],
    year: "N/A",
    status: "COMPLETED",
    shortDescription: "ERP software for tire and auto repair shops.",
    detailedDescription: "tirERP - an Enterprise Resource Planning software project for tire and auto repair shops. The public repository currently contains the project description only.",
    technicalSpecs: [
      { label: "Domain", value: "Tire & Auto Repair Shops" },
      { label: "Type", value: "ERP Software" }
    ],
    highlights: [
      "Purpose-built for repair-shop workflows."
    ],
    schematicType: "tir-erp",
        links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/tirERP", type: "github" }
    ]
  },
  {
    id: "SYS_34",
    title: "MICROARM-35",
    subtitle: "GUINNESS WORLD RECORD APPLICATION - 35MM ROBOT ARM (2026)",
    category: "ROBOTICS & AEROSPACE",
    tags: ["GWR-ATTEMPT", "PARAMETRIC-CAD", "MINIATURIZATION"],
    year: "2026",
    status: "WORK_IN_PROGRESS",
    featured: true,
    shortDescription: "A robot arm design targeting the Guinness World Record for the world's smallest robot arm (current record: 39.25mm, as of October 2026). Application filed October 2026. Work in progress: the arm is not built yet, and no record is held or claimed.",
    detailedDescription: "Work in progress - the arm has not been built yet. MicroArm-35 is an active Guinness World Record attempt for the smallest robot arm, with a CAD design targeting a 35mm maximum dimension. The Guinness application was filed in October 2026. This is an attempt in progress: no record is held or claimed.",
        technicalSpecs: [
      { label: "Target Max Dimension", value: "35 mm (target)" },
      { label: "Current Record", value: "39.25 mm (as of October 2026)" },
      { label: "Status", value: "Guinness application filed Oct 2026; verification pending" }
    ],
        highlights: [
      "Guinness World Record application filed October 2026 for smallest robot arm - an attempt, not a held record.",
      "CAD design targeting a 35mm maximum dimension."
    ],
    schematicType: "robot-arm",
        links: []
  },
  {
    id: "SYS_35",
    title: "LITHOPHANE PRINTS & MOON LAMP",
    subtitle: "PHOTO-TO-RELIEF 3D-PRINTED LITHOPHANES & BACKLIT LAMP",
    category: "HARDWARE & FABRICATION",
    tags: ["3D-PRINTING", "LITHOPHANE", "FDM", "PHOTO-RELIEF"],
    year: "2018",
    status: "COMPLETE",
    shortDescription: "Custom FDM-printed lithophanes that convert photographs into backlit relief images, including a spherical moon lamp with an embedded photo lithophane and flat gift panels.",
    detailedDescription: "A series of lithophane prints: photographs converted into variable-thickness relief surfaces that reveal the image only when backlit. Includes a spherical moon lamp combining a cratered lunar shell with an embedded photo lithophane, and flat portrait panels tuned for layer height, wall thickness and light diffusion on an FDM printer.",
    technicalSpecs: [
      { label: "Process", value: "Photo to height-map to FDM print" },
      { label: "Material", value: "White PLA" },
      { label: "Technique", value: "Variable-thickness relief (lithophane)" },
      { label: "Formats", value: "Spherical lamp shell + flat panels" }
    ],
    highlights: [
      "Photo-to-relief conversion pipeline producing backlit-reveal prints.",
      "Spherical moon lamp with an embedded photo lithophane in a cratered lunar shell.",
      "Flat portrait lithophane panels tuned for even light diffusion."
    ],
    schematicType: "3d-printer",
    links: [],
    images: [
      { src: "/assets/projects/sys_35/img3.jpg", caption: "BACKLIT PHOTO-LITHOPHANE MOON LAMP - DARK ROOM" },
      { src: "/assets/projects/sys_35/img4.jpg", caption: "MOON LAMP LIT FROM WITHIN" },
      { src: "/assets/projects/sys_35/img96.jpg", caption: "BACKLIT LITHOPHANE PANEL - PHOTO RELIEF" },
      { src: "/assets/projects/sys_35/img98.jpg", caption: "LITHOPHANE PANEL HELD TO LIGHT" },
      { src: "/assets/projects/sys_35/img99.jpg", caption: "PHOTO LITHOPHANE PANEL - BACKLIT DETAIL" },
      { src: "/assets/projects/sys_35/orig-292.jpg", caption: "BACKLIT LITHOPHANE - 01" },
      { src: "/assets/projects/sys_35/orig-293.jpg", caption: "BACKLIT LITHOPHANE - 02" },
      { src: "/assets/projects/sys_35/orig-294.jpg", caption: "BACKLIT LITHOPHANE - 03" },
      { src: "/assets/projects/sys_35/orig-296.jpg", caption: "BACKLIT LITHOPHANE - 04" },
      { src: "/assets/projects/sys_35/orig-303.jpg", caption: "MOON LAMP, LIT - 05" },
      { src: "/assets/projects/sys_35/orig-304.jpg", caption: "MOON LAMP, LIT - 06" },
      { src: "/assets/projects/sys_35/orig-311.jpg", caption: "ENGRAVED WOODEN LAMP BASE - 07" }
    ]
  },
  {
    id: "SYS_36",
    title: "HDD CONTROLLER BOARD REPAIR",
    subtitle: "WD 2TB CONTROLLER BOARD SWAP",
    category: "HARDWARE & FABRICATION",
    tags: ["HDD-REPAIR", "PCB-SWAP", "SOLDERING"],
    year: "2025",
    status: "REPAIR",
    shortDescription: "Data-recovery work on a faulty WD 2TB drive, involving installation and flashing of a replacement controller board.",
    detailedDescription: "A WD 2TB portable drive with a soldered USB Micro-B interface became faulty. Data-recovery work involved installing a replacement controller board and flashing it. Full teardown documented: head stack, platters, controller PCB.",
        technicalSpecs: [
      { label: "Drive", value: "WD 2TB 2.5\" USB Portable" },
      { label: "Fault", value: "Dead controller PCB" },
      { label: "Method", value: "New controller board + flashing" },
      { label: "Interface", value: "Soldered USB Micro-B" }
    ],
    highlights: [
      "New controller board installed and flashed as part of the recovery work.",
      "Full teardown documented: head stack, platters, controller PCB."
    ],
    schematicType: "hdd",
        links: [],
        images: [
      { src: "/assets/projects/sys_36/img5.jpg", caption: "OPENED HDD - HEAD STACK & PLATTER INSPECTION" },
      { src: "/assets/projects/sys_36/img62.jpg", caption: "WD 2TB USB DRIVE - LABEL & CONTROLLER BOARD" },
      { src: "/assets/projects/sys_36/img63.jpg", caption: "CONTROLLER PCB - UNDER-SHIELD INSPECTION" },
      { src: "/assets/projects/sys_36/img64.jpg", caption: "SOLDERED USB MICRO-B INTERFACE ON CONTROLLER PCB" },
      { src: "/assets/projects/sys_36/img65.jpg", caption: "REPLACEMENT CONTROLLER PCB - COMPONENT INSPECTION" },
      { src: "/assets/projects/sys_36/orig-305.jpg", caption: "HDD HELD WITH BATTERY PACKS" },
      { src: "/assets/projects/sys_36/orig-338.jpg", caption: "WD EXTERNAL DRIVE - 338" },
      { src: "/assets/projects/sys_36/orig-339.jpg", caption: "HDD PCB - 339" },
      { src: "/assets/projects/sys_36/orig-344.jpg", caption: "HDD PCB - 344" },
      { src: "/assets/projects/sys_36/orig-345.jpg", caption: "HDD PCB - 345" },
      { src: "/assets/projects/sys_36/orig-347.jpg", caption: "HDD PCB REPAIR - SOLDERED WIRES" },
      { src: "/assets/projects/sys_36/orig-340.jpg", caption: "HDD PCB - 02" },
      { src: "/assets/projects/sys_36/orig-341.jpg", caption: "HDD PCB - 03" },
      { src: "/assets/projects/sys_36/orig-342.jpg", caption: "HDD PCB - 04" },
      { src: "/assets/projects/sys_36/orig-343.jpg", caption: "HDD PCB - 05" }
    ]
  },
  {
    id: "SYS_37",
    title: "MECHANICAL FEATHER WINGS",
    subtitle: "WEARABLE ARTICULATING WING COSTUME - PURIM BUILD",
    category: "HARDWARE & FABRICATION",
    tags: ["MECHANISM", "COSTUME"],
    year: "2015",
    status: "COMPLETE",
    shortDescription: "Wearable articulating costume wings built for Purim - white feather wings and black bat wings on a backpack harness; lowering the hands raises the wings.",
    detailedDescription: "Built for a Purim costume: two mechanical wing sets - white feather wings and black bat wings - worn on a backpack-style harness. A hand-operated mechanism articulates the wings: lowering the hands raises them.",
    technicalSpecs: [
      { label: "Occasion", value: "Purim Costume" },
      { label: "Wing Sets", value: "White Feather + Black Bat" },
      { label: "Mount", value: "Backpack Harness" },
      { label: "Actuation", value: "Hand-Operated Mechanism" }
    ],
    highlights: [
      "Two wing styles on one wearable harness.",
      "Hand-operated articulation."
    ],
    schematicType: "wings",
        links: [],
        images: [
      { src: "/assets/projects/sys_37/img70.jpg", caption: "ARTICULATING FEATHER & BAT WING SETS - WEARABLE HARNESS" },
      { src: "/assets/projects/sys_37/img69.jpg", caption: "FEATHER WINGS WORN - BUILD FIT TEST" },
      { src: "/assets/projects/sys_37/orig-136.jpg", caption: "WHITE FEATHER WINGS SPREAD ON BED" }
    ]
  },
  {
    id: "SYS_38",
    title: "ARDUINO ROBOT CAR",
    subtitle: "MAPPING & NAVIGATION EXPERIMENTS",
    category: "ROBOTICS & AEROSPACE",
    tags: ["ARDUINO", "EMBEDDED", "NAVIGATION", "SENSORS"],
    year: "2019",
    status: "PROTOTYPE",
    shortDescription: "An Arduino-based robot car built for mapping and navigation experiments with distance sensing.",
    detailedDescription: "An Arduino-based robot car for hands-on mapping and navigation experiments using distance sensing (ToF/ultrasonic) - a testbed for navigation and obstacle-avoidance logic on constrained embedded hardware.",
    technicalSpecs: [
      { label: "Controller", value: "Arduino" },
      { label: "Focus", value: "Mapping & Navigation" },
      { label: "Sensing", value: "Distance (ToF / Ultrasonic)" }
    ],
    highlights: [
      "Navigation and obstacle-avoidance experiments on an Arduino-class controller."
    ],
    schematicType: "rover",
    links: [],
    images: []
  },
  {
    id: "SYS_39",
    title: "SO-101 AUTONOMOUS ARM",
    subtitle: "IMITATION LEARNING ON AN OPEN-SOURCE ROBOTIC ARM",
    category: "ROBOTICS & AEROSPACE",
    tags: ["LEROBOT", "ACT", "IMITATION-LEARNING", "MUJOCO", "RUNPOD", "WSL2", "3D-PRINTING", "FEETECH-STS3215"],
    year: "2026",
    status: "AUTONOMOUS_ROLLOUT_VERIFIED",
    featured: true,
    shortDescription: "Home learning project: a 3D-printed SO-101 arm trained with an ACT imitation-learning policy to pick a chocolate bar off the desk and drop it into a mug - 52 teleop demos, $2.23 of cloud training, autonomous rollout.",
    detailedDescription: "An end-to-end physical AI build on the open-source SO-101 (SO-ARM100) 5-DOF arm with parallel gripper. Demonstrations were collected by teleoperating a twin leader arm; an ACT (Action Chunking Transformer) policy was trained with Hugging Face LeRobot on a rented RTX 4090 and deployed back to the real arm, which completed the pick-and-place autonomously.\n\nThe first trained policy lifted the arm 5 mm and froze: 34.5% of the recorded frames were static dwell at the start and end of each demo, and ACT's 100-action chunks turned that into a strong 'do nothing' prior. An automated kinematic trimming pipeline cut the dataset from 21,665 frames to 14,201 pure-motion frames, and the retrained policy completed the task.\n\nWindows + WSL2 is a trap for real-time robotics: usbipd camera passthrough starved the 30 Hz control loop down to 4.6 Hz, so the camera runs through a native Windows DirectShow MJPEG server consumed by WSL over HTTP. Cloud training was wrapped in triple budget watchdogs (local cost cap, in-container watchdog, guaranteed cleanup) and finished at $2.23 for 47,700 steps. Physical rollout debugging covered leader/follower serial-port calibration mixups, a policy gone blind in a dark room (mean pixel brightness 4.33), and out-of-distribution starting poses.",
    technicalSpecs: [
      { label: "ARM", value: "SO-101 / SO-ARM100, 5 DOF + gripper, 6x Feetech STS3215" },
      { label: "TELEOP", value: "Twin leader-follower setup" },
      { label: "POLICY", value: "ACT via LeRobot 0.6.1 (PyTorch 2.4)" },
      { label: "DATA", value: "52 episodes; 21.7k frames raw / 14.2k curated" },
      { label: "TRAINING", value: "47,700 steps, RTX 4090, 2.5h, $2.23" },
      { label: "SIM", value: "MuJoCo digital twin" },
      { label: "ENV", value: "Windows 11 + WSL2, custom DirectShow MJPEG camera server" }
    ],
    highlights: [
      "Killed the 'inaction attractor': auto-trimmed 7.4k static frames (34.5% of data) that taught the first policy to freeze after 5 mm.",
      "Full cloud training run for $2.23 with triple budget watchdogs - no surprise bill.",
      "Native Windows MJPEG camera server restored a rock-solid 30 Hz control loop over WSL2.",
      "Autonomous pick-and-place rollout verified on the real arm after lighting, serial-port and starting-pose debugging."
    ],
    schematicType: "so101-arm",
    links: [
      { label: "HUGGING FACE", url: "https://huggingface.co/LidorShimoni", type: "live" },
      { label: "RAW DATASET", url: "https://huggingface.co/datasets/LidorShimoni/so101-kifkef-task", type: "docs" },
      { label: "ACT MODEL V1", url: "https://huggingface.co/LidorShimoni/act-so101-kifkef", type: "docs" }
    ],
    images: [
      { src: "/assets/projects/sys_39/img1.jpg", caption: "GRIPPER HOLDING THE KIFKEF OVER THE TARGET MUG (RERUN VIEWER)" },
      { src: "/assets/projects/sys_39/img2.jpg", caption: "ROLLOUT TELEMETRY - ACTION/STATE JOINT PLOTS DURING GRASP" },
      { src: "/assets/projects/sys_39/img3.jpg", caption: "RUNPOD RTX 4090 POD DURING THE 47.7K-STEP TRAINING RUN" },
      { src: "/assets/projects/sys_39/img4.jpg", caption: "MUJOCO DIGITAL TWIN - CALIBRATED TABLE SCENE" },
      { src: "/assets/projects/sys_39/img5.jpg", caption: "SIM RENDER - SO-101 ARM WITH KIFKEF (CUBE) AND MUG (CYLINDER)" },
      { src: "/assets/projects/sys_39/img6.jpg", caption: "CAMERA VIEW - THE KIFKEF AND THE GINGERBREAD-MAN MUG" }
    ]
  },
  {
    id: "SYS_40",
    title: "ZVS DRIVER INDUCTION HEATER",
    subtitle: "ZVS-DRIVER INDUCTION HEATING BUILD",
    category: "TOOLS I BUILT",
    tags: ["ZVS-DRIVER", "INDUCTION-HEATER"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Induction heater built around a ZVS driver.",
    detailedDescription: "Induction heater built around a ZVS driver. This is a separate project from the electric foundry (SYS_08).",
    technicalSpecs: [
      { label: "Driver", value: "ZVS driver" }
    ],
    highlights: [
      "Photos of the work coil, driver board, heatsinks, capacitor bank and toroid chokes."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_40/img89.jpg", caption: "ZVS INDUCTION HEATER - WORK COIL & DRIVER BOARD" },
      { src: "/assets/projects/sys_40/img92.jpg", caption: "ZVS DRIVER - HEATSINKS, CAPACITOR BANK & TOROID CHOKES" },
      { src: "/assets/projects/sys_40/img93.jpg", caption: "ZVS INDUCTION HEATER BUILD - OUTPUT STAGE" },
      { src: "/assets/projects/sys_40/orig-282.jpg", caption: "INDUCTION WORK COIL & FAN - 01" },
      { src: "/assets/projects/sys_40/orig-283.jpg", caption: "INDUCTION WORK COIL & FAN - 02" },
      { src: "/assets/projects/sys_40/orig-240.jpg", caption: "WORK COIL & FAN ON BENCH - 03" },
      { src: "/assets/projects/sys_40/orig-284.jpg", caption: "INDUCTION HEATER ASSEMBLY WITH PIPE - 04" },
      { src: "/assets/projects/sys_40/orig-285.jpg", caption: "ZVS DRIVER CASE WITH FAN & BATTERIES - 05" },
      { src: "/assets/projects/sys_40/orig-286.jpg", caption: "ZVS DRIVER CASE WITH FAN & BATTERIES - 06" },
      { src: "/assets/projects/sys_40/orig-287.jpg", caption: "ZVS DRIVER CASE WITH FAN & BATTERIES - 07" }
    ]
  },
  {
    id: "SYS_41",
    title: "STORE-BOUGHT TWIN-MOTOR RC PLANE",
    subtitle: "TWO-MOTOR WING-STYLE PLANE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC-PLANE", "TWIN-MOTOR"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Store-bought twin-motor RC plane.",
    detailedDescription: "Store-bought twin-motor RC plane. It is not the 3D-printed plane on the 3D-printed RC plane page (SYS_13).",
    technicalSpecs: [
      { label: "Source", value: "Store-bought" }
    ],
    highlights: [
      "Camo-painted and unpainted views of the same twin-motor plane."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_41/img14.jpg", caption: "TWIN-MOTOR PLANE - TOP PROFILE" },
      { src: "/assets/projects/sys_41/img15.jpg", caption: "UNDERSIDE - TWIN MOTOR PODS & HATCH" },
      { src: "/assets/projects/sys_41/img23.jpg", caption: "REAR VIEW - TWIN MOTORS & WINGLETS" },
      { src: "/assets/projects/sys_41/img25.jpg", caption: "LOW ANGLE - CAMO FINISH" },
      { src: "/assets/projects/sys_41/orig-22.jpg", caption: "TWIN-MOTOR PLANE - UNPAINTED, TAPED" },
      { src: "/assets/projects/sys_41/video-servo.jpg", video: "/assets/projects/sys_41/video-servo.mp4", caption: "VIDEO - HANDS WORKING ON GREY FOAM TWIN-MOTOR WING" },
      { src: "/assets/projects/sys_41/orig-179.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 01" },
      { src: "/assets/projects/sys_41/orig-180.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 02" },
      { src: "/assets/projects/sys_41/orig-181.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 03" },
      { src: "/assets/projects/sys_41/orig-182.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 04" },
      { src: "/assets/projects/sys_41/orig-184.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 05" },
      { src: "/assets/projects/sys_41/orig-186.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 06" },
      { src: "/assets/projects/sys_41/orig-188.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 07" },
      { src: "/assets/projects/sys_41/orig-193.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 08" },
      { src: "/assets/projects/sys_41/orig-194.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 09" },
      { src: "/assets/projects/sys_41/orig-195.jpg", caption: "TWIN-MOTOR PLANE - CAMO FINISH, MOTORS MOUNTED - 10" }
    ]
  },
  {
    id: "SYS_42",
    title: "ULTRASONIC TOF MAPPING & NAVIGATION",
    subtitle: "MAPPING AND NAVIGATION USING AN ULTRASONIC TOF SENSOR ONLY",
    category: "ROBOTICS & AEROSPACE",
    tags: ["ULTRASONIC", "TOF", "MAPPING", "NAVIGATION"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Mapping and navigation based on an ultrasonic TOF sensor only.",
    detailedDescription: "Mapping and navigation based on an ultrasonic TOF sensor only. This is not SLAM and is separate from the 2019 Arduino SLAM robot car (SYS_38).",
    technicalSpecs: [
      { label: "Sensing", value: "Ultrasonic TOF sensor only" }
    ],
    highlights: [
      "Mapping and navigation from a single ultrasonic TOF sensor."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_42/img91.jpg", caption: "ARDUINO ROBOT CAR - MOTOR DRIVER & SENSOR WIRING" }
    ]
  },
  {
    id: "SYS_43",
    title: "PINK FOAM RC PLANE",
    subtitle: "PINK FOAM RC PLANE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC-PLANE", "FOAM"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Pink foam RC plane with a propeller.",
    detailedDescription: "Pink foam RC plane with a propeller, shown hand-held and with a transmitter.",
    technicalSpecs: [
      { label: "Airframe", value: "Pink foam RC plane" }
    ],
    highlights: [
      "Photos of the plane hand-held and with its transmitter."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_43/orig-01.jpg", caption: "PINK FOAM RC PLANE - HAND-HELD" },
      { src: "/assets/projects/sys_43/orig-10.jpg", caption: "PINK FOAM RC PLANE WITH TRANSMITTER" },
      { src: "/assets/projects/sys_43/video-throw.jpg", video: "/assets/projects/sys_43/video-throw.mp4", caption: "VIDEO - PINK GLIDER THROWN BY HAND" },
      { src: "/assets/projects/sys_43/orig-121.jpg", caption: "PINK FOAM RC PLANE - 02" },
      { src: "/assets/projects/sys_43/orig-356.jpg", caption: "PINK FOAM RC PLANE - 04" },
      { src: "/assets/projects/sys_43/orig-361.jpg", caption: "PINK FOAM RC PLANE - 05" },
      { src: "/assets/projects/sys_43/orig-389.jpg", caption: "PINK FOAM RC PLANE - 06" },
      { src: "/assets/projects/sys_43/video-102.jpg", video: "/assets/projects/sys_43/video-102.mp4", caption: "VIDEO - PINK FOAM PLANE HAND-HELD" },
      { src: "/assets/projects/sys_43/video-122.jpg", video: "/assets/projects/sys_43/video-122.mp4", caption: "VIDEO - PINK PLANE OVER GRAVEL" },
      { src: "/assets/projects/sys_43/orig-373.jpg", caption: "RED FOAM GLIDER - HAND-HELD" },
      { src: "/assets/projects/sys_43/video-362.jpg", video: "/assets/projects/sys_43/video-362.mp4", caption: "VIDEO - RED FOAM GLIDER FIELD THROW" }
    ]
  },
  {
    id: "SYS_44",
    title: "HOT-WIRE CUT FOAM WING",
    subtitle: "FOAM WING SECTION CUT WITH A HOT WIRE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["FOAM", "HOT-WIRE"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "White foam wing section cut with a hot wire.",
    detailedDescription: "White foam wing section cut with a hot wire.",
    technicalSpecs: [
      { label: "Method", value: "Hot-wire foam cutting" }
    ],
    highlights: [
      "Photo of the cut foam wing section on a table."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_44/orig-03.jpg", caption: "FOAM WING SECTION ON A TABLE" },
      { src: "/assets/projects/sys_44/orig-57.jpg", caption: "CUT FOAM WING CORE - 01" },
      { src: "/assets/projects/sys_44/orig-61.jpg", caption: "CUT FOAM WING CORE - 02" },
      { src: "/assets/projects/sys_44/orig-116.jpg", caption: "CUT FOAM WING CORE - 03" },
      { src: "/assets/projects/sys_44/orig-123.jpg", caption: "CUT FOAM WING CORE - 04" },
      { src: "/assets/projects/sys_44/orig-130.jpg", caption: "CUT FOAM WING CORE - 05" },
      { src: "/assets/projects/sys_44/orig-131.jpg", caption: "CUT FOAM WING CORE - 06" },
      { src: "/assets/projects/sys_44/orig-109.jpg", caption: "FOAM BLOCK PLANE SKIDS - HOT-WIRE CUT" }
    ]
  },
  {
    id: "SYS_45",
    title: "FOAM BOARD PLANES",
    subtitle: "PLANES MADE FROM GLUED FOAM BOARD SHEETS",
    category: "ROBOTICS & AEROSPACE",
    tags: ["FOAM-BOARD", "RC-PLANE"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Planes made from foam board sheets, glued together.",
    detailedDescription: "Planes made from foam board sheets, glued together.",
    technicalSpecs: [
      { label: "Material", value: "Foam board sheets, glued" }
    ],
    highlights: [
      "Photos of the assembled foam board airframes."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_45/orig-08.jpg", caption: "FOAM BOARD AIRFRAME - ASSEMBLY" },
      { src: "/assets/projects/sys_45/orig-11.jpg", caption: "FOAM BOARD PLANE - ASSEMBLED" },
      { src: "/assets/projects/sys_45/orig-33.jpg", caption: "WHITE FOAM JET WITH NAVY STRIPES, HAND-HELD" },
      { src: "/assets/projects/sys_45/orig-48.jpg", caption: "FOAM BOARD PLANE BUILD - 01" },
      { src: "/assets/projects/sys_45/orig-51.jpg", caption: "FOAM BOARD PLANE BUILD - 02" },
      { src: "/assets/projects/sys_45/orig-56.jpg", caption: "FOAM BOARD PLANE BUILD - 03" },
      { src: "/assets/projects/sys_45/orig-84.jpg", caption: "FOAM BOARD PLANE BUILD - 04" },
      { src: "/assets/projects/sys_45/orig-85.jpg", caption: "FOAM BOARD PLANE BUILD - 05" },
      { src: "/assets/projects/sys_45/orig-88.jpg", caption: "FOAM BOARD PLANE BUILD - 06" },
      { src: "/assets/projects/sys_45/orig-101.jpg", caption: "FOAM BOARD PLANE BUILD - 07" },
      { src: "/assets/projects/sys_45/orig-124.jpg", caption: "FOAM BOARD PLANE BUILD - 08" },
      { src: "/assets/projects/sys_45/orig-126.jpg", caption: "FOAM BOARD PLANE BUILD - 09" },
      { src: "/assets/projects/sys_45/orig-127.jpg", caption: "FOAM BOARD PLANE BUILD - 10" },
      { src: "/assets/projects/sys_45/orig-129.jpg", caption: "FOAM BOARD PLANE BUILD - 11" },
      { src: "/assets/projects/sys_45/orig-135.jpg", caption: "FOAM BOARD PLANE BUILD - 12" }
    ]
  },
  {
    id: "SYS_46",
    title: "GPS DRONE",
    subtitle: "DRONE WITH A GPS MODULE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["DRONE", "GPS"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Drone with a GPS module.",
    detailedDescription: "Drone with a GPS module, shown on a cutting mat.",
    technicalSpecs: [
      { label: "Navigation", value: "GPS" }
    ],
    highlights: [
      "Photo of the drone on a cutting mat."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_46/orig-39.jpg", caption: "GPS DRONE ON A CUTTING MAT" },
      { src: "/assets/projects/sys_46/orig-328.jpg", caption: "RED/WHITE QUAD ON CUTTING MAT - 01" },
      { src: "/assets/projects/sys_46/orig-329.jpg", caption: "RED/WHITE QUAD ON CUTTING MAT - 02" },
      { src: "/assets/projects/sys_46/orig-330.jpg", caption: "RED/WHITE QUAD ON CUTTING MAT - 03" }
    ]
  },
  {
    id: "SYS_47",
    title: "F-15 FOAM BOARD RC AIRPLANE",
    subtitle: "FOAM BOARD RC AIRPLANE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC", "FOAM BOARD", "F-15"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Foam board RC airplane F-15.",
    detailedDescription: "Foam board RC airplane F-15, photographed at the field and in flight at sunset.",
    technicalSpecs: [
      { label: "Model", value: "F-15" },
      { label: "Airframe", value: "Foam board" }
    ],
    highlights: [
      "Field and flight photos of the F-15."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_47/orig-242.jpg", caption: "F-15 FOAM BOARD PLANE - PREFLIGHT AT SUNSET" },
      { src: "/assets/projects/sys_47/orig-243.jpg", caption: "F-15 FOAM BOARD PLANE ON GRAVEL" },
      { src: "/assets/projects/sys_47/orig-244.jpg", caption: "F-15 FOAM BOARD PLANE - FRONT VIEW" },
      { src: "/assets/projects/sys_47/orig-245.jpg", caption: "F-15 FOAM BOARD PLANE - HAND LAUNCH" },
      { src: "/assets/projects/sys_47/orig-247.jpg", caption: "F-15 IN FLIGHT AT SUNSET" },
      { src: "/assets/projects/sys_47/orig-248.jpg", caption: "HOLDING THE F-15 - 01" },
      { src: "/assets/projects/sys_47/orig-249.jpg", caption: "HOLDING THE F-15 - 02" },
      { src: "/assets/projects/sys_47/orig-250.jpg", caption: "HOLDING THE F-15 - 03" },
      { src: "/assets/projects/sys_47/orig-251.jpg", caption: "F-15 IN FLIGHT" },
      { src: "/assets/projects/sys_47/orig-254.jpg", caption: "F-15 FOAM BOARD PLANE ON A CAR" },
      { src: "/assets/projects/sys_47/orig-359.jpg", caption: "F-15 FOAM BOARD PLANE HELD UP AT THE FIELD" }
    ]
  },
  {
    id: "SYS_48",
    title: "SPITFIRE FOAM BOARD PLANE",
    subtitle: "FOAM BOARD PLANE PROJECT",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC", "FOAM BOARD", "SPITFIRE"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Foamboard plane project - Spitfire.",
    detailedDescription: "Foamboard Spitfire plane project, shown as foam board sheets prepared for the build.",
    technicalSpecs: [
      { label: "Model", value: "Spitfire" },
      { label: "Airframe", value: "Foam board" }
    ],
    highlights: [
      "Foam board sheets for the Spitfire build."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_48/orig-104.jpg", caption: "FOAM BOARD SHEETS FOR THE SPITFIRE BUILD" },
      { src: "/assets/projects/sys_48/orig-68.jpg", caption: "SPITFIRE MODEL HELD UP" }
    ]
  },
  {
    id: "SYS_49",
    title: "BOUGHT RC PLANE 185CM",
    subtitle: "BOUGHT PLANE - 185CM WINGSPAN",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Bought RC plane with a 185cm wingspan.",
    detailedDescription: "Bought RC plane with a 185cm wingspan, shown as parts during assembly.",
    technicalSpecs: [
      { label: "Wingspan", value: "185cm" }
    ],
    highlights: [
      "Assembly parts of the 185cm plane."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_49/orig-110.jpg", caption: "185CM PLANE - PARTS - 01" },
      { src: "/assets/projects/sys_49/orig-132.jpg", caption: "185CM PLANE - PARTS - 02" }
    ]
  },
  {
    id: "SYS_50",
    title: "EACHINE MIRAGE E500 VTOL",
    subtitle: "BOUGHT VTOL PLANE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["RC", "VTOL"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Bought VTOL plane - Eachine Mirage E500.",
    detailedDescription: "Bought Eachine Mirage E500 VTOL plane, shown during assembly on a cutting mat.",
    technicalSpecs: [
      { label: "Model", value: "Eachine Mirage E500" },
      { label: "Type", value: "VTOL" }
    ],
    highlights: [
      "Assembly video of the Eachine Mirage E500."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_50/video-138.jpg", video: "/assets/projects/sys_50/video-138.mp4", caption: "VIDEO - EACHINE MIRAGE E500 ASSEMBLY" }
    ]
  },
  {
    id: "SYS_51",
    title: "ELECTROLYTIC RUST REMOVAL",
    subtitle: "RUST REMOVAL BY ELECTROLYSIS",
    category: "HARDWARE & FABRICATION",
    tags: ["ELECTROLYSIS", "RESTORATION"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Rust removal by electrolysis.",
    detailedDescription: "Rust removal by electrolysis, shown with the electrolysis container and wiring.",
    technicalSpecs: [
      { label: "Process", value: "Electrolysis" }
    ],
    highlights: [
      "Electrolysis container and wiring for rust removal."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_51/orig-158.jpg", caption: "ELECTROLYSIS RUST-REMOVAL SETUP" }
    ]
  },
  {
    id: "SYS_52",
    title: "DIY LAB BENCH POWER SUPPLY",
    subtitle: "EARLY BENCH PSU BUILDS",
    category: "TOOLS I BUILT",
    tags: ["POWER", "PSU"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Early attempts at building a custom lab bench power supply.",
    detailedDescription: "Childhood attempts (8th grade) to build a custom lab bench power supply: a portable unit delivering up to 60V 5A, and a fixed-voltage supply converted from a computer PSU.",
    technicalSpecs: [
      { label: "Portable Unit", value: "Up to 60V / 5A" },
      { label: "Second Unit", value: "Converted computer PSU, fixed voltage" }
    ],
    highlights: [
      "Portable 60V 5A supply built in 8th grade.",
      "Fixed supply converted from a computer PSU."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_52/orig-235.jpg", caption: "PORTABLE 60V 5A PSU BUILD - 01" },
      { src: "/assets/projects/sys_52/orig-236.jpg", caption: "PORTABLE 60V 5A PSU BUILD - 02" },
      { src: "/assets/projects/sys_52/orig-237.jpg", caption: "CONVERTED COMPUTER PSU - FIXED VOLTAGE" }
    ]
  },
  {
    id: "SYS_53",
    title: "DSO138 HANDHELD OSCILLOSCOPE",
    subtitle: "DIY KIT BUILD",
    category: "TOOLS I BUILT",
    tags: ["OSCILLOSCOPE", "DIY"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "DIY build of a DSO138 handheld oscilloscope.",
    detailedDescription: "DIY project to build a DSO138 handheld oscilloscope, which later became a bench tool.",
    technicalSpecs: [
      { label: "Model", value: "DSO138" }
    ],
    highlights: [
      "Handheld DSO138 scope assembled and running."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_53/video-288.jpg", video: "/assets/projects/sys_53/video-288.mp4", caption: "VIDEO - DSO138 BOOT AND WAVEFORM" },
      { src: "/assets/projects/sys_53/video-289.jpg", video: "/assets/projects/sys_53/video-289.mp4", caption: "VIDEO - DSO138 IN HAND" }
    ]
  },
  {
    id: "SYS_54",
    title: "OPEN-SOURCE SDR HANDHELD",
    subtitle: "PORTABLE SDR TRANSCEIVER",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["SDR", "RF", "SECURITY"],
    year: "—",
    status: "DOCUMENTED",
    shortDescription: "Open-source SDR handheld for replay attacks and satellite work.",
    detailedDescription: "Open-source SDR handheld used for replay attacks, communicating with NOAA satellites, and similar RF work.",
    technicalSpecs: [
      { label: "Device", value: "Open-source SDR handheld" }
    ],
    highlights: [
      "Replay attacks and NOAA satellite communication."
    ],
    schematicType: "generic",
    links: [],
    images: [
      { src: "/assets/projects/sys_54/orig-327.jpg", caption: "OPEN-SOURCE SDR HANDHELD" }
    ]
  }
  ,
  {
    id: "SYS_55",
    title: "VAE-CELEBA",
    subtitle: "VARIATIONAL AUTOENCODER FOR FACE GENERATION",
    category: "SOFTWARE & SYSTEMS",
    tags: ["PYTORCH", "VAE", "GENERATIVE-MODELS", "CELEBA", "PYTHON"],
    year: "2020",
    status: "DOCUMENTED",
    shortDescription: "A Variational Autoencoder in PyTorch trained on CelebA faces and an anime-faces dataset, with 64x64 generation examples.",
    detailedDescription: "Implementation of a Variational Autoencoder (VAE) in PyTorch. Trained on the CelebA celebrity-faces dataset and on an anime-faces dataset, generating 64x64 samples. The repository includes the model definition (VAe.py), a dataset loader (dataset.py), and example outputs after 100 epochs on CelebA and 60 epochs on the anime dataset.",
    technicalSpecs: [
      { label: "Framework", value: "PyTorch" },
      { label: "Model", value: "Variational Autoencoder (VAE)" },
      { label: "Datasets", value: "CelebA, anime faces" },
      { label: "Output", value: "64x64 generated samples" }
    ],
    highlights: [
      "Generated CelebA faces after 100 epochs of training.",
      "Generated anime faces after 60 epochs of training.",
      "Separate dataset loader module (dataset.py)."
    ],
    schematicType: "vae",
    links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/VAE-CelebA", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_55/faces-vae.jpg", caption: "GENERATED CELEBA FACES (100 EPOCHS)" },
      { src: "/assets/projects/sys_55/anime-vae.jpg", caption: "GENERATED ANIME FACES (60 EPOCHS)" },
      { src: "/assets/projects/sys_55/model-architecture.png", caption: "VAE MODEL ARCHITECTURE" }
    ]
  },
  {
    id: "SYS_56",
    title: "2PASM",
    subtitle: "TWO-PASS ASSEMBLER",
    category: "SOFTWARE & SYSTEMS",
    tags: ["C", "ASSEMBLER", "COMPILERS", "MAKEFILE"],
    year: "2025",
    status: "COMPLETED",
    shortDescription: "A two-pass assembler written in C that assembles assembly source into object, entry and extern files.",
    detailedDescription: "A two-pass assembler written in C, built as a programming lab course project. The first pass builds the symbol table; the second pass encodes instructions and emits the output files: .ob (object), .ent (entries) and .ext (externals). Organized into modules (assembler.c, parser, symbol table and more), built with a Makefile, and shipped with tests.",
    technicalSpecs: [
      { label: "Language", value: "C" },
      { label: "Design", value: "Two-pass: symbol table, then encoding" },
      { label: "Outputs", value: ".ob, .ent, .ext files" },
      { label: "Build", value: "Makefile, includes tests" }
    ],
    highlights: [
      "First pass builds the symbol table; second pass encodes and emits output files.",
      "Modular C codebase: parser, symbol table and assembler core.",
      "Written as a programming lab course project."
    ],
    schematicType: "generic",
    links: []
  },
  {
    id: "SYS_57",
    title: "BLENDER 3D-PRINT PREPROCESSING",
    subtitle: "HEADLESS BPY PIPELINE FOR PRINT-READY MESHES",
    category: "TOOLS I BUILT",
    tags: ["BLENDER", "BPY", "3D-PRINTING", "AUTOMATION", "PYTHON"],
    year: "2025",
    status: "COMPLETED",
    shortDescription: "A headless Blender (bpy) pipeline that takes a raw mesh and outputs a print-ready model: retopology, resizing, cleanup and hollowing.",
    detailedDescription: "A headless Blender pipeline (bpy, Blender 4.2.16 LTS) that prepares meshes for 3D printing. Steps include retopology (Quadriflow / decimate), resizing to exact millimeter dimensions, mesh cleanup with the Print3D-Toolbox add-on, and hollowing with configurable wall thickness. Configured through a YAML file and run via a Makefile.",
    technicalSpecs: [
      { label: "Environment", value: "Blender 4.2.16 LTS, headless bpy" },
      { label: "Retopology", value: "Quadriflow / decimate" },
      { label: "Cleanup", value: "Print3D-Toolbox add-on" },
      { label: "Config", value: "YAML config file, Makefile runner" }
    ],
    highlights: [
      "Fully headless: no GUI required, runs from the command line.",
      "Hollowing with configurable wall thickness for resin-style prints.",
      "Resize to exact millimeter dimensions before export."
    ],
    schematicType: "generic",
    links: []
  },
  {
    id: "SYS_58",
    title: "CHESS GAME",
    subtitle: "CLIENT-SERVER CHESS IN C++",
    category: "SOFTWARE & SYSTEMS",
    tags: ["C++", "CLIENT-SERVER", "VISUAL-STUDIO", "GAME"],
    year: "2019",
    status: "COMPLETED",
    shortDescription: "A chess game in C++ with a client-server architecture, built as a Visual Studio solution.",
    detailedDescription: "A chess game written in C++ using a client-server architecture. The repository contains a Visual Studio solution with the game client and the server components.",
    technicalSpecs: [
      { label: "Language", value: "C++" },
      { label: "Architecture", value: "Client-server" },
      { label: "Environment", value: "Visual Studio solution" }
    ],
    highlights: [
      "Full chess game over a client-server split.",
      "Visual Studio solution layout."
    ],
    schematicType: "generic",
    links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Chess-Game", type: "github" }
    ]
  },
  {
    id: "SYS_59",
    title: "MNIST FROM SCRATCH",
    subtitle: "NEURAL NETWORK USING ONLY NUMPY",
    category: "SOFTWARE & SYSTEMS",
    tags: ["PYTHON", "NUMPY", "NEURAL-NETWORK", "MNIST", "FROM-SCRATCH"],
    year: "2019",
    status: "COMPLETED",
    shortDescription: "A neural network for MNIST handwritten-digit recognition implemented from scratch using only NumPy - no ML frameworks.",
    detailedDescription: "A neural network that recognizes MNIST handwritten digits, implemented from scratch in a single script (mnist.py) using only NumPy: forward pass, backpropagation and training are all written by hand, without any machine-learning framework.",
    technicalSpecs: [
      { label: "Language", value: "Python" },
      { label: "Dependencies", value: "NumPy only" },
      { label: "Dataset", value: "MNIST handwritten digits" }
    ],
    highlights: [
      "Forward pass and backpropagation written by hand.",
      "No TensorFlow, PyTorch or any ML framework - NumPy only.",
      "Single-file implementation (mnist.py)."
    ],
    schematicType: "generic",
    links: []
  },
  {
    id: "SYS_60",
    title: "CHANGELANG",
    subtitle: "BROWSER EXTENSION FOR LANGUAGE SWITCHING",
    category: "TOOLS I BUILT",
    tags: ["BROWSER-EXTENSION", "JAVASCRIPT", "PRODUCTIVITY"],
    year: "2020",
    status: "COMPLETED",
    shortDescription: "A browser extension that fixes text typed in the wrong keyboard language.",
    detailedDescription: "A browser extension that converts text typed in the wrong keyboard layout. The repository contains the extension's background script (background.js), content logic (changelang.js), manifest (manifest.json) and icon.",
    technicalSpecs: [
      { label: "Type", value: "Browser extension" },
      { label: "Language", value: "JavaScript" },
      { label: "Files", value: "background.js, changelang.js, manifest.json" }
    ],
    highlights: [
      "Converts text typed in the wrong keyboard layout."
    ],
    schematicType: "generic",
    links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/ChangeLang", type: "github" }
    ]
  },
  {
    id: "SYS_61",
    title: "LUDUM DARE 46",
    subtitle: "GAME-JAM ENTRY BUILT IN UNITY",
    category: "SOFTWARE & SYSTEMS",
    tags: ["UNITY", "GAME-JAM", "LUDUM-DARE", "C#"],
    year: "2020",
    status: "COMPLETED",
    shortDescription: "Our first Ludum Dare game, built in Unity for the Ludum Dare 46 game jam.",
    detailedDescription: "A game built in Unity for the Ludum Dare 46 game jam - our first Ludum Dare game. The repository contains the full Unity project (Assets, Packages and ProjectSettings).",
    technicalSpecs: [
      { label: "Engine", value: "Unity" },
      { label: "Event", value: "Ludum Dare 46 game jam" }
    ],
    highlights: [
      "Our first Ludum Dare game, built under game-jam time constraints."
    ],
    schematicType: "generic",
    links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Ludum-Dare-46", type: "github" }
    ]
  },
  {
    id: "SYS_62",
    title: "GITART",
    subtitle: "COMMIT-HISTORY PIXEL ART ON YOUR GITHUB GRAPH",
    category: "TOOLS I BUILT",
    tags: ["NEXT.JS", "TAILWIND", "NEXTAUTH", "GITHUB-OAUTH", "WEB-APP"],
    year: "2026",
    status: "OPERATIONAL",
    shortDescription: "A Next.js web app that draws pixel art onto your GitHub contribution graph by generating commits on the right dates.",
    detailedDescription: "A Next.js + Tailwind web app that draws pixel art onto the 52x7 GitHub contribution graph. It signs in with GitHub OAuth (NextAuth), renders a 52x7 grid the user paints on, and a commit engine (lib/commit-engine.ts with an apply route) generates the commits on the matching dates to produce the drawing.",
    technicalSpecs: [
      { label: "Stack", value: "Next.js + Tailwind" },
      { label: "Auth", value: "NextAuth with GitHub OAuth" },
      { label: "Canvas", value: "52x7 contribution grid" }
    ],
    highlights: [
      "Paints onto the real GitHub contribution graph by back-dating generated commits.",
      "GitHub OAuth sign-in via NextAuth."
    ],
    schematicType: "generic",
    links: []
  },
  {
    id: "SYS_63",
    title: "SHELFIE",
    subtitle: "PHOTO-TO-3D-PRINTED FIGURINE PLATFORM",
    category: "SOFTWARE & SYSTEMS",
    tags: ["PYTHON", "TYPESCRIPT", "GOOGLE CLOUD", "GEMINI API", "3D-PRINTING", "N8N"],
    year: "2025",
    status: "LIVE_IN_PRODUCTION",
    featured: true,
    shortDescription: "B2C web platform that turns a personal photo into a custom 3D-printed figurine. Upload a photo, an AI pipeline generates a stylized 3D character, the customer approves a preview, and the figurine is printed and delivered. Built with a partner; live at shelfie.space.",
    detailedDescription: "End-to-end B2C product: a customer uploads a personal photo, a generative-AI pipeline (Gemini API) restyles it into a 3D character, a 3D model is generated and shown as a preview the customer approves before ordering, and approved figurines are 3D-printed in full color and delivered. Python backend services and a TypeScript storefront run on Google Cloud with separate dev, staging and production environments. Operations include an internal order-management admin panel, Sentry production monitoring, n8n marketing automations and a Meta ads funnel.",
    technicalSpecs: [
      { label: "Pipeline", value: "Photo -> AI 3D character -> print-ready model -> full-color print" },
      { label: "Backend", value: "Python services on Google Cloud (dev/staging/prod)" },
      { label: "Frontend", value: "TypeScript web storefront" },
      { label: "Generation", value: "Gemini API + 3D model generation" },
      { label: "Ops", value: "Admin panel, Sentry, n8n, Meta Ads" }
    ],
    highlights: [
      "Turns a single personal photo into a physical full-color 3D-printed figurine.",
      "Customers review and approve a preview before anything is printed.",
      "Production infrastructure on Google Cloud with an order-management admin panel and monitoring.",
      "Live in production at shelfie.space."
    ],
    schematicType: "shelfie",
    links: [
      { label: "SHELFIE.SPACE", url: "https://shelfie.space", type: "live" }
    ],
    images: [
      { src: "/assets/projects/sys_63/hero-print-kayak.jpg", caption: "FINISHED FULL-COLOR 3D-PRINTED FIGURINE, HAND-HELD FOR SCALE" },
      { src: "/assets/projects/sys_63/ui-home-live.jpg", caption: "LIVE STOREFRONT AT SHELFIE.SPACE" },
      { src: "/assets/projects/sys_63/ui-how-it-works.jpg", caption: "UPLOAD -> PREVIEW -> RECEIVE: THE CUSTOMER FLOW" }
    ]
  },
  {
    id: "SYS_64",
    title: "RESURRECTING A \"DEAD\" TOYOTA HYBRID BATTERY",
    subtitle: "DIAGNOSIS AND REPAIR WRITE-UP: 2013 TOYOTA AURIS HYBRID",
    category: "HARDWARE & FABRICATION",
    tags: ["TOYOTA HYBRID", "OBD-II", "DIAGNOSTICS", "PCB REWORK", "NI-MH"],
    year: "—",
    status: "WRITEUP_AVAILABLE",
    shortDescription: "A mechanic condemned the high-voltage battery pack on my 2013 Toyota Auris Hybrid after fault code P0B47-123. A dead scrapyard replacement pack forced a load-test and waveform investigation that traced the fault to one corroded pin on Battery Smart Unit board 175131-7230.",
    detailedDescription: "My 2013 Toyota Auris Hybrid (ZWE186) lit up with \"Check Hybrid System\" and logged fault code P0B47-123 (Hybrid Battery Voltage Sensor \"C\" Circuit Low). A mechanic read the code, told me the battery cells were dead, and recommended replacing the entire high-voltage battery pack. We installed a used replacement pack from a scrapyard, which arrived completely dead (P308A, 0 V across all blocks). That failed swap forced me to diagnose my existing pack instead of throwing it away. Testing the pack under real electrical load cleared the cells, and opening the battery's monitoring board exposed a single metal pin corroded all the way through.",
    technicalSpecs: [
      { label: "Vehicle", value: "2013 Toyota Auris Hybrid (E180 / ZWE186)" },
      { label: "Primary DTC (Fault Code)", value: "P0B47-123 - Hybrid Battery Voltage Sensor \"C\" Circuit Low (Pending, Current, History)" },
      { label: "BSU PCB Marking", value: "175131-7230 with orange >PA66-GF15< voltage-sense header" },
      { label: "Diagnostic Tools", value: "Autel OBD-II scanner (live data, freeze frame, Graph Merge), digital multimeter" },
      { label: "Rework Tools", value: "Soldering iron, insulated hookup wire" }
    ],
    highlights: [],
    schematicType: "generic",
    links: [
      { label: "FULL WRITE-UP", url: "/projects/auris-p0b47/" },
      { label: "GITHUB REPOSITORY", url: "https://github.com/lidorshimoni/toyota-auris-p0b47-fix", type: "github" }
    ],
    images: [
      { src: "/assets/projects/auris-p0b47/13-bench-multimeter-4v8.jpg", caption: "Bench multimeter displaying the 004.8 V floating open-circuit reading across Pair 5 with the orange Service Plug removed." },
      { src: "/assets/projects/auris-p0b47/16-opened-pack-cells-candid.jpg", caption: "Inside the pack: 28 Ni-MH modules bolted together with copper busbars, with the orange voltage-sense harness running along the front and the second battery pack in the background." },
      { src: "/assets/projects/auris-p0b47/00-auris-hybrid-exterior.jpg", caption: "The 2013 Toyota Auris Hybrid (ZWE186) that threw P0B47-123." },
      { src: "/assets/projects/auris-p0b47/06-bsu-pin-corrosion-macro.png", caption: "Macro view of the corroded header pin on BSU board 175131-7230 next to resistor R845" }
    ]
  }
];

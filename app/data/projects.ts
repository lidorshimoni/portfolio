export interface ProjectLink {
  label: string;
  url: string;
  type?: "github" | "hackaday" | "hackster" | "pypi" | "live" | "docs";
}

export interface ProjectImage {
  src: string;
  caption: string;
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export type ProjectCategory = 
  | "ALL"
  | "HARDWARE & FABRICATION"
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
  | "rover";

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
      { label: "Actuators", value: "2g Sub-Micro Servos" },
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
      { label: "PYPI_NORDIC_UART", url: "https://pypi.org/project/NordicUARTSerialDriver/", type: "pypi" }
    ],
        images: [
      { src: "/assets/projects/sys_01/hero-handheld.jpg", caption: "95MM TINY TITAN, HAND-HELD FOR SCALE" },
      { src: "/assets/projects/sys_01/marble-front.jpg", caption: "ASSEMBLED PROTOTYPE, FRONT PROFILE" },
      { src: "/assets/projects/sys_01/marble-kneel.jpg", caption: "POSE ARTICULATION TEST" },
      { src: "/assets/projects/sys_01/witmotion-board.png", caption: "WITMOTION 16CH BLE SERVO DRIVER BOARD" },
      { src: "/assets/projects/sys_01/pc-software.png", caption: "VENDOR PC UTILITY (REPLACED BY CUSTOM DRIVERS)" }
    ]
  },
  {
    id: "SYS_02",
    title: "BENCHTOP CT SCANNER",
    subtitle: "HARD BREMSSTRAHLUNG RADIOGRAPHY & COMPUTED TOMOGRAPHY",
    category: "HARDWARE & FABRICATION",
    tags: ["HIGH-VOLTAGE", "X-RAY", "TOMOGRAPHY", "PYTHON"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    featured: true,
    shortDescription: "Benchtop computed tomography (CT) scanner: a salvaged CRT television tube as an X-ray source, a rotating specimen stage, camera capture, and Python reconstruction of projections into tomographic slices.",
    detailedDescription: "Built a functional benchtop CT scanner from salvaged high-voltage electronics. A CRT television tube serves as the X-ray source, driven by a high-voltage supply built around a flyback transformer. The X-rays are converted to visible light on a scintillator screen and captured by camera while a motorized stage rotates the specimen; the captured projections are reconstructed into cross-sectional slices in Python.",
    technicalSpecs: [
      { label: "Radiation Source", value: "CRT Vacuum Tube" },
      { label: "High-Voltage Supply", value: "Flyback-Transformer Based" },
      { label: "Motion", value: "Motorized Rotating Specimen Stage" },
      { label: "Reconstruction", value: "Python" }
    ],
    highlights: [
      "X-ray source built from a salvaged CRT tube.",
      "Rotating-stage projection capture.",
      "Software reconstruction of interior cross-sections."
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
    category: "HARDWARE & FABRICATION",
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
      { src: "/assets/projects/sys_03/img82.jpg", caption: "PELTIER COLD-STAGE ICE-BATH CALIBRATION TEST" }
    ]
  },
  {
    id: "SYS_05",
    title: "REWOUND MOT SPOT WELDER",
    subtitle: "REWOUND MICROWAVE-TRANSFORMER BATTERY TAB WELDER",
    category: "HARDWARE & FABRICATION",
    tags: ["HIGH-CURRENT", "TRANSFORMER-REWINDING", "18650-PACKS"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Battery tab spot welder built from rewound microwave oven transformers, for assembling lithium-ion battery packs.",
    detailedDescription: "Built a high-current spot welder for assembling 18650 lithium-ion battery packs. Two microwave oven transformers were rewound with heavy-gauge copper cable as high-current secondaries, with timed pulse control for clean nickel-tab welds.",
    technicalSpecs: [
      { label: "Core", value: "2x Rewound Microwave Oven Transformers" },
      { label: "Secondary", value: "Heavy-Gauge Copper Cable" },
      { label: "Use", value: "Nickel Tab Welding for 18650 Packs" }
    ],
    highlights: [
      "Rewound salvaged transformers for high-current output.",
      "Fabricated custom Li-ion battery packs."
    ],
    schematicType: "spot-welder",
        links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
        images: [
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
    category: "HARDWARE & FABRICATION",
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
      { src: "/assets/projects/sys_08/img89.jpg", caption: "ZVS INDUCTION HEATER - WORK COIL & DRIVER BOARD" },
      { src: "/assets/projects/sys_08/img92.jpg", caption: "ZVS DRIVER - HEATSINKS, CAPACITOR BANK & TOROID CHOKES" },
      { src: "/assets/projects/sys_08/img93.jpg", caption: "ZVS INDUCTION HEATER BUILD - OUTPUT STAGE" }
    ]
  },
  {
    id: "SYS_09",
    title: "HIGH-VOLTAGE LICHTENBERG RIG",
    subtitle: "2.2KV DIELECTRIC BREAKDOWN FRACTAL DISCHARGE",
    category: "HARDWARE & FABRICATION",
    tags: ["HIGH-VOLTAGE", "FRACTAL-BURNING"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "High-voltage Lichtenberg wood-burning rig driven by a microwave oven transformer, producing fractal burn figures in electrolyte-treated wood.",
    detailedDescription: "Built a high-voltage rig for burning Lichtenberg fractal figures into wood. A microwave oven transformer drives current through wood treated with an electrolyte solution; the discharge carbonizes branching, lightning-like channels along the grain.",
    technicalSpecs: [
      { label: "Source", value: "Microwave Oven Transformer" },
      { label: "Method", value: "Electrolyte-Treated Wood" },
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
      { src: "/assets/projects/sys_09/img78.jpg", caption: "LICHTENBERG FRACTAL DISCHARGE IN WOOD - PANEL 03" }
    ]
  },
  {
    id: "SYS_10",
    title: "CUSTOM 3D PRINTERS & MODS",
    subtitle: "BUILT & UPGRADED FDM MACHINES",
    category: "HARDWARE & FABRICATION",
    tags: ["FDM", "MODS", "UPGRADES", "PROTOTYPING"],
    year: "2023",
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
      { src: "/assets/projects/sys_10/img67.jpg", caption: "CUSTOM PRINTER - FRAME & ELECTRONICS ASSEMBLY" }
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
      { src: "/assets/projects/sys_13/img14.jpg", caption: "TWIN-MOTOR PRINTED WING - TOP PROFILE" },
      { src: "/assets/projects/sys_13/img15.jpg", caption: "WING UNDERSIDE - TWIN MOTOR PODS & HATCH" },
      { src: "/assets/projects/sys_13/img23.jpg", caption: "REAR VIEW - TWIN PUSHER MOTORS & WINGLETS" },
      { src: "/assets/projects/sys_13/img25.jpg", caption: "LOW ANGLE - TWO-TONE PRINT FINISH" },
      { src: "/assets/projects/sys_13/img95.jpg", caption: "3D-PRINTED AIRFRAME COMPONENTS, PRE-ASSEMBLY" }
    ]
  },
  {
    id: "SYS_14",
    title: "HOT-WIRE CUT FOAM RC GLIDER",
    subtitle: "AERODYNAMIC XPS WING CARVED WITH NICHROME BOW CUTTER",
    category: "ROBOTICS & AEROSPACE",
    tags: ["HOT-WIRE", "NICHROME", "XPS-FOAM", "GLIDER", "AERODYNAMICS"],
    year: "2022",
    status: "FLIGHT_TESTED",
    shortDescription: "Long-endurance RC thermal glider built with custom nichrome hot-wire bow cutter, high-density extruded polystyrene (XPS) foam airfoils, and fiberglass strapping reinforcement.",
    detailedDescription: "Fabricated an efficient, high-aspect-ratio RC soaring glider utilizing custom thermal cutting tools. Constructed an adjustable tension wooden bow strung with 0.5mm nichrome resistance wire, powered by a variable DC bench power supply calibrated to the precise sublimation temperature of extruded polystyrene (XPS). Guided the wire along laser-cut aluminum airfoil templates (Clark-Y and Selig profiles) with tapered root-to-tip chord progression. Reinforced the foam wings with embedded carbon fiber strip spars and bi-directional fiberglass tape, producing an ultra-light, smooth wing with exceptional lift-to-drag ratio.",
    technicalSpecs: [
      { label: "Wingspan", value: "1400 mm" },
      { label: "Wing Loading", value: "18 g/dm² (ultra-low thermal soaring)" },
      { label: "Core Material", value: "High-Density Extruded Polystyrene (XPS Insulation Foam)" },
      { label: "Cutting Rig", value: "Custom Spring-Tensioned Nichrome Wire Bow (12V / 3.5A DC)" },
      { label: "Airfoil Profile", value: "Clark-Y Root transitioning to Selig 3021 Tip" },
      { label: "Reinforcement", value: "Unidirectional Carbon Strip + 3M Bi-directional Glass Tape" }
    ],
    highlights: [
      "Engineered hand-crafted nichrome wire hot cutter with variable heat regulation.",
      "Hand-shaped aerodynamic wing cores with smooth, clean skin surfaces.",
      "Achieved 25+ minute unpowered thermal glide times in ridge soaring tests.",
      "High crash resilience with flexible foam memory and easy CA/epoxy field repair."
    ],
    schematicType: "rc-hotwire",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_14/img53.jpg", caption: "HOT-WIRE CUT GLIDER - COMPLETE AIRFRAME, TOP" },
      { src: "/assets/projects/sys_14/img54.jpg", caption: "FUSELAGE & CARBON LANDING GEAR - FRONT DETAIL" },
      { src: "/assets/projects/sys_14/img56.jpg", caption: "GLIDER OVERHEAD - WING & TAIL PLANFORM" },
      { src: "/assets/projects/sys_14/img61.jpg", caption: "TAIL SECTION & WING - OVERHEAD VIEW" }
    ]
  },
  {
    id: "SYS_15",
    title: "SCRATCH-BUILT RC FLYING WINGS",
    subtitle: "PUSHER DELTA WINGS - DESIGN, BUILD & FLIGHT",
    category: "ROBOTICS & AEROSPACE",
    tags: ["FOAM", "DELTA-WING", "PUSHER", "BRUSHLESS", "AGILE"],
    year: "2022",
    status: "FLIGHT_TESTED",
    shortDescription: "Scratch-built RC flying wings with elevon control and a protected pusher motor, designed and flown for high-agility aerobatics and rapid iteration.",
    detailedDescription: "Designed, built, and piloted high-agility RC flying wings. The flying-wing layout keeps the airframe simple and light, with dual elevons handling pitch and roll. A pusher motor configuration protects the motor and propeller during rough landings. Tuned for tight loops, fast rolls, and high-alpha slow flight, with airframes durable enough to survive repeated crash-and-repair cycles between iterations.",
    technicalSpecs: [
      { label: "Airframe Configuration", value: "Delta Wing Pusher Configuration" },
      { label: "Control Surfaces", value: "Dual Elevons, 2x 9g Micro Servos" },
      { label: "Motor & ESC", value: "1806 2300KV Motor + 12A SimonK ESC + 5030 Prop" },
      { label: "Flight Characteristics", value: "High-G aerobatics, high stall angle, extreme crash resilience" }
    ],
    highlights: [
      "Rapid fabrication from raw materials to flight-ready in a single day.",
      "Pusher motor configuration protects motor shaft and propeller during rough landings.",
      "Excellent high-alpha slow flight capabilities and tight roll response.",
      "Cost-effective platform for aggressive low-altitude maneuvers and pilot training."
    ],
    schematicType: "rc-wing",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_15/img7.jpg", caption: "DELTA WING - TOP PROFILE" },
      { src: "/assets/projects/sys_15/img9.jpg", caption: "WING UNDERSIDE - SERVOS & MOTOR MOUNT" },
      { src: "/assets/projects/sys_15/img10.jpg", caption: "FLYING WING - FULL TOP VIEW" },
      { src: "/assets/projects/sys_15/img26.jpg", caption: "NOSE-ON VIEW - ELEVONS & WINGLETS" }
    ]
  },
  {
    id: "SYS_16",
    title: "DEEP CONVOLUTIONAL FACE SYNTHESIZER",
    subtitle: "DCGAN & CGAN FACIAL GENERATION & ATTRIBUTE MORPHING",
    category: "SOFTWARE & SYSTEMS",
    tags: ["TENSORFLOW", "DCGAN", "CGAN", "OPENCV", "LATENT-SPACE"],
    year: "2020",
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
      { src: "/assets/projects/sys_17/img6.jpg", caption: "CUSTOM 5-INCH FPV FREESTYLE QUAD - CARBON FRAME" },
      { src: "/assets/projects/sys_17/img31.jpg", caption: "CINEWHOOP - DUCTED 3-INCH FPV, TOP VIEW" },
      { src: "/assets/projects/sys_17/img34.jpg", caption: "CINEWHOOP FPV - FRONT PROFILE WITH DUCTS" },
      { src: "/assets/projects/sys_17/img88.jpg", caption: "TS832 5.8GHZ VTX WIRING - BUILD IN PROGRESS" }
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
      { src: "/assets/projects/sys_18/img1.jpg", caption: "ARDUCOPTER HEXACOPTER - FIELD ASSEMBLY" }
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
      { src: "/assets/projects/sys_19/img22.jpg", caption: "FS-I6 TRANSMITTER PAIR, TOP PROFILE" }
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
    category: "HARDWARE & FABRICATION",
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
      { src: "/assets/projects/sys_25/img71.jpg", caption: "ELECTROLYTIC RUST REMOVAL - ELECTROLYSIS BATH" }
    ]
  },
  {
    id: "SYS_26",
    title: "CUSTOM MULTI-RAIL BENCH LAB PSU",
    subtitle: "REGULATED HIGH-PRECISION CC/CV LABORATORY POWER SUPPLY",
    category: "HARDWARE & FABRICATION",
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
    category: "HARDWARE & FABRICATION",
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
    detailedDescription: "A clone of the Icy Tower game built in PyGame, written as a platform for developing an AI bot: the bot is trained with NEAT (NeuroEvolution of Augmenting Topologies), and the game has play, train-bot and test-bot modes.",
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
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Icy-Tower_NEAT_AI", type: "github" }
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
    year: "2020",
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
      { label: "GITHUB_HEAPLAB", url: "https://github.com/lidorshimoni/HeapLab", type: "github" }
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
    tags: ["MICRO-SERVOS", "3D-PRINTING", "ESP32", "PARAMETRIC-CAD", "MINIATURIZATION"],
    year: "2026",
    status: "WORK_IN_PROGRESS",
    featured: true,
    shortDescription: "A 35mm robot arm designed to challenge the Guinness World Record for the world's smallest robot arm (current record: 39.25mm, as of October 2026). Application filed October 2026. Work in progress: the arm is not built yet, and no record is held or claimed.",
    detailedDescription: "Work in progress - the arm has not been built yet. MicroArm-35 is an active Guinness World Record attempt for the smallest robot arm. The parametric CAD design targets a 35mm maximum dimension - measured on the arm itself, independently of its controller and base - using 2g sub-micro servos carried over from the Tiny Titan build and resin 3D printing for sub-millimeter assembly tolerances. The Guinness application was filed in October 2026. This is an attempt in progress: no record is held or claimed.",
        technicalSpecs: [
      { label: "Target Max Dimension", value: "35 mm (current design: 34.3 mm)" },
      { label: "Current Record", value: "39.25 mm (as of October 2026)" },
      { label: "Actuators", value: "2g Sub-Micro Servos" },
      { label: "Controller", value: "ESP32 (external to measured arm)" },
      { label: "Fabrication", value: "Resin 3D printing, sub-mm tolerances" },
      { label: "Status", value: "Guinness application filed Oct 2026; verification pending" }
    ],
        highlights: [
      "Guinness World Record application filed October 2026 for smallest robot arm - an attempt, not a held record.",
      "Parametric CAD designed around 2g micro servos proven in the Tiny Titan build.",
      "Resin-printed structure with sub-millimeter assembly tolerances."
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
      { src: "/assets/projects/sys_35/img99.jpg", caption: "PHOTO LITHOPHANE PANEL - BACKLIT DETAIL" }
    ]
  },
  {
    id: "SYS_36",
    title: "HDD DATA RECOVERY & PCB TRANSPLANT",
    subtitle: "WD 2TB CONTROLLER BOARD SWAP WITH FLASH ROM TRANSFER",
    category: "HARDWARE & FABRICATION",
    tags: ["DATA-RECOVERY", "PCB-SWAP", "FIRMWARE-TRANSFER", "SOLDERING"],
    year: "2025",
    status: "DATA_RECOVERED",
    shortDescription: "Recovered data from a failed WD 2TB portable HDD by swapping the controller PCB and transferring the original flash ROM chip so the donor board kept the drive's unique adaptive parameters.",
    detailedDescription: "A WD 2TB portable drive with a soldered USB interface (no native SATA) stopped enumerating. Diagnosed a failed controller PCB, sourced a matching donor board, and transferred the original flash ROM chip - which stores drive-unique adaptive data - onto the donor PCB. The teardown covered head-stack and platter inspection and the ROM transplant itself.",
        technicalSpecs: [
      { label: "Drive", value: "WD 2TB 2.5\" USB Portable (WD20SMZW family)" },
      { label: "Fault", value: "Dead controller PCB" },
      { label: "Method", value: "Donor PCB swap + original flash ROM transfer" },
      { label: "Interface", value: "Soldered USB 3.0 Micro-B (no native SATA)" }
    ],
    highlights: [
      "Flash ROM transfer preserved drive-unique adaptive data across the board swap.",
      "Worked around the soldered USB-only interface with no native SATA fallback.",
      "Full teardown documented: head stack, platters, ROM transplant."
    ],
    schematicType: "hdd",
        links: [],
        images: [
      { src: "/assets/projects/sys_36/img5.jpg", caption: "OPENED HDD - HEAD STACK & PLATTER INSPECTION" },
      { src: "/assets/projects/sys_36/img62.jpg", caption: "WD 2TB USB DRIVE - DONOR PCB FIT CHECK" },
      { src: "/assets/projects/sys_36/img63.jpg", caption: "PCB CORROSION UNDER EMI SHIELD - FAULT SITE" },
      { src: "/assets/projects/sys_36/img64.jpg", caption: "SOLDERED USB MICRO-B INTERFACE ON CONTROLLER PCB" },
      { src: "/assets/projects/sys_36/img65.jpg", caption: "CONTROLLER PCB - FLASH ROM TRANSFER" }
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
      { src: "/assets/projects/sys_37/img69.jpg", caption: "FEATHER WINGS WORN - BUILD FIT TEST" }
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
        images: [
      { src: "/assets/projects/sys_38/img91.jpg", caption: "ARDUINO ROBOT CAR - MOTOR DRIVER & SENSOR WIRING" }
    ]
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
  }
];


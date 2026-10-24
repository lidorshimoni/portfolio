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
    shortDescription: "Ultra-miniature 95mm humanoid robot with 6 degrees of freedom, built as a Guinness World Record attempt (concluded). Reverse-engineered the proprietary WitMotion binary protocol over UART and BLE Nordic UART Service, creating custom Python drivers published to PyPI.",
    detailedDescription: "Designed and built to challenge the Guinness World Record for the smallest humanoid robot (then 141mm; at 95mm it was 32% smaller, but a 57.676mm robot claimed the record before verification concluded - attempt concluded, no record held). Powered by 6 ultra-miniature 2g sub-micro servos and an all-in-one WitMotion 16-channel Bluetooth PWM driver board stepped up from dual 200mAh 1S LiPo cells. When vendor software proved inadequate and restricted, reverse-engineered the serial protocol by packet sniffing, identified the 5-byte motor command packet, and bypassed Android restrictions by reverse-engineering Nordic UART Service (NUS) over BLE on iOS. Authored and published two open-source Python drivers on PyPI enabling full wireless teleoperation.",
    technicalSpecs: [
      { label: "Height", value: "95 mm" },
      { label: "Weight", value: "62 g (with batteries)" },
      { label: "Degrees of Freedom", value: "6 DOF" },
      { label: "Actuators", value: "6x 2.0g Sub-Micro Servos" },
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
      { src: "/assets/projects/sys_01/marble-kneel.jpg", caption: "6-DOF POSE ARTICULATION TEST" },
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
    subtitle: "HARD BREMSSTRAHLUNG RADIOGRAPHY & COMPUTED TOMOGRAPHY",
    category: "TOOLS I BUILT",
    tags: ["HIGH-VOLTAGE", "BREMSSTRAHLUNG", "RADON-TRANSFORM", "ARDUINO", "OPENCV", "SCINTILLATOR"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    featured: true,
    shortDescription: "Computed Tomography scanner utilizing a salvage CRT TV vacuum tube driven by a flyback transformer and Cockcroft-Walton multiplier for X-ray generation, a dental intensifying screen, and an Arduino rotating platform.",
    detailedDescription: "Constructed a functional benchtop computed tomography (CT) scanner from salvaged high-voltage electronics. Repurposed an evacuated CRT television tube as a cold-cathode Bremsstrahlung X-ray source, driven by an external flyback transformer and a multi-stage Cockcroft-Walton voltage multiplier reaching 30-35kV acceleration voltage. Penetrating X-ray photons strike a dental intensifying screen (gadolinium oxysulfide phosphor), converting ionising radiation into visible green photons captured by a high-exposure DSLR camera. An Arduino-driven NEMA-17 stepper rotates the specimen stage in 1° increments across 360°. Captured projections are reconstructed into 2D tomographic slices using the Radon transform and Filtered Backprojection (FBP) in Python.",
    technicalSpecs: [
      { label: "Radiation Source", value: "CRT Vacuum Tube Bremsstrahlung Emission" },
      { label: "High-Voltage Supply", value: "Flyback Transformer + Cockcroft-Walton Multiplier (35kV)" },
      { label: "Detector", value: "Rare-Earth Dental Intensifying Screen (Gd2O2S:Tb)" },
      { label: "Image Capture", value: "DSLR High-ISO Long-Exposure Camera" },
      { label: "Motion Control", value: "Arduino Uno + A4988 + NEMA-17 Precision Turntable" },
      { label: "Angular Step", value: "1.0° (360 total projections per scan)" },
      { label: "Reconstruction", value: "Python, OpenCV, Filtered Backprojection (Radon Transform)" }
    ],
    highlights: [
      "Generated energetic Bremsstrahlung X-rays using salvaged CRT tube accelerated by 35kV.",
      "Synchronized Arduino turntable step rotation with DSLR shutter release trigger.",
      "Converted X-ray photon flux into visible spectrum using dental phosphor scintillator.",
      "Computed true cross-sectional interior density slices without destructive testing.",
      "Built custom lead-shielded acrylic enclosure with remote power interlock."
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
    tags: ["PELTIER-STACK", "HIGH-VOLTAGE", "RADIATION-PHYSICS", "THERMODYNAMICS", "ISOPROPYL"],
    year: "2023",
    status: "OPERATIONAL",
    featured: true,
    shortDescription: "Continuous diffusion cloud chamber powered by stacked Peltier modules and a fly-zapper electrostatic clearing grid, visualizing alpha and beta particle tracks from Thorium, Americium, and Uranium sources.",
    detailedDescription: "Built a continuous-operation diffusion cloud chamber to detect subatomic particles at atmospheric pressure without liquid nitrogen or dry ice. Employs a multi-stage stack of TEC1-12706 thermoelectric Peltier modules coupled to a heavy aluminum CPU liquid-cooling block, driving the black anodized baseplate below -30°C. 99.9% isopropyl alcohol evaporates from a heated top felt reservoir and descends through a steep thermal gradient, forming a supersaturated vapor zone. A ~1.5kV electrostatic clearing grid (salvaged from a fly zapper) sweeps background ions from the active volume. Introducing radioactive isotopes (Americium-241 from smoke detectors, Thorium-232 from lantern mantles, and Uranium-238 autunite ore from eBay) produces vivid ionisation condensation tracks showing distinct thick alpha lines and tortuous beta curls.",
    technicalSpecs: [
      { label: "Cooling Engine", value: "Stacked TEC1-12706 Peltier Modules (Cascade)" },
      { label: "Base Temperature", value: "-32°C (continuous steady state)" },
      { label: "Working Fluid", value: "99.9% Isopropyl Alcohol (IPA)" },
      { label: "Electrostatic Field", value: "~1.5kV DC (repurposed fly-zapper oscillator)" },
      { label: "Heat Rejection", value: "Liquid-Cooled Aluminum Water Block + 240mm Radiator" },
      { label: "Test Isotopes", value: "Am-241 (Alpha), Th-232 (Alpha/Beta), U-238 (Decay Chain)" }
    ],
    highlights: [
      "Achieved sub-zero steady-state condensation zone without dry ice using thermoelectric cascades.",
      "Integrated 1.5kV electrostatic ion clearing field for razor-sharp track visibility.",
      "Visualized individual alpha particle Bragg peak trajectories in real time.",
      "Documented distinctive trajectory characteristics of heavy alpha vs. light beta particles.",
      "Optimized thermal isolation with dual-pane acrylic chamber walls."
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
    title: "REWOUND MOT SPOT WELDER",
    subtitle: "1200A DUAL MICROWAVE TRANSFORMER BATTERY TAB WELDER",
    category: "HARDWARE & FABRICATION",
    tags: ["HIGH-CURRENT", "TRANSFORMER-REWINDING", "SOLID-STATE-RELAY", "18650-PACKS", "COPPER-BUS"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Custom heavy-duty battery spot welder engineered from two rewound microwave oven transformers with 35mm² copper secondary cable, delivering >1200A peak current with precision dual-pulse SCR timing.",
    detailedDescription: "Engineered a high-current battery tab spot welder for assembling 18650 and 21700 lithium-ion battery packs. Salvaged two identical microwave oven transformers (MOTs), removed the high-voltage secondary coils using a reciprocating saw and punch, and rewound them with 3 turns of heavy 35mm² (2 AWG) ultra-flexible copper welding cable. Connected the secondary windings in parallel to sum current while maintaining ~3.8V open-circuit voltage. Integrated a microcontroller-based dual-pulse timing circuit controlling a 100A SCR (silicon-controlled rectifier) firing a 15ms surface pre-heat pulse followed by a 45ms forge pulse, delivering flawless welds on 0.15mm-0.2mm pure nickel tabs without heating the battery cell.",
    technicalSpecs: [
      { label: "Core Architecture", value: "2x Salvaged 800W Microwave Transformers (Dual Core)" },
      { label: "Secondary Winding", value: "35 mm² (2 AWG) Ultra-Flexible Oxygen-Free Copper" },
      { label: "Peak Current", value: "> 1200 Amperes (impulse)" },
      { label: "Secondary Voltage", value: "3.8 V AC (open circuit)" },
      { label: "Pulse Control", value: "Digital Dual-Pulse Controller + 100A High-Power SCR" },
      { label: "Weld Capacity", value: "0.15mm - 0.20mm Pure Nickel Strip to 18650 Steel Casing" },
      { label: "Electrodes", value: "Solid Copper-Chromium-Zirconium (CuCrZr) Tapered Tips" }
    ],
    highlights: [
      "Machined transformer laminations and rewound heavy gauge multi-strand copper cable.",
      "Dual-pulse timing eliminates electrode sparks and prevents battery terminal burn-through.",
      "Foot-switch actuated pneumatically damped handheld welding pen.",
      "Fabricated dozens of custom high-capacity Li-ion power packs for drones and electric bikes."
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
    title: "TOPOLOGY-OPTIMIZED NEWTONIAN",
    subtitle: "FEA-DESIGNED 3D PRINTED REFLECTING TELESCOPE",
    category: "HARDWARE & FABRICATION",
    tags: ["SOLIDWORKS-FEA", "OPTICS", "3D-PRINTING", "ASTRONOMY", "CARBON-FIBER"],
    year: "2023",
    status: "PROTOTYPE_VERIFIED",
    shortDescription: "Custom 3D-printed Newtonian reflecting telescope with finite element analysis (FEA) topology optimization for maximum structural stiffness, curved secondary spider, and precision helical focuser.",
    detailedDescription: "Designed and fabricated a high-aperture Newtonian reflector telescope utilizing generative design and FEA structural optimization in SolidWorks. Evaluated deflection gradients along the optical tube assembly (OTA) under varying elevation angles to minimize primary-to-secondary collimation drift. Features a 3D-printed 9-point flotation primary mirror cell, a 3-vane curved spider mount to eliminate classical 4-point diffraction spikes on stars, carbon fiber truss rods, and a zero-backlash printed helical focuser with standard M42 threads for DSLR astrophotography.",
    technicalSpecs: [
      { label: "Optical Layout", value: "Newtonian Reflector (Parabolic Primary + Diagonal Secondary)" },
      { label: "Primary Mount", value: "3D-Printed 9-Point Flotation Cell with Collimation Springs" },
      { label: "Spider Structure", value: "Curved 3-Vane Anti-Diffraction Spider" },
      { label: "Tube Frame", value: "Carbon Fiber Truss Rods + FEA-Optimized Joint Brackets" },
      { label: "Focuser", value: "Zero-Backlash 1.25\" Helical Focuser with M42 Camera Adapter" },
      { label: "Optimization", value: "SolidWorks FEA static displacement simulation (38% mass reduction)" }
    ],
    highlights: [
      "FEA topology optimization ensured collimation accuracy within 0.1mm across 0-90° tilt.",
      "Curved spider eliminated stellar diffraction spikes for clean astrophotography.",
      "Modular breakdown fits into a standard backpack for field observations.",
      "Documented open-source CAD repository on GitHub."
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
    tags: ["SDR", "HACKRF-ONE", "GNU-RADIO", "SATELLITE-APT", "REPLAY-ATTACKS", "QFH-ANTENNA"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Software Defined Radio platform spanning 1MHz to 6GHz. Conducted Sub-GHz rolling code replay research on automotive keyfobs and constructed a tuned QFH antenna to decode NOAA-15/18/19 weather satellites.",
    detailedDescription: "Configured a HackRF One transceiver for RF security research and satellite communications. Built a dedicated Quadrifilar Helix (QFH) antenna using copper tubing, tuned to 137.5MHz to capture right-hand circular polarized (RHCP) signals from NOAA polar-orbiting satellites during overhead passes. Decoded raw Automatic Picture Transmission (APT) audio using SDR# and WXtoImg to extract live high-resolution cloud cover and sea temperature imagery. On the security front, used Universal Radio Hacker (URH) to capture, inspect, and analyze fixed and rolling code transmissions from sub-GHz ISM band keyfobs (315MHz/433MHz), documenting replay and rolljam vulnerabilities.",
    technicalSpecs: [
      { label: "Transceiver Hardware", value: "HackRF One (1MHz - 6GHz, 20MSPS 8-bit quadrature)" },
      { label: "Antenna Subsystem", value: "Custom Hand-Built 137.5MHz Quadrifilar Helix (QFH)" },
      { label: "Satellite Target", value: "NOAA-15, NOAA-18, NOAA-19 (137MHz APT Analog FM)" },
      { label: "DSP Software", value: "GNU Radio, SDR#, Universal Radio Hacker (URH), WXtoImg" },
      { label: "Sub-GHz Analysis", value: "315MHz / 433.92MHz ASK/OOK/FSK Demodulation & Replay" },
      { label: "LNA / Filter", value: "Low-Noise Amplifier (SPF5189Z) + 137MHz SAW Bandpass Filter" }
    ],
    highlights: [
      "Engineered hand-calculated resonant QFH antenna receiving clean orbital APT downlink.",
      "Decoded real-time multispectral satellite weather imagery directly from space.",
      "Audited automotive RF keyfob transmissions, reverse-engineering preamble and sync frames.",
      "Demonstrated signal retransmission and timing attacks within controlled Faraday enclosure."
    ],
    schematicType: "hackrf-sdr",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_08",
    title: "1150°C ELECTRIC FOUNDRY",
    subtitle: "RESISTANCE FURNACE FOR ALUMINUM & COPPER CASTING",
    category: "HARDWARE & FABRICATION",
    tags: ["KANTHAL-A1", "PID-CONTROLLER", "REFRACTORY-CERAMIC", "FOUNDRY", "SOLID-STATE-RELAY"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Custom electric resistance foundry reaching 1150°C with Kanthal A1 coils, ceramic fiber insulation, and PID temperature control for melting aluminum, copper, and bronze into casting ingots.",
    detailedDescription: "Constructed an electric foundry capable of reaching 1150°C for casting non-ferrous metals. Built inside a reinforced steel drum lined with 50mm high-density 1400°C ceramic fiber blanket, rigidized with colloidal silica and coated with high-alumina refractory mortar. The heating element consists of hand-wound Kanthal A1 resistance wire embedded in internal ceramic grooved muffle walls, drawing 2.5kW at 230V AC. Temperature regulation is governed by an industrial REX-C100 PID controller with a high-temperature Type-K stainless thermocouple driving a 40A solid-state relay (SSR) with zero-cross switching.",
    technicalSpecs: [
      { label: "Maximum Operating Temp", value: "1150°C (2100°F)" },
      { label: "Heating Element", value: "Kanthal A1 Coiled Resistance Wire (2.5kW @ 230V)" },
      { label: "Thermal Insulation", value: "50mm High-Alumina Ceramic Fiber Blanket (1400°C rated)" },
      { label: "Crucible Capacity", value: "#3 Clay-Graphite Crucible (approx. 4kg Brass / 1.5kg Aluminum)" },
      { label: "Control System", value: "Digital PID Controller + 40A SSR + Type-K Thermocouple" },
      { label: "Melt Targets", value: "Aluminum (660°C), Brass (900°C), Bronze (950°C), Copper (1085°C)" }
    ],
    highlights: [
      "Achieved stable 1100°C melts without gas cylinders, burner tuning, or noise.",
      "Custom coiled Kanthal element with calculated surface watt density for long coil life.",
      "Cast precision aluminum machine brackets, lathe blanks, and custom artistic bronzes.",
      "Implemented secondary thermal cutoff fuse and ground fault protection."
    ],
    schematicType: "furnace",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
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
    subtitle: "2.2KV DIELECTRIC BREAKDOWN FRACTAL DISCHARGE",
    category: "HARDWARE & FABRICATION",
    tags: ["HIGH-VOLTAGE", "MICROWAVE-TRANSFORMER", "FRACTAL-BURNING", "DIELECTRIC-BREAKDOWN"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "High-voltage fractal wood-burning apparatus powered by a 2.2kV microwave oven transformer, creating self-similar dendritic Lichtenberg figures along electrolyte-soaked wood grain.",
    detailedDescription: "Engineered an experimental high-voltage discharge apparatus to explore electrical breakdown mechanics and Lichtenberg figure formation in solid dielectrics. Driven by a 2.2kV / 500mA microwave oven transformer (MOT) feeding stainless steel probe electrodes. Wood specimens are prepared with a saturated sodium bicarbonate (baking soda) electrolytic solution. When voltage is applied, current follows paths of least electrical resistance, boiling the moisture, pyrolyzing the cellulose into conductive carbon channels, and propagating branching fractal patterns that mimic lightning strikes and river deltas.",
    technicalSpecs: [
      { label: "Operating Voltage", value: "2,200 V AC RMS" },
      { label: "Short-Circuit Current", value: "~500 mA (inductive ballast limited)" },
      { label: "Transformer Core", value: "Modified 900W Microwave Oven Transformer" },
      { label: "Electrolyte Solution", value: "Saturated Sodium Bicarbonate (NaHCO3) in H2O" },
      { label: "Substrate", value: "Kiln-Dried Pine, Birch Plywood, and Hardwood Oak" },
      { label: "Safety Controls", value: "Dead-Man Foot Switch, Dual Bleeder Resistors, 3m Standoff" }
    ],
    highlights: [
      "Investigated dielectric breakdown dynamics across varying electrolytic salinities.",
      "Created intricate fractal dendrites preserved with tinted epoxy resin infill.",
      "Engineered redundant safety interlocking to eliminate accidental contact hazard.",
      "Documented arc stabilization using high-power inductive ballasting."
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
    title: "CUSTOM 3D PRINTERS",
    subtitle: "SCRATCH-BUILT ADDITIVE FABRICATION PLATFORMS",
    category: "HARDWARE & FABRICATION",
    tags: ["FDM", "SCRATCH-BUILT", "CUSTOM-FRAME", "PROTOTYPING", "HEATED-BED"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Scratch-built 3D printers designed and assembled from raw parts and off-the-shelf components, tuned for reliable printing of prototype and engineering parts.",
    detailedDescription: "Designed and built custom 3D printers from the ground up - frames, motion systems, extruders, electronics, and heated beds sourced, assembled, and tuned by hand rather than from kits. Iterated through several builds, each one improving rigidity, print quality, and reliability. These printers serve as the rapid manufacturing engine behind the robotics, drone, and RC projects across this site.",
    technicalSpecs: [
      { label: "Architecture", value: "Scratch-Built Cartesian Gantry Frames" },
      { label: "Motion", value: "Leadscrew Z + Belted X/Y" },
      { label: "Extrusion", value: "Custom Extruder + Heated Bed" },
      { label: "Role", value: "Rapid Prototyping for Robotics & Drone Parts" }
    ],
    highlights: [
      "Built custom printers from the frame up with zero pre-packaged kits.",
      "Iterated across multiple builds, improving rigidity, print quality, and reliability each time.",
      "Serves as the rapid manufacturing engine for all physical robotics and drone prototypes."
    ],
    schematicType: "3d-printer",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_10/img66.jpg", caption: "SCRATCH-BUILT PRINTER - GANTRY & HEATED BED" },
      { src: "/assets/projects/sys_10/img84.jpg", caption: "SCRATCH-BUILT PRINTER - FULL FRAME, MID-PRINT" },
      { src: "/assets/projects/sys_10/img83.jpg", caption: "PRINT IN PROGRESS - GEAR SET ON THE BED" },
      { src: "/assets/projects/sys_10/img67.jpg", caption: "SCRATCH-BUILT PRINTER - FRAME & ELECTRONICS ASSEMBLY" },
      { src: "/assets/projects/sys_10/orig-278.jpg", caption: "3D PRINTER - 01" },
      { src: "/assets/projects/sys_10/orig-291.jpg", caption: "3D PRINTER - 02" },
      { src: "/assets/projects/sys_10/orig-321.jpg", caption: "3D PRINTER - 03" },
      { src: "/assets/projects/sys_10/orig-334.jpg", caption: "3D PRINTER - 04" },
      { src: "/assets/projects/sys_10/video-310.jpg", video: "/assets/projects/sys_10/video-310.mp4", caption: "VIDEO - 3D PRINTER RUNNING" },
      { src: "/assets/projects/sys_10/orig-280.jpg", caption: "FIRST PRINTER BUILD - ANET A8, THE HOUSE BURNER" }
    ]
  },
  {
    id: "SYS_11",
    title: "REINFORCED 3018 CNC LASER & PLOTTER",
    subtitle: "GRBL-DRIVEN SUB-MILLIMETER ENGRAVER & 3-AXIS PLOTTER",
    category: "HARDWARE & FABRICATION",
    tags: ["CNC-3018", "GRBL", "DIODE-LASER", "STEPPER-DRIVER", "G-CODE"],
    year: "2022",
    status: "OPERATIONAL",
    shortDescription: "Customized 3018 CNC platform upgraded with a 5.5W optical laser module, structural aluminum gussets, anti-backlash leadscrews, and patched GRBL firmware supporting unipolar stepper plotters.",
    detailedDescription: "Transformed an entry-level 3018 CNC router into a precision laser engraver and plotting machine. Replaced flexible plastic structural joints with CNC-milled aluminum plates and added brass anti-backlash spring nuts on all leadscrews to eliminate backlash. Installed a 5.5W 450nm compressed-spot diode laser module with dynamic PWM laser power modulation in GRBL. Furthermore, patched and customized the GRBL 1.1f firmware on GitHub to support 28BYJ-48 unipolar stepper motors on secondary plotting axes, allowing 3-axis continuous pen plotting and vector engraving.",
    technicalSpecs: [
      { label: "Base Frame", value: "Reinforced 3018 Aluminum Profile + Cast Corner Gussets" },
      { label: "Laser Subsystem", value: "5.5W 450nm Compressed Facula Diode Laser Module" },
      { label: "Motion Control", value: "Leadshine A4988 Steppers + T8 Lead Screws (Anti-Backlash)" },
      { label: "Firmware Mod", value: "GRBL 1.1f with XYZ Unipolar Stepper Support (28BYJ-48)" },
      { label: "Work Area", value: "300 x 180 x 45 mm" },
      { label: "Precision", value: "±0.05 mm repeatability" }
    ],
    highlights: [
      "Patched open-source GRBL firmware to drive low-cost unipolar stepper motors.",
      "Reinforced frame reduced torsional flex by over 60% during high-speed raster engraving.",
      "Integrated laser safety enclosure with exhaust air filtration and interlock.",
      "Used for etching custom prototype PCBs, stencils, and instrument panels."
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
    title: "ESP32 RC FLIGHT CONTROLLER",
    subtitle: "WEB-BASED FLY-BY-WIRE TELEMETRY & CONTROL SYSTEM",
    category: "ROBOTICS & AEROSPACE",
    tags: ["ESP32", "C++", "WEBSOCKETS", "IMU-MPU6050", "FLY-BY-WIRE", "TELEMETRY"],
    year: "2024",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Avionics flight controller built on ESP32 running an asynchronous WebSocket server for real-time smartphone browser joystick control, MPU6050 6-axis attitude horizon display, and dual ESC steering.",
    detailedDescription: "Designed an open-source flight control system (`RCPlaneESP23`) for lightweight RC aircraft, eliminating traditional radio transmitters in favor of direct high-speed Wi-Fi telemetry. The ESP32 acts as an autonomous Access Point running an asynchronous HTTP/WebSocket server that serves an interactive dual-axis virtual joystick web interface. Streams live 6-axis IMU attitude telemetry (MPU6050 accelerometer and gyroscope) displaying a real-time artificial horizon, Wi-Fi RSSI signal strength, and battery voltage. Computes differential thrust mixer algorithms to drive dual brushless ESCs and servo control surfaces with sub-20ms latency.",
    technicalSpecs: [
      { label: "Core Microcontroller", value: "ESP32 Dual-Core Xtensa LX6 @ 240MHz" },
      { label: "Communication", value: "WebSocket Server over 802.11 b/g/n Wi-Fi AP" },
      { label: "Sensors", value: "MPU6050 6-DOF IMU (I2C 400kHz DMP filter)" },
      { label: "Actuator Outputs", value: "Dual PWM ESC Thrusters + Servo PWM Channels" },
      { label: "User Interface", value: "HTML5/JavaScript Virtual Joystick with Artificial Horizon" },
      { label: "Latency", value: "< 20ms round-trip control latency" }
    ],
    highlights: [
      "Zero transmitter required: fly aircraft directly from any smartphone or tablet browser.",
      "Real-time sensor telemetry streaming (pitch, roll, yaw, battery voltage, RSSI).",
      "Differential motor thrust mixer for high-agility rudder-less steering.",
      "Fail-safe auto-throttle cut upon packet timeout or Wi-Fi disconnection."
    ],
    schematicType: "rc-esp32",
    links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/RCPlaneESP23", type: "github" }
    ]
  },
  {
    id: "SYS_13",
    title: "3D-PRINTED AERODYNAMIC RC PLANE",
    subtitle: "LIGHTWEIGHT LW-PLA AIRFRAME WITH GYROID INTERNAL LATTICE",
    category: "ROBOTICS & AEROSPACE",
    tags: ["3D-PRINTING", "LW-PLA", "AERODYNAMICS", "BRUSHLESS-MOTOR", "CAD"],
    year: "2023",
    status: "FLIGHT_TESTED",
    shortDescription: "Fully 3D-printed radio-controlled aircraft featuring active foaming LW-PLA thin-wall construction, internal gyroid spars, interlocking bayonet joints, and high-speed parkjet aerodynamics.",
    detailedDescription: "Engineered and flight-tested a high-performance fixed-wing aircraft constructed entirely from 3D-printed lightweight PLA (LW-PLA). Sliced with single-perimeter 0.4mm continuous extrusion with foaming temperature tuned to 235°C, reducing material density by 45% compared to standard PLA. Designed internal gyroid and geodesic structural spars directly into CAD to resist high-G aerodynamic bending and torsional flutter. Features interlocking fuselage bayonets reinforced with carbon fiber pultruded rods, integrated micro-servo bays for elevons, and an aerodynamic pusher motor nacelle.",
    technicalSpecs: [
      { label: "Wingspan", value: "850 mm" },
      { label: "Flying Weight", value: "480 g (AUW with 3S 1300mAh LiPo)" },
      { label: "Material", value: "Active Foaming LW-PLA (0.55 g/cm³ density)" },
      { label: "Internal Structure", value: "CAD-Integrated Gyroid Ribs + Carbon Spar Tube" },
      { label: "Propulsion", value: "2205 2300KV Brushless Motor + 5045 Propeller" },
      { label: "Flight Speed", value: "30 - 110 km/h" }
    ],
    highlights: [
      "Optimized thin-wall single-perimeter slicing for exceptional rigidity-to-weight ratio.",
      "Carbon fiber spar integration prevents wing fold during high-speed pull-outs.",
      "Modular interlocking sections allow rapid field replacement of damaged nose or wing tips.",
      "Extensive flight testing verified stall speed and roll rate stability."
    ],
    schematicType: "rc-3dprint",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_13/img95.jpg", caption: "LW-PLA 3D-PRINTED AIRFRAME COMPONENTS, PRE-ASSEMBLY" },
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
    tags: ["KERAS", "DCGAN", "TENSORFLOW", "OPENCV", "HAAR-CASCADES", "LATENT-SPACE"],
    year: "2021",
    status: "COMPLETED",
    shortDescription: "Deep learning generative modeling system in Keras/TensorFlow using Deep Convolutional GAN (DCGAN) and Conditional GAN architectures to synthesize realistic human faces and morph facial attributes.",
    detailedDescription: "Developed an end-to-end computer vision generative system in Python using Keras and TensorFlow (`Face-DCGAN---Keras`). Built a deep convolutional generative adversarial network (DCGAN) with transposed convolutions, LeakyReLU activations, and batch normalization in the generator, pitted against a discriminator network with strided convolutions. Integrated OpenCV Haar Cascade classifiers to automatically detect, align, and crop facial datasets to uniform dimensions. Implemented latent space vector arithmetic, enabling smooth interpolation between synthetic identities and vector addition/subtraction to morph attributes (e.g. smiling, sunglasses, age).",
    technicalSpecs: [
      { label: "Framework", value: "Keras, TensorFlow, Python" },
      { label: "Model Architectures", value: "DCGAN (Deep Convolutional GAN) & CGAN (Conditional GAN)" },
      { label: "Preprocessing", value: "OpenCV Haar Cascades automated face detection and normalization" },
      { label: "Latent Dimension", value: "100-dimensional continuous normal vector space z" },
      { label: "Optimization", value: "Adam Optimizer with tuned beta1=0.5 and learning rate scheduling" },
      { label: "Capabilities", value: "Facial synthesis, latent space interpolation, attribute arithmetic" }
    ],
    highlights: [
      "Engineered stable DCGAN training loop preventing mode collapse without gradient penalties.",
      "Automated facial extraction pipeline using OpenCV Haar Cascades.",
      "Demonstrated latent vector math: smiling vector + neutral face = synthesized smiling face.",
      "Published complete open-source codebase on GitHub."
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
    subtitle: "HIGH-THRUST 5-INCH BETAFLIGHT FREESTYLE & RACING PLATFORMS",
    category: "ROBOTICS & AEROSPACE",
    tags: ["BETAFLIGHT", "FPV", "6S-LIPO", "BRUSHLESS-MOTORS", "DSHOT600", "CARBON-FIBER"],
    year: "2023",
    status: "FLIGHT_VERIFIED",
    shortDescription: "Custom 5-inch FPV racing quadcopters featuring carbon fiber X-frames, 6S power architecture, 2207 brushless motors, Betaflight 8kHz PID loops, and low-latency 5.8GHz video transmission.",
    detailedDescription: "Designed and built high-performance 5-inch FPV racing and acrobatic quadcopters. Assembled on 5mm 3K carbon fiber unibody frames with CNC aluminum camera cages. Outfitted with high-power 2207 1950KV brushless motors, 4-in-1 45A ESCs running BLHeli_32 and DShot600 protocol with bidirectional DShot RPM filtering. Powered by an STM32F7 flight controller running Betaflight with an 8kHz/8kHz gyro PID loop, delivering razor-sharp acro authority. Video subsystem features a 1200TVL low-latency camera paired with an adjustable 800mW 5.8GHz VTX and circularly polarized cloverleaf antennas.",
    technicalSpecs: [
      { label: "Frame Architecture", value: "5-inch True-X 3K Carbon Fiber (5mm chamfered arms)" },
      { label: "Power Train", value: "2207 1950KV Brushless Motors on 6S 1300mAh 120C LiPo" },
      { label: "Thrust-to-Weight", value: "> 12:1 power-to-weight ratio (top speed 140+ km/h)" },
      { label: "Flight Controller", value: "STM32F722 + MPU6000 running Betaflight 4.4" },
      { label: "ESC & Protocol", value: "45A 4-in-1 BLHeli_32 with Bi-directional DShot600 RPM Filtering" },
      { label: "Video Subsystem", value: "1200TVL Micro FPV Cam + 5.8GHz 800mW VTX + Pagoda Antenna" }
    ],
    highlights: [
      "Custom PID tuning and dynamic notch filtering for locked-in, propwash-free flight.",
      "12:1 thrust-to-weight ratio enables instantaneous vertical punchouts and acrobatic maneuvers.",
      "Soldered custom wiring harnesses with low-ESR capacitors to suppress inductive voltage spikes.",
      "Extensive acrobatic and race-track flight experience."
    ],
    schematicType: "fpv",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ],
    images: [
      { src: "/assets/projects/sys_17/img6.jpg", caption: "CUSTOM 5-INCH FPV FREESTYLE QUAD - CARBON FRAME" },
      { src: "/assets/projects/sys_17/img31.jpg", caption: "CINEWHOOP - DUCTED 3-INCH FPV, TOP VIEW" },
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
      { src: "/assets/projects/sys_17/orig-346.jpg", caption: "WIRES PREPARED FOR THE BUILD" }
    ]
  },
  {
    id: "SYS_18",
    title: "ARDUCOPTER GPS DRONE",
    subtitle: "AUTONOMOUS WAYPOINT MISSION MULTIROTOR & TELEMETRY",
    category: "ROBOTICS & AEROSPACE",
    tags: ["ARDUCOPTER", "PIXHAWK", "GPS-NAVIGATION", "MAVLINK", "MISSION-PLANNER"],
    year: "2023",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Autonomous multirotor drone built on a 32-bit Pixhawk flight controller running ArduCopter firmware, equipped with GPS/compass mast, MAVLink telemetry radio, and autonomous mission planning.",
    detailedDescription: "Engineered an autonomous aerial robotics platform for waypoint navigation and aerial surveying. Centered around a Pixhawk 32-bit autopilot running ArduCopter firmware. Employs a U-blox M8N GPS receiver with an integrated digital compass elevated on a carbon fiber mast to isolate it from motor electromagnetic interference. Configured a 433MHz 500mW MAVLink telemetry radio transceiver linking the drone to a ground control station running QGroundControl and Mission Planner, executing fully automated takeoff, multi-point coordinate waypoint routes, geofenced boundaries, and failsafe Return-To-Launch (RTL).",
    technicalSpecs: [
      { label: "Autopilot", value: "Pixhawk 2.4.8 (STM32F427 32-bit ARM Cortex-M4)" },
      { label: "Firmware", value: "ArduCopter V4.x with EKF3 state estimation" },
      { label: "Navigation Subsystem", value: "U-blox NEO-M8N GNSS + QMC5883L Triple-Axis Magnetometer" },
      { label: "Telemetry Link", value: "433MHz 500mW 3DR Radio (MAVLink protocol, 2km range)" },
      { label: "Autonomous Modes", value: "Auto-Waypoint, Guided, Loiter, RTL, Position Hold, Circle" },
      { label: "Power Subsystem", value: "4S 5000mAh LiPo + High-Precision Hall-Effect Current Sensor" }
    ],
    highlights: [
      "Configured EKF3 sensor fusion integrating accelerometer, gyro, barometer, and GPS data.",
      "Executed autonomous GPS waypoint survey grids with sub-meter position hold accuracy.",
      "Programmed automated battery voltage and RSSI fail-safes with return-to-launch procedures.",
      "Live ground station HUD displaying airspeed, heading, altitude, and artificial horizon."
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
    tags: ["FLYSKY", "SWD-FLASHING", "ST-LINK", "OPEN-SOURCE", "TELEMETRY", "AFHDS-2A"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Hardware reverse engineering and SWD firmware upgrade of the FlySky FS-i6 radio transmitter, unlocking 10 full proportional channels, flight timers, and iBus/sBus telemetry streams.",
    detailedDescription: "Upgraded the capabilities of the budget FlySky FS-i6 2.4GHz AFHDS 2A transmitter through embedded firmware modding. Connected an ST-Link V2 programmer directly to the transmitter mainboard SWD (Serial Wire Debug) header to flash an open-source patched firmware. Expanded the stock 6-channel limitation to 10 fully proportional channels mapped to auxiliary switches and potentiometers. Enabled digital RSSI error rate reporting on the primary LCD, multi-stage flight timer alarms, and configured FS-iA6B/iA10B receivers to stream single-wire digital iBus telemetry directly into flight controller UART ports.",
    technicalSpecs: [
      { label: "Transmitter Hardware", value: "FlySky FS-i6 (STM32 / ARM Cortex-M architecture)" },
      { label: "Flashing Tool", value: "ST-Link V2 Programmer via SWD (SWDIO / SWCLK / GND)" },
      { label: "Firmware Mod", value: "Open-source FS-i6 10-channel Modded Firmware" },
      { label: "Channel Count", value: "Expanded from 6 to 10 Proportional Channels" },
      { label: "Telemetry Protocol", value: "AFHDS 2A with digital iBus and sBus output" },
      { label: "Display Features", value: "Custom LCD screens: RSSI, SNR, pack voltage, dual flight timers" }
    ],
    highlights: [
      "Overrode factory manufacturer channel restrictions without buying expensive transmitters.",
      "Enabled single-wire serial iBus protocol to eliminate cable clutter to drone flight controllers.",
      "Configured audio alarms for real-time radio link quality degradation.",
      "Fully documented wiring pinouts and flashing steps for the maker community."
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
    tags: ["RPI-ZERO-W", "A2C-RL", "E-PAPER", "BETTERCAP", "WPA-HANDSHAKES", "PMKID"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Autonomous cybernetic Wi-Fi auditing companion built on Raspberry Pi Zero W and a Waveshare e-paper display, powered by deep reinforcement learning (A2C) to harvest WPA/WPA2 handshakes.",
    detailedDescription: "Constructed and deployed a dedicated Pwnagotchi wireless security appliance. Built on a Raspberry Pi Zero W paired with a Waveshare 2.13-inch tri-color E-Paper display and a PiSugar LiPo battery management unit. Operates Bettercap in monitor mode while running an Advantage Actor-Critic (A2C) neural network algorithm that explores Wi-Fi channels, learns environmental channel occupancy, and selectively injects deauthentication association frames. Captures full WPA/WPA2 4-way handshakes and client-less PMKID frames into PCAP logs for offline Hashcat dictionary audits, while rendering emotive facial expressions based on internal neural reward states.",
    technicalSpecs: [
      { label: "Host Hardware", value: "Raspberry Pi Zero W (Broadcom BCM2835 @ 1GHz, 512MB RAM)" },
      { label: "Display Subsystem", value: "Waveshare 2.13\" V2 Tri-Color E-Paper Display (SPI interface)" },
      { label: "Power Subsystem", value: "PiSugar 1200mAh LiPo UPS with I2C battery telemetry" },
      { label: "AI Engine", value: "A2C (Advantage Actor-Critic) Reinforcement Learning" },
      { label: "Wireless Stack", value: "Nexmon firmware patch enabling monitor mode & frame injection" },
      { label: "Capture Output", value: "PCAP handshake packets with 22000 Hashcat PMKID format" }
    ],
    highlights: [
      "Trained reinforcement learning agent in real-world RF environments to maximize handshake yield.",
      "Implemented Nexmon low-level driver patch for 802.11 monitor mode on Broadcom silicon.",
      "Designed custom 3D-printed snap-fit protective enclosure with battery power pass-through.",
      "Automated automated conversion of captured PCAP files for GPU Hashcat cluster cracking."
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
    tags: ["ESP8266", "ESP32", "802.11", "PACKET-INJECTION", "PENETRATION-TESTING"],
    year: "2022",
    status: "OPERATIONAL",
    shortDescription: "Embedded wireless penetration testing hardware leveraging raw 802.11 frame injection on Espressif microcontrollers to conduct deauthentication attacks, beacon spamming, and rogue AP detection.",
    detailedDescription: "Programmed and deployed dedicated 802.11 wireless penetration testing devices on ESP8266 and ESP32 silicon. Exploited the low-level SDK capability to craft and broadcast raw 802.11 management frames (subtype 0x000C Deauthentication). Configured automated security audit routines including targeted client-AP deauth testing (evaluating 802.11w Protected Management Frame adoption), beacon frame flood testing to benchmark smartphone Wi-Fi scanning performance, and probe request logging to monitor client MAC randomization behaviors in public spaces.",
    technicalSpecs: [
      { label: "Target Microcontroller", value: "Espressif ESP8266 / ESP32 with custom antenna mod" },
      { label: "RF Band", value: "2.4GHz ISM Band (Channels 1 - 14)" },
      { label: "Frame Capabilities", value: "Raw 802.11 Management Frame Transmission (Deauth, Disassoc, Beacon)" },
      { label: "Interface", value: "Captive Portal Web UI + 0.96\" I2C OLED Display + Rotary Encoder" },
      { label: "Packet Rate", value: "Up to 1000 injected frames per second" },
      { label: "Power Draw", value: "80mA idle / 170mA transmitting (portable LiPo powered)" }
    ],
    highlights: [
      "Demonstrated the vulnerability of legacy 802.11b/g/n networks lacking 802.11w PMF protection.",
      "Engineered portable pocket form-factor with integrated OLED screen and LiPo battery.",
      "Performed controlled wireless resilience testing for local network infrastructures.",
      "Analyzed MAC address tracking and probed SSIDs emitted by modern smartphones."
    ],
    schematicType: "deauther",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_22",
    title: "LOCAL HOME ASSISTANT HUB",
    subtitle: "AIR-GAPPED SMART HOME AUTOMATION & TELEMETRY HUB",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["HOME-ASSISTANT", "ZIGBEE2MQTT", "RPI4", "ESPHOME", "LOCAL-FIRST", "PRIVACY"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Air-gapped, privacy-focused home automation server on Raspberry Pi 4 with a CC2652P Zigbee 3.0 coordinator, Zigbee2MQTT, local MQTT message bus, and ESPHome custom sensor nodes.",
    detailedDescription: "Architected a local-first, zero-cloud home automation and environmental telemetry infrastructure running Home Assistant OS on a dedicated Raspberry Pi 4. Integrated an external Texas Instruments CC2652P Zigbee 3.0 USB coordinator with high-gain dipole antenna, running Zigbee2MQTT to orchestrate over 40 wireless sensors (temperature, humidity, millimeter-wave human presence, door contacts, and power meters). Deployed custom ESP32/ESP8266 microcontrollers running ESPHome over an isolated IoT VLAN communicating via an encrypted local MQTT broker, logging all environmental telemetry into InfluxDB and Grafana with zero external cloud dependencies.",
    technicalSpecs: [
      { label: "Host Hardware", value: "Raspberry Pi 4 Model B (4GB RAM) + Kingston SSD Boot" },
      { label: "Coordinator Hardware", value: "TI CC2652P Zigbee 3.0 USB Dongle (+20dBm amplifier)" },
      { label: "Protocol Stack", value: "Zigbee2MQTT, Mosquitto MQTT Broker, ESPHome, Z-Wave JS" },
      { label: "Custom Nodes", value: "ESP32 mmWave Radar (LD2410) + BME280 Environmental Sensors" },
      { label: "Network Topology", value: "Isolated IoT VLAN with blocked WAN egress, local DNS" },
      { label: "Automation Engine", value: "Native Home Assistant Automations + Node-RED Flows" }
    ],
    highlights: [
      "100% offline functionality: all lights, climate control, and security run locally.",
      "Sub-meter millimeter-wave radar human presence detection eliminating PIR timeouts.",
      "Real-time power monitoring across appliances with automated peak-tariff shifting.",
      "Long-term telemetry logging with InfluxDB and custom Grafana dashboards."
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
    tags: ["OCTOPRINT", "RASPBERRY-PI", "PRINT-FARM", "WEBCAM-STREAMING", "SERIAL-CDC"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Headless Raspberry Pi print server network providing remote G-code telemetry, 1080p camera inspection, bed mesh visualization, and automated thermal runaway cutoff for 3D printers.",
    detailedDescription: "Deployed a distributed print management network utilizing headless Raspberry Pi servers running OctoPrint to control multiple 3D printers. Connected to printer mainboards via high-speed USB CDC serial at 250,000 baud. Integrated wide-angle 1080p USB camera streams for real-time visual inspection, spaghetti-detection computer vision plugins, bed leveling visualizer meshes derived from inductive/BLTouch probes, and remote smart plug relays that automatically disconnect AC power if temperature deviations indicate a thermal runaway hazard.",
    technicalSpecs: [
      { label: "Server Platform", value: "Raspberry Pi 3B+ / Pi 4 running OctoPi Linux" },
      { label: "Printer Interface", value: "Direct USB Serial (CH340 / CP2102) @ 250,000 baud" },
      { label: "Camera Stream", value: "1080p 30fps MJPEG WebRTC low-latency stream" },
      { label: "Safety Features", value: "Smart Relay GPIO cut-off on thermal runaway alarm" },
      { label: "Analysis Tools", value: "Bed Level Visualizer, Print Time Genius, G-Code Viewer" },
      { label: "API Integration", value: "REST API & WebSockets for multi-printer dashboard monitoring" }
    ],
    highlights: [
      "Eliminated SD card swapping with direct network-sliced G-code uploading.",
      "Engineered automated thermal runaway emergency relay power cutoff.",
      "Streamed high-definition print progress and automated layer-lapse time-lapse generation.",
      "Centralized multi-printer operational status in a single unified dashboard."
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
    tags: ["TESLA-COIL", "HIGH-VOLTAGE", "RESONANCE", "SPARK-GAP", "CORONA-DISCHARGE"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Classic spark-gap resonant air-core Tesla coil featuring a flat spiral copper primary, high-voltage pulse capacitor tank, 1000-turn secondary, and toroidal top load producing 30cm+ corona discharges.",
    detailedDescription: "Engineered a classic Spark Gap Tesla Coil (SGTC) to study high-frequency resonant transformers. Powered by a high-voltage neon sign transformer (NST) charging a custom polypropylene plate pulse capacitor bank. The primary circuit features a flat pancake spiral wound from heavy 6mm copper tubing and an adjustable multi-segment quenched spark gap with forced fan cooling. The secondary resonant coil consists of over 1,000 turns of 32 AWG enameled copper wire wound around a 110mm PVC cylinder, terminated with a spun aluminum toroid capacitor. At resonance (~250kHz), the system generates brilliant 30cm+ electrical corona breakout arcs and wirelessly lights gas-discharge tubes.",
    technicalSpecs: [
      { label: "Resonant Frequency", value: "~250 kHz (calculated and tuned)" },
      { label: "Input Power Source", value: "High-Voltage Transformer (9kV @ 30mA)" },
      { label: "Primary Tank", value: "Heavy 6mm Copper Tubing Spiral + Multi-Mini-Cap (MMC) Tank" },
      { label: "Secondary Winding", value: "1,000 turns 32 AWG Enameled Copper Wire on 110mm PVC" },
      { label: "Top Load", value: "Spun Aluminum Toroid (high capacitance, breakout point)" },
      { label: "Spark Discharge", value: "> 30 cm (12+ inches) branching air discharges" }
    ],
    highlights: [
      "Precisely tuned primary and secondary LC tanks to exact quarter-wave resonance.",
      "Engineered quenched multi-gap spark array with forced air cooling to prevent arc latching.",
      "Demonstrated wireless electromagnetic energy transmission lighting fluorescent tubes 2m away.",
      "Constructed RF strike rail ground to protect primary components from flashovers."
    ],
    schematicType: "tesla-coil",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_25",
    title: "ELECTROLYSIS METAL PLATING",
    subtitle: "ELECTROCHEMICAL COPPER, NICKEL & ZINC SURFACE COATING",
    category: "HARDWARE & FABRICATION",
    tags: ["ELECTROPLATING", "CHEMISTRY", "CONDUCTIVE-GRAPHITE", "SURFACE-FINISHING"],
    year: "2023",
    status: "OPERATIONAL",
    shortDescription: "Electrochemical plating bath depositing uniform copper, nickel, and zinc metallic coatings onto metallic objects and 3D printed plastic parts pre-treated with conductive graphite spray.",
    detailedDescription: "Constructed an electrochemical plating setup for surface functionalization of metals and 3D prints. Formulated copper sulfate acid baths, Watts nickel electrolyte baths, and zinc solutions with organic brightening additives. To plate non-conductive plastic 3D prints (PLA/resin), developed a surface preparation technique using ultra-fine conductive colloidal graphite spray to establish electrical continuity. Implemented a temperature-controlled, magnetically stirred plating tank powered by a precision constant-current DC power supply to ensure uniform ion migration and dense, mirror-bright metallic coatings.",
    technicalSpecs: [
      { label: "Plating Chemistries", value: "Acid Copper (CuSO4 + H2SO4), Watts Nickel, Zinc Sulfate" },
      { label: "Substrates Plated", value: "Steel, Brass, Copper, and 3D Printed Plastics (PLA/Resin)" },
      { label: "Conductive Pre-Treatment", value: "Colloidal Graphite Aerosol Dispersion (<50 ohms/sq)" },
      { label: "Power Regulation", value: "Precision CC (Constant Current) DC Bench Supply (0.1 - 5A)" },
      { label: "Tank Environment", value: "Magnetic Impeller Stirrer + Constant 45°C Thermal Bath" },
      { label: "Coating Thickness", value: "15 - 50 microns (controllable via Faraday deposition time)" }
    ],
    highlights: [
      "Engineered reliable electroplating on 3D printed parts for metallic appearance and EMI shielding.",
      "Calibrated current density (mA/cm²) to eliminate dendritic nodules and burning.",
      "Achieved high-adhesion mirror-finish chrome-like nickel coatings on functional prototypes.",
      "Safely managed chemical neutralisation, wastewater filtering, and ventilation."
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
    tags: ["BENCHTOP-PSU", "CC-CV", "LINEAR-REGULATOR", "BUCK-BOOST", "LAB-INSTRUMENT"],
    year: "2022",
    status: "OPERATIONAL",
    shortDescription: "Custom multi-rail electronics bench power supply combining linear low-noise rails (3.3V, 5V, ±12V) with variable 0-30V / 0-10A CC/CV buck-boost regulation and digital metering.",
    detailedDescription: "Designed and fabricated a permanent laboratory bench power supply tailored for electronics prototyping. Integrated a heavy toroidal step-down transformer followed by low-noise linear regulators providing fixed reference rails (+3.3V, +5V, ±12V) with ultra-low ripple for sensitive analog and RF circuits. Added dual high-efficiency DC-DC buck-boost converters with ten-turn precision wirewound potentiometers delivering 0-30V continuously variable outputs with adjustable current limits (0-10A). Equipped with bright 4-digit LED volt/amp displays, short-circuit crowbar protection, and thermal fan speed controllers in a ventilated grounded steel chassis.",
    technicalSpecs: [
      { label: "Variable Output", value: "0 - 30.0 V DC, 0 - 10.0 A (Continuously Variable CC/CV)" },
      { label: "Fixed Reference Rails", value: "+3.3V (2A), +5.0V (3A), +12.0V (2A), -12.0V (1A Linear)" },
      { label: "Primary Transformer", value: "250VA Low-Flux Toroidal Isolation Transformer" },
      { label: "Ripple & Noise", value: "< 2mV RMS on linear rails, < 25mV on switching rails" },
      { label: "Protection", value: "Short-Circuit Crowbar, Thermal Cutoff, Reverse Polarity Diodes" },
      { label: "Metering", value: "Independent 4-digit dual LED readouts with 10mA resolution" }
    ],
    highlights: [
      "Combines ultra-low-noise linear rails for audio/RF with high-power switching outputs.",
      "Fine ten-turn potentiometers allow micro-volt precision voltage adjustments.",
      "Heavy-duty banana binding posts with chassis safety grounding.",
      "Reliable daily workhorse powering all embedded microcontrollers and motor tests."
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
    tags: ["CRT-TV", "HIGH-VOLTAGE", "VECTOR-GRAPHICS", "LISSAJOUS", "ANALOG-ELECTRONICS"],
    year: "2022",
    status: "SYSTEM_OPERATIONAL",
    shortDescription: "Repurposed vintage CRT television converted into an X-Y magnetic vector monitor, driven by dual high-power audio amplifiers to display real-time analog Lissajous curves and audio vector waveforms.",
    detailedDescription: "Converted a discarded cathode ray tube (CRT) color television into an analog X-Y vector oscilloscope. Safely discharged the 25kV anode button, disconnected the stock horizontal line-sweep flyback circuit, and separated the vertical and horizontal magnetic deflection yoke coils. Designed an impedance-matching interface feeding both yoke coils through dual Class-AB high-current audio power amplifiers. Feeding stereo audio signals or function generator outputs into the channels directly deflects the electron beam in two axes, painting brilliant green/white Lissajous figures, vector music synthesizers, and real-time audio waveforms directly onto the phosphor faceplate.",
    technicalSpecs: [
      { label: "Display Tube", value: "Salvaged Color/Monochrome Cathode Ray Tube (CRT)" },
      { label: "Acceleration Anode", value: "~20kV High Voltage Flyback (retained with safety limits)" },
      { label: "Deflection Method", value: "Magnetic Deflection Yoke Coils (Direct X-Y Audio Drive)" },
      { label: "Amplifier Drive", value: "Dual 50W TDA7297 / LM3886 Class-AB Audio Amplifiers" },
      { label: "Bandwidth", value: "DC to ~20 kHz (acoustic & ultrasonic vector range)" },
      { label: "Inputs", value: "Standard 3.5mm Stereo RCA / Dual BNC signal generators" }
    ],
    highlights: [
      "Safely modified high-voltage CRT chassis without triggering EHT shutdown circuits.",
      "Transformed standard television raster into smooth, continuous analog vector beam.",
      "Displayed mesmerizing Lissajous curves, music visualizations, and vector graphics.",
      "Installed safety bleeder circuits and isolated input transformer stages."
    ],
    schematicType: "crt-vector",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_28",
    title: "REAL-TIME HAZARD & FIRE DETECTION CNN",
    subtitle: "DEEP CONVOLUTIONAL COMPUTER VISION SAFETY PIPELINE",
    category: "SOFTWARE & SYSTEMS",
    tags: ["CNN", "TENSORFLOW", "OPENCV", "FIRE-DETECTION", "REAL-TIME", "VGG16"],
    year: "2021",
    status: "COMPLETED",
    shortDescription: "Real-time computer vision hazard detection system using deep convolutional neural networks (custom CNN / fine-tuned VGG16) in TensorFlow/OpenCV to detect flame and smoke in video feeds.",
    detailedDescription: "Engineered an autonomous real-time visual safety monitoring system (`Real-Time-Fire-Detection-CNN`) in Python with TensorFlow, Keras, and OpenCV. Curated and pre-processed a comprehensive image dataset containing diverse indoor and outdoor fire, smoke, and non-fire industrial scenes. Fine-tuned deep convolutional networks (including VGG16 backbones and lightweight CNNs) with spatial dropout and data augmentation. Implemented a real-time OpenCV video stream inference pipeline with dynamic bounding-box localization, confidence thresholding, and false-positive suppression against incandescent bulbs and sunsets for surveillance cameras and drone inspection.",
    technicalSpecs: [
      { label: "Deep Learning Stack", value: "Python, TensorFlow, Keras, OpenCV" },
      { label: "Model Backbones", value: "Custom CNN + Fine-Tuned VGG16 Transfer Learning" },
      { label: "Dataset", value: "Curated Fire & Smoke Multi-Class Dataset with Augmented Lighting" },
      { label: "Inference Latency", value: "< 25ms per frame on GPU / 40+ FPS on edge hardware" },
      { label: "Capabilities", value: "Real-time video classification, bounding-box localization, alarm triggers" },
      { label: "Evaluation", value: "> 94% validation accuracy with high recall on subtle smoke plumes" }
    ],
    highlights: [
      "Trained model to discern true flame flickering from deceptive bright light sources.",
      "Optimized model inference pipeline for high framerate processing on live camera streams.",
      "Engineered automated audio alarm and event-logging triggers upon hazard detection.",
      "Published complete open-source training and inference scripts on GitHub."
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
    tags: ["NEAT", "GENETIC-ALGORITHM", "PYGAME", "REINFORCEMENT-LEARNING", "GRAPHVIZ"],
    year: "2020",
    status: "COMPLETED",
    shortDescription: "Recreated the classic game Icy Tower in Python/PyGame and trained an autonomous neural agent using Neuroevolution of Augmenting Topologies (NEAT) to master platform climbing.",
    detailedDescription: "Engineered an artificial intelligence agent to master platform navigation without human hand-crafting (`Icy-Tower_NEAT_AI`). Rebuilt the mechanics of Icy Tower from scratch in Python using PyGame, including player momentum, gravity, dynamic camera scrolling, and procedural platform placement. Integrated the NEAT (Neuroevolution of Augmenting Topologies) genetic algorithm, exposing sensory inputs (relative platform distances, player velocities, screen bounds). Evaluated populations across hundreds of generations, allowing complex network topologies (nodes and recurrent connections) to evolve naturally while visualizing speciation and fitness progress via Graphviz.",
    technicalSpecs: [
      { label: "Game Engine", value: "Custom Python & PyGame implementation of Icy Tower" },
      { label: "AI Algorithm", value: "NEAT (Neuroevolution of Augmenting Topologies)" },
      { label: "Input Telemetry", value: "Player (X, Y, Vx, Vy), Nearest 4 Platform (X, Y, Width, Type)" },
      { label: "Outputs", value: "Action probabilities (Move Left, Move Right, Jump)" },
      { label: "Population Parameters", value: "100 genomes per generation, dynamic speciation threshold" },
      { label: "Visualization", value: "Graphviz SVG real-time network topology visualizer" }
    ],
    highlights: [
      "Rebuilt complete physics and collision system of the classic game in PyGame.",
      "NEAT agents discovered wall-bouncing and momentum combo jumps autonomously.",
      "Graphviz visualizers tracked the evolution of simple networks into complex brain topologies.",
      "Published complete open-source codebase on GitHub."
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
    title: "TORSO RADIOGRAPHY PULMONARY CLASSIFIER",
    subtitle: "DEEP LEARNING PNEUMONIA DETECTION FROM CHEST X-RAYS",
    category: "SOFTWARE & SYSTEMS",
    tags: ["DEEP-LEARNING", "PYTORCH", "KERAS", "MEDICAL-IMAGING", "TRANSFER-LEARNING"],
    year: "2021",
    status: "COMPLETED",
    shortDescription: "Biomedical computer vision diagnostic system using deep convolutional transfer learning in Keras/TensorFlow to detect bacterial and viral pneumonia in chest X-ray radiographs.",
    detailedDescription: "Developed an automated medical image diagnostic classifier (`Pneomonia-Detector`) to analyze chest radiography (anterior-posterior torso X-rays). Applied deep convolutional neural networks with transfer learning architectures, utilizing pre-trained image backbones fine-tuned on clinical chest X-ray datasets. Designed custom data augmentation strategies (affine rotations, random zooms, horizontal flips) to handle medical dataset imbalances. Evaluated sensitivity and specificity curves (ROC-AUC) to ensure high clinical recall for early pneumonia identification.",
    technicalSpecs: [
      { label: "Framework", value: "Keras, TensorFlow, Python, Matplotlib, Scikit-learn" },
      { label: "Architecture", value: "Deep Convolutional Neural Network with Transfer Learning Backbones" },
      { label: "Dataset", value: "Curated Chest X-Ray Radiography Dataset (Normal vs. Pneumonia)" },
      { label: "Evaluation Metrics", value: "Confusion Matrix, Precision, Recall, F1-Score, ROC-AUC Curve" },
      { label: "Image Preprocessing", value: "Adaptive histogram equalization & multi-scale normalization" }
    ],
    highlights: [
      "Engineered automated preprocessing pipeline for DICOM/JPEG chest radiographs.",
      "Trained model with weighted loss functions to prioritize high recall and minimize false negatives.",
      "Achieved >92% test accuracy on held-out clinical validation sets.",
      "Published complete open-source training scripts on GitHub."
    ],
    schematicType: "pneumonia-xray",
    links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/Pneomonia-Detector", type: "github" }
    ]
  },
  {
    id: "SYS_31",
    title: "RING-0 KERNEL DRIVER & MEMORY EXPLOITATION",
    subtitle: "WINDOWS KMDF DRIVER, MEMORY HOOKING & HEAP EXPLOITATION",
    category: "RF, EMBEDDED & SECURITY",
    tags: ["KERNEL-MODE", "KMDF", "C++", "CR3-PAGING", "REVERSE-ENGINEERING", "HEAPLAB"],
    year: "2023",
    status: "VERIFIED",
    shortDescription: "Windows Kernel-Mode Driver (KMDF) operating at Ring 0 for virtual memory manipulation, CR3 control register translation, usermode API hook bypasses, and heap exploitation.",
    detailedDescription: "Conducted deep research into operating system internals, binary reverse engineering, and low-level memory exploitation. Developed custom Windows Kernel-Mode Drivers (KMDF) operating at Ring 0 (`KernelCheat`) that manipulate physical memory by directly translating page directories via the CR3 control register, reading and writing virtual memory without invoking usermode Win32 API hooks. Engineered dynamic DLL injectors, process memory monitors (`AC-hack`), and completed hands-on binary exploitation challenges in `HeapLab` spanning heap memory corruption, unsafe unlinking, and fastbin duplication.",
    technicalSpecs: [
      { label: "Driver Framework", value: "Windows Driver Kit (WDK) / KMDF in C and C++" },
      { label: "Privilege Level", value: "Ring 0 (Kernel Mode Execution)" },
      { label: "Memory Technique", value: "CR3 Page Table Directory Traversal & MmMapIoSpace mapping" },
      { label: "Bypass Capabilities", value: "Bypasses usermode API hooks and process handle restrictions" },
      { label: "Exploitation Research", value: "DLL injection, shellcode loaders, heap manipulation (HeapLab)" }
    ],
    highlights: [
      "Built custom Ring-0 kernel drivers communicating with usermode applications via IOCTL.",
      "Bypassed usermode memory protections via direct physical page mapping.",
      "Authored internal and external memory manipulation utilities for game engines.",
      "Published research code and CTF exploitation writeups on GitHub."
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
    subtitle: "SPECIALIZED REPAIR SHOP ENTERPRISE RESOURCE PLANNING",
    category: "SOFTWARE & SYSTEMS",
    tags: ["ERP", "FULL-STACK", "DATABASE-DESIGN", "AUTOMOTIVE", "INVENTORY"],
    year: "2021",
    status: "COMPLETED",
    shortDescription: "Full-stack Enterprise Resource Planning (ERP) platform (`tirERP`) engineered for automotive tire and repair shops, managing inventory tracking, repair work orders, and billing.",
    detailedDescription: "Architected and built a specialized full-stack Enterprise Resource Planning (ERP) software system (`tirERP`) designed specifically for automotive tire replacement centers and repair garages. Implemented a relational database schema supporting complex vehicle VIN lookups, tire specification cataloging (width, aspect ratio, diameter, load index), real-time warehouse inventory synchronization across multi-brand stock, repair work order creation, technician bay scheduling, and automated invoice calculation.",
    technicalSpecs: [
      { label: "System Type", value: "Enterprise Resource Planning (ERP) Application" },
      { label: "Domain", value: "Automotive Tire Centers, Alignment & Repair Garages" },
      { label: "Core Modules", value: "Inventory Management, VIN Lookup, Work Orders, Invoicing" },
      { label: "Data Architecture", value: "Relational schema with normalized tire dimensions & parts catalogs" },
      { label: "Business Workflows", value: "Point-of-Sale (POS), multi-bay scheduling, automated ledger" }
    ],
    highlights: [
      "Built tailored enterprise software addressing specific logistical bottlenecks in tire repair.",
      "Designed database schema supporting parameterized searches across tire size combinations.",
      "Integrated end-to-end customer workflow from vehicle check-in to automated invoicing.",
      "Published open-source repository on GitHub."
    ],
    schematicType: "tir-erp",
    links: [
      { label: "GITHUB_REPO", url: "https://github.com/lidorshimoni/tirERP", type: "github" }
    ]
  },
  {
    id: "SYS_33",
    title: "ENTERPRISE AI ADOPTION",
    subtitle: "ORGANIZATION-WIDE AGENTIC SYSTEMS & SECURE RAG PIPELINES",
    category: "SOFTWARE & SYSTEMS",
    tags: ["AGENTIC-SYSTEMS", "RAG", "LLM-ORCHESTRATION", "AIR-GAPPED", "DEVEX"],
    year: "2024",
    status: "IN_PRODUCTION",
    shortDescription: "Leading the architectural design and deployment of generative AI and autonomous agentic coding systems across large engineering teams, scaling automated code review and RAG systems.",
    detailedDescription: "Leading organizational AI transformation and adoption across a large, security-focused engineering organization. Architected secure, air-gapped agentic infrastructure that powers automated multi-repository code reviews, contextual semantic codebase search via vector embeddings, and autonomous coding assistants. Established evaluation benchmarks, automated test generation agents, and privacy-preserving inference pipelines that boosted developer delivery velocity across diverse technical teams.",
    technicalSpecs: [
      { label: "Domain", value: "Enterprise AI Engineering & Developer Productivity" },
      { label: "Architecture", value: "Air-Gapped Multi-Agent Orchestration & Vector Semantic RAG" },
      { label: "Tooling", value: "Automated Code Review Agents, Test Synthesizers, Context Indexers" },
      { label: "Compliance", value: "Zero external egress, air-gapped inference clusters" },
      { label: "Impact", value: "Scaled developer adoption and velocity across multi-disciplinary teams" }
    ],
    highlights: [
      "Directed organization-wide rollout of coding agent workflows and semantic documentation RAG.",
      "Established strict benchmarking and security validation for on-premise model deployment.",
      "Built automated code review systems accelerating PR reviews and vulnerability scans.",
      "Bridged cutting-edge LLM agent research with mission-critical operational standards."
    ],
    schematicType: "ai-enterprise",
    links: [
      { label: "GITHUB_PROFILE", url: "https://github.com/lidorshimoni", type: "github" }
    ]
  },
  {
    id: "SYS_34",
    title: "MICROARM-35",
    subtitle: "GUINNESS WORLD RECORD APPLICATION - 35MM ROBOT ARM (2026)",
    category: "ROBOTICS & AEROSPACE",
    tags: ["MICRO-SERVOS", "3D-PRINTING", "ESP32", "PARAMETRIC-CAD", "MINIATURIZATION"],
    year: "2026",
    status: "APPLICATION_FILED",
    featured: true,
    shortDescription: "A 35mm robot arm designed to challenge the Guinness World Record for the world's smallest robot arm (current record: 39.25mm, as of October 2026). Application filed October 2026; build and verification in progress.",
    detailedDescription: "MicroArm-35 is an active Guinness World Record attempt for the smallest robot arm. The parametric CAD design targets a 35mm maximum dimension - measured on the arm itself, independently of its controller and base - using 2g sub-micro servos carried over from the Tiny Titan build and resin 3D printing for sub-millimeter assembly tolerances. The Guinness application was filed in October 2026. This is an attempt in progress: no record is held or claimed.",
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
    title: "HDD DATA RECOVERY & PCB TRANSPLANT",
    subtitle: "WD 2TB CONTROLLER BOARD SWAP WITH FLASH ROM TRANSFER",
    category: "HARDWARE & FABRICATION",
    tags: ["DATA-RECOVERY", "PCB-SWAP", "FIRMWARE-TRANSFER", "SOLDERING"],
    year: "2025",
    status: "DATA_RECOVERED",
    shortDescription: "Recovered data from a failed WD 2TB portable HDD by swapping the controller PCB and transferring the original flash ROM chip so the donor board kept the drive's unique adaptive parameters.",
    detailedDescription: "A WD 2TB portable drive with a soldered USB interface (no native SATA) stopped enumerating. Diagnosed a failed controller PCB, sourced a matching donor board, and transferred the original flash ROM chip - which stores drive-unique adaptive data - onto the donor PCB before imaging the volume. The teardown covered head-stack and platter inspection, corrosion found under the EMI shield, and the ROM transplant itself.",
    technicalSpecs: [
      { label: "Drive", value: "WD 2TB 2.5\" USB Portable (WD20SMZW family)" },
      { label: "Fault", value: "Dead controller PCB" },
      { label: "Method", value: "Donor PCB swap + original flash ROM transfer" },
      { label: "Interface", value: "Soldered USB 3.0 Micro-B (no native SATA)" }
    ],
    highlights: [
      "Flash ROM transfer preserved drive-unique adaptive data across the board swap.",
      "Worked around the soldered USB-only interface with no native SATA fallback.",
      "Full teardown documented: head stack, platters, corrosion site, ROM transplant."
    ],
    schematicType: "hdd",
    links: [],
    images: [
      { src: "/assets/projects/sys_36/img5.jpg", caption: "OPENED HDD - HEAD STACK & PLATTER INSPECTION" },
      { src: "/assets/projects/sys_36/img62.jpg", caption: "WD 2TB USB DRIVE - DONOR PCB FIT CHECK" },
      { src: "/assets/projects/sys_36/img63.jpg", caption: "PCB CORROSION UNDER EMI SHIELD - FAULT SITE" },
      { src: "/assets/projects/sys_36/img64.jpg", caption: "SOLDERED USB MICRO-B INTERFACE ON CONTROLLER PCB" },
      { src: "/assets/projects/sys_36/img65.jpg", caption: "CONTROLLER PCB - FLASH ROM TRANSFER" },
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
    tags: ["MECHANISM", "3D-PRINTING", "COSTUME", "LINKAGE"],
    year: "2015",
    status: "COMPLETE",
    shortDescription: "Wearable articulating costume wings built for Purim - mechanical wing sets in feather and bat styles mounted on a backpack harness.",
    detailedDescription: "Built for a Purim costume: two mechanical wing sets - white feather wings and black bat wings - carried on a backpack-style harness. The frames combine 3D-printed structure with layered feather and membrane surfaces, sized to spread and fold with the wearer.",
    technicalSpecs: [
      { label: "Occasion", value: "Purim costume" },
      { label: "Structure", value: "3D-printed wing frames" },
      { label: "Surfaces", value: "Feather + bat membrane styles" },
      { label: "Mount", value: "Backpack harness" }
    ],
    highlights: [
      "Two interchangeable wing styles on one wearable harness platform.",
      "3D-printed frame structure with layered cosmetic surfaces."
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
    title: "ARDUINO SLAM ROBOT CAR",
    subtitle: "AUTONOMOUS NAVIGATION & MAPPING MOBILE ROBOT",
    category: "ROBOTICS & AEROSPACE",
    tags: ["ARDUINO", "SLAM", "EMBEDDED", "MOTOR-CONTROL", "SENSORS"],
    year: "2019",
    status: "PROTOTYPE",
    shortDescription: "Arduino-based robot car built for autonomous navigation and SLAM experiments - a 4WD chassis with motor driver and distance sensing.",
    detailedDescription: "A mobile robot platform built around an Arduino: four-motor chassis with a driver board and sensor suite for autonomous navigation and SLAM mapping experiments. It served as a hands-on testbed for localization, obstacle avoidance and mapping logic on constrained embedded hardware.",
    technicalSpecs: [
      { label: "Controller", value: "Arduino" },
      { label: "Chassis", value: "4WD robot car platform" },
      { label: "Focus", value: "Navigation + SLAM" },
      { label: "Sensors", value: "Distance sensing array" }
    ],
    highlights: [
      "Embedded SLAM and obstacle-avoidance experiments on an Arduino-class controller.",
      "Self-contained 4WD platform with motor driver and sensing suite."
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
    category: "HARDWARE & FABRICATION",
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
    title: "10$ RC PLANE",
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
];








"use client";
import React from "react";
import { SchematicType } from "../data/projects";

interface Props {
  type: SchematicType;
  className?: string;
  interactive?: boolean;
}

export function SchematicGraphic({ type, className = "" }: Props) {
  return (
    <div className={`w-full h-full relative overflow-hidden flex items-center justify-center font-mono ${className}`}>
      {/* Background Subtle Coordinate Grid */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none technical-grid"></div>

      {/* Render Domain-Specific Vector Blueprint */}
      {renderBlueprint(type)}

      {/* Corner Technical Registration Marks */}
      <div className="absolute top-2 left-2 text-[7px] text-white/30 tracking-widest uppercase">
        SYS_DIAG::{type.replace(/-/g, "_").toUpperCase()}
      </div>
      <div className="absolute top-2 right-2 text-[7px] text-white/30 tracking-widest">
        SCALE: 1.0_VEC
      </div>
      <div className="absolute bottom-2 left-2 text-[7px] text-white/20 tracking-wider">
        + [REF_DATUM_0,0]
      </div>
      <div className="absolute bottom-2 right-2 text-[7px] text-white/30 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 border border-white/40 rotate-45 inline-block"></span>
        <span>AUTH_SPEC</span>
      </div>
    </div>
  );
}

function renderBlueprint(type: SchematicType) {
  switch (type) {
    case "generic":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          <rect x="120" y="70" width="160" height="100" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.6" />
          <text x="200" y="125" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.7">PHOTO ARCHIVE</text>
        </svg>
      );
    case "robot-titan":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          <circle cx="200" cy="45" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
          <text x="200" y="49" textAnchor="middle" fontSize="7" fill="currentColor" opacity="0.6">HEAD_CAM</text>
          {/* Torso & Controller */}
          <rect x="180" y="66" width="40" height="50" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="85" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">WITMOTION</text>
          <text x="200" y="96" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.5">16CH_BLE</text>
          <text x="200" y="106" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.5">2x LiPo 5V</text>
          {/* Shoulders & Arms */}
          <line x1="180" y1="72" x2="148" y2="72" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="148" cy="72" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="148" y1="76" x2="140" y2="105" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="140" cy="105" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="140" y1="108.5" x2="135" y2="135" stroke="currentColor" strokeWidth="1.2" />

          <line x1="220" y1="72" x2="252" y2="72" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="252" cy="72" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="252" y1="76" x2="260" y2="105" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="260" cy="105" r="3.5" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="260" y1="108.5" x2="265" y2="135" stroke="currentColor" strokeWidth="1.2" />
          {/* Pelvis & Legs */}
          <line x1="185" y1="116" x2="175" y2="130" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="175" cy="130" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="175" y1="134" x2="172" y2="172" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="172" cy="172" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="172" y1="176" x2="170" y2="210" stroke="currentColor" strokeWidth="1.2" />
          {/* Flat balance foot */}
          <rect x="150" y="210" width="35" height="6" fill="none" stroke="currentColor" strokeWidth="1.2" />

          <line x1="215" y1="116" x2="225" y2="130" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="225" cy="130" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="225" y1="134" x2="228" y2="172" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="228" cy="172" r="4" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="228" y1="176" x2="230" y2="210" stroke="currentColor" strokeWidth="1.2" />
          {/* Flat balance foot */}
          <rect x="215" y="210" width="35" height="6" fill="none" stroke="currentColor" strokeWidth="1.2" />

          {/* Dimension indicator 95mm */}
          <line x1="290" y1="30" x2="290" y2="216" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
          <line x1="285" y1="30" x2="295" y2="30" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <line x1="285" y1="216" x2="295" y2="216" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <text x="302" y="125" fontSize="8" fill="currentColor" opacity="0.8" letterSpacing="0.1em">H = 95mm</text>
          <text x="302" y="138" fontSize="6.5" fill="currentColor" opacity="0.4">6x 2.0g SERVOS</text>
        </svg>
      );

    case "so101-arm":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Spec legend */}
          <text x="36" y="44" fontSize="6" fill="currentColor" opacity="0.75">S1-S5: STS3215 BUS SERVOS X6</text>
          <text x="36" y="54" fontSize="6" fill="currentColor" opacity="0.5">5 DOF + PARALLEL GRIPPER</text>
          <text x="36" y="64" fontSize="6" fill="currentColor" opacity="0.5">3D PRINTED // ACT POLICY</text>

          {/* Base plate + S1 shoulder_pan */}
          <rect x="150" y="198" width="120" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="210" cy="186" r="13" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="210" y="189" textAnchor="middle" fontSize="6" fill="currentColor">S1</text>

          {/* Base link to S2 shoulder_lift */}
          <line x1="205" y1="174" x2="205" y2="149" stroke="currentColor" strokeWidth="1.6" />
          <line x1="215" y1="174" x2="215" y2="149" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <circle cx="210" cy="138" r="11" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="210" y="141" textAnchor="middle" fontSize="6" fill="currentColor">S2</text>

          {/* Upper arm link */}
          <line x1="217" y1="130" x2="263" y2="84" stroke="currentColor" strokeWidth="1.6" />
          <line x1="211" y1="125" x2="257" y2="79" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          {/* S3 elbow_flex */}
          <circle cx="268" cy="80" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="268" y="83" textAnchor="middle" fontSize="5.5" fill="currentColor">S3</text>

          {/* Forearm link */}
          <line x1="276" y1="74" x2="314" y2="52" stroke="currentColor" strokeWidth="1.6" />
          <line x1="279" y1="80" x2="317" y2="58" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          {/* S4 wrist_flex */}
          <circle cx="320" cy="49" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="320" y="52" textAnchor="middle" fontSize="5" fill="currentColor">S4</text>
          {/* S5 wrist_roll */}
          <circle cx="331" cy="43" r="4" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <text x="331" y="45" textAnchor="middle" fontSize="4" fill="currentColor">S5</text>

          {/* Parallel gripper */}
          <line x1="335" y1="41" x2="356" y2="31" stroke="currentColor" strokeWidth="1.6" />
          <line x1="335" y1="47" x2="354" y2="42" stroke="currentColor" strokeWidth="1.6" />
          <text x="360" y="28" fontSize="5.5" fill="currentColor" opacity="0.7">GRIPPER</text>

          {/* Wrist camera */}
          <rect x="284" y="22" width="18" height="11" rx="1" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.8" />
          <text x="293" y="30" textAnchor="middle" fontSize="4.5" fill="currentColor" opacity="0.8">CAM</text>

          {/* Leader arm ghost inset */}
          <rect x="36" y="140" width="86" height="58" rx="3" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.7" />
          <text x="79" y="150" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">LEADER_ARM</text>
          <text x="79" y="158" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">TELEOP DEMOS X52</text>
          <line x1="52" y1="192" x2="74" y2="192" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          <circle cx="63" cy="186" r="4" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <line x1="63" y1="182" x2="78" y2="172" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <circle cx="80" cy="170" r="3.5" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <line x1="83" y1="168" x2="95" y2="162" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <line x1="97" y1="160" x2="106" y2="155" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <line x1="97" y1="163" x2="105" y2="160" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />

          {/* Footer annotation */}
          <text x="200" y="224" textAnchor="middle" fontSize="6.5" fill="currentColor">SO-101 FOLLOWER ARM // SCHEMATIC, NOT DIMENSIONED</text>
          <text x="200" y="235" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">TELEOP -&gt; TRAINED POLICY -&gt; AUTONOMOUS ROLLOUT</text>
        </svg>
      );

    case "ct-scanner":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Bremsstrahlung X-Ray Tube source */}
          <rect x="30" y="90" width="55" height="60" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="57" y="115" textAnchor="middle" fontSize="6.5" fill="currentColor">CRT_TUBE</text>
          <text x="57" y="126" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.6">&gt;35kV_ANODE</text>
          {/* Conical X-Ray Beam */}
          <polygon points="85,120 290,55 290,185" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 4" opacity="0.35" />
          <line x1="85" y1="120" x2="290" y2="120" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.4" />
          {/* Rotating Turntable Specimen */}
          <ellipse cx="180" cy="140" rx="30" ry="12" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <line x1="150" y1="110" x2="150" y2="140" stroke="currentColor" strokeWidth="1" />
          <line x1="210" y1="110" x2="210" y2="140" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="180" cy="110" rx="30" ry="12" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="180" y="128" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.9">SPECIMEN</text>
          <path d="M 165,155 A 20,8 0 0,0 195,155" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="180" y="172" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.6">NEMA17 θ=0..360°</text>
          {/* Dental Scintillation Screen */}
          <rect x="290" y="50" width="10" height="140" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="306" y="112" fontSize="6.5" fill="currentColor" opacity="0.9">SCINTILLATOR</text>
          <text x="306" y="123" fontSize="6" fill="currentColor" opacity="0.5">Gd₂O₂S:Tb</text>
          <text x="306" y="134" fontSize="6" fill="currentColor" opacity="0.5">545nm PHOTONS</text>
          {/* DSLR Sensor Focus */}
          <polygon points="345,100 375,85 375,155 345,140" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="360" y="123" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.7">DSLR</text>
        </svg>
      );

    case "cloud-chamber":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Chamber Box */}
          <rect x="60" y="40" width="280" height="150" fill="none" stroke="currentColor" strokeWidth="1.4" />
          {/* Warm Alcohol Vapor Region */}
          <rect x="60" y="40" width="280" height="24" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
          <text x="200" y="55" textAnchor="middle" fontSize="7" fill="currentColor" opacity="0.7">IPA VAPOR RESERVOIR (WARM TOP)</text>
          {/* High Voltage Clearing Grid Wire */}
          <line x1="70" y1="78" x2="330" y2="78" stroke="currentColor" strokeWidth="0.8" strokeDasharray="5 3" opacity="0.5" />
          <text x="335" y="81" fontSize="6" fill="currentColor" opacity="0.6">+1.8kV HV GRID</text>
          {/* Supersaturated Layer */}
          <rect x="60" y="150" width="280" height="40" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
          <text x="80" y="165" fontSize="6.5" fill="currentColor" opacity="0.5">SUPERSATURATED ACTIVE ZONE</text>
          {/* Alpha Particle Track (Am-241): Dense, Straight */}
          <line x1="120" y1="175" x2="190" y2="165" stroke="currentColor" strokeWidth="3" />
          <circle cx="120" cy="175" r="2.5" fill="currentColor" />
          <text x="135" y="160" fontSize="6.5" fill="currentColor" opacity="0.9">α TRACK (Am-241)</text>
          {/* Beta Track (Th-232 / Uranium): Thin, Wiggly */}
          <path d="M 230,180 Q 245,170 255,175 T 275,160 T 295,168" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
          <text x="250" y="155" fontSize="6.5" fill="currentColor" opacity="0.8">β- ELECTRON</text>
          {/* Cascaded Peltier Cold Plate */}
          <rect x="60" y="190" width="280" height="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="201" textAnchor="middle" fontSize="7" fill="currentColor" opacity="0.9">PELTIER CASCADE BASE: -32°C (TEC-12715 / TEC-12706)</text>
          <text x="200" y="222" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.4">LIQUID CHILLED HEAT SINK LOOP</text>
        </svg>
      );

    case "spot-welder":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Dual MOT Transformers */}
          <rect x="50" y="55" width="85" height="90" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="92" y="85" textAnchor="middle" fontSize="7" fill="currentColor">MOT_CORE_01</text>
          <text x="92" y="98" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.6">230V PRIMARY</text>
          <text x="92" y="112" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.8">35mm² REWOUND</text>

          <rect x="160" y="55" width="85" height="90" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="202" y="85" textAnchor="middle" fontSize="7" fill="currentColor">MOT_CORE_02</text>
          <text x="202" y="98" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.6">PARALLEL / SER</text>
          <text x="202" y="112" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.8">&gt;1200A IMPULSE</text>

          {/* Heavy Gauge Copper Bus */}
          <path d="M 135,120 L 160,120 M 245,120 L 300,120 L 300,140" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="M 92,145 L 92,165 L 280,165 L 280,140" fill="none" stroke="currentColor" strokeWidth="2.5" />

          {/* Electrodes & 18650 Cell Interface */}
          <polygon points="278,140 282,140 280,152" fill="currentColor" />
          <polygon points="298,140 302,140 300,152" fill="currentColor" />

          <rect x="270" y="152" width="40" height="4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="320" y="156" fontSize="6" fill="currentColor" opacity="0.7">0.15mm NICKEL</text>

          <rect x="272" y="158" width="36" height="40" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="290" y="182" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.8">18650</text>

          {/* Pulse Timing Diagram */}
          <path d="M 50,205 L 80,205 L 80,185 L 95,185 L 95,205 L 115,205 L 115,175 L 150,175 L 150,205 L 220,205" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="87" y="180" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">P1: 15ms</text>
          <text x="132" y="170" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">P2: 40ms FUSION</text>
        </svg>
      );

    case "telescope":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Optical Axis */}
          <line x1="40" y1="120" x2="350" y2="120" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.3" />
          {/* Parabolic Primary Mirror Cell */}
          <path d="M 60,70 Q 50,120 60,170" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <rect x="35" y="65" width="18" height="110" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
          <text x="28" y="123" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.7" transform="rotate(-90 28 123)">TOPOLOGY CELL</text>
          {/* Light Rays Converging */}
          <line x1="330" y1="80" x2="60" y2="80" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
          <line x1="60" y1="80" x2="280" y2="120" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          <line x1="330" y1="160" x2="60" y2="160" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
          <line x1="60" y1="160" x2="280" y2="120" stroke="currentColor" strokeWidth="0.8" opacity="0.6" />
          {/* 45 Degree Secondary Diagonal Mirror */}
          <line x1="270" y1="110" x2="290" y2="130" stroke="currentColor" strokeWidth="2.2" />
          {/* Eyepiece Axis Deflection */}
          <line x1="280" y1="120" x2="280" y2="40" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <rect x="272" y="30" width="16" height="20" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="300" y="42" fontSize="6" fill="currentColor">HELICAL FOCUSER</text>
          {/* Truss Rod Lattice */}
          <line x1="60" y1="65" x2="280" y2="70" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" opacity="0.4" />
          <line x1="60" y1="175" x2="280" y2="170" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" opacity="0.4" />
          <line x1="60" y1="65" x2="280" y2="170" stroke="currentColor" strokeWidth="0.7" opacity="0.25" />
          <line x1="60" y1="175" x2="280" y2="70" stroke="currentColor" strokeWidth="0.7" opacity="0.25" />
          <text x="170" y="200" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.7">SOLIDWORKS FEA TOPOLOGY STUDY // 38% MASS REDUCTION</text>
        </svg>
      );

    case "hackrf-sdr":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Frequency Spectrum Waterfall */}
          <rect x="40" y="40" width="170" height="90" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M 45,115 L 85,115 L 95,65 L 105,115 L 135,115 L 140,90 L 145,115 L 205,115" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="95" y="58" textAnchor="middle" fontSize="6.5" fill="currentColor">433.92 MHz</text>
          <text x="95" y="126" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.5">REPLAY_ATTACK</text>
          {/* QFH Antenna Helix */}
          <circle cx="280" cy="85" r="35" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 2" opacity="0.4" />
          <path d="M 280,50 C 310,65 310,105 280,120 C 250,105 250,65 280,50" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <line x1="280" y1="35" x2="280" y2="135" stroke="currentColor" strokeWidth="1.2" />
          <text x="280" y="148" textAnchor="middle" fontSize="6.5" fill="currentColor">137.5MHz QFH ANTENNA</text>
          <text x="280" y="159" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">NOAA-15 / 18 / 19 APT SATELLITE</text>
          {/* Demodulation Flow */}
          <rect x="40" y="170" width="320" height="35" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
          <text x="200" y="191" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">RF IQ STREAM (20MSPS) → GNU RADIO / URH → FM DEMOD → WXTOIMG TELEMETRY</text>
        </svg>
      );

    case "shelfie":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* 3 Camera angles */}
          <circle cx="70" cy="70" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="70" y="73" textAnchor="middle" fontSize="6" fill="currentColor">0°</text>
          <circle cx="110" cy="50" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="110" y="53" textAnchor="middle" fontSize="6" fill="currentColor">45°</text>
          <circle cx="150" cy="70" r="15" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="150" y="73" textAnchor="middle" fontSize="6" fill="currentColor">90°</text>
          {/* Cloud Microservices */}
          <rect x="220" y="45" width="85" height="55" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="262" y="65" textAnchor="middle" fontSize="6.5" fill="currentColor">FASTAPI + DOCKER</text>
          <text x="262" y="76" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">REDIS / POSTGRES</text>
          <text x="262" y="87" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">ZBRUSH TOOLCHAIN</text>
          {/* Sliced 3D Figurine Stack */}
          <ellipse cx="345" cy="170" rx="22" ry="7" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="345" cy="155" rx="20" ry="6" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="345" cy="140" rx="18" ry="6" fill="none" stroke="currentColor" strokeWidth="1" />
          <ellipse cx="345" cy="125" rx="15" ry="5" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="345" y="190" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.8">DLP RESIN SLICE</text>
          {/* Bottom Pipeline Text */}
          <text x="200" y="215" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.7">MULTI-PHOTO → 3D POINT CLOUD → AUTO HOLLOWING → INDUSTRIAL 3D PRINT</text>
        </svg>
      );

    case "3d-printer":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Frame */}
          <rect x="70" y="45" width="260" height="140" fill="none" stroke="currentColor" strokeWidth="1.4" />
          {/* Z Leadscrews */}
          <line x1="100" y1="55" x2="100" y2="175" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          <line x1="300" y1="55" x2="300" y2="175" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          <text x="100" y="50" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.7">LEADSCREW_Z</text>
          <text x="300" y="50" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.7">LEADSCREW_Z</text>
          {/* X Gantry */}
          <line x1="92" y1="90" x2="308" y2="90" stroke="currentColor" strokeWidth="1.6" />
          {/* Toolhead */}
          <rect x="185" y="78" width="30" height="25" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <polygon points="195,103 205,103 200,111" fill="currentColor" />
          <text x="200" y="91" textAnchor="middle" fontSize="5" fill="currentColor">HOTEND</text>
          <text x="200" y="99" textAnchor="middle" fontSize="4.5" fill="currentColor" opacity="0.6">X BELT DRIVE</text>
          {/* Print on Bed */}
          <rect x="170" y="140" width="60" height="14" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.8" />
          {/* Bed */}
          <line x1="110" y1="160" x2="290" y2="160" stroke="currentColor" strokeWidth="2" />
          <text x="200" y="172" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.7">HEATED BED</text>
          <text x="200" y="212" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">SCRATCH-BUILT FDM PRINTER // X/Y GANTRY + LEADSCREW Z</text>
        </svg>
      );

    case "furnace":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Outer Shell & Ceramic Wool Insulation */}
          <rect x="110" y="40" width="180" height="145" rx="10" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <rect x="130" y="55" width="140" height="115" rx="5" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
          <text x="200" y="50" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.7">RIGIDIZED KAOWOOL (1260°C)</text>
          {/* Crucible */}
          <path d="M 175,80 L 225,80 L 218,145 L 182,145 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="200" y="115" textAnchor="middle" fontSize="6.5" fill="currentColor">#3 CRUCIBLE</text>
          <text x="200" y="126" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">AL / CU MELT</text>
          {/* Coiled Kanthal A1 Elements */}
          <path d="M 145,75 Q 140,85 145,95 Q 140,105 145,115 Q 140,125 145,135" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M 255,75 Q 260,85 255,95 Q 260,105 255,115 Q 260,125 255,135" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="75" y="105" fontSize="6" fill="currentColor" opacity="0.7">KANTHAL A1</text>
          <text x="200" y="210" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">1150°C ELECTRIC RESISTANCE FOUNDRY // PID + 40A SSR CONTROL</text>
        </svg>
      );

    case "lichtenberg":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* MOT Power Transformer */}
          <rect x="40" y="50" width="75" height="80" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="77" y="78" textAnchor="middle" fontSize="7" fill="currentColor">MOT 2.2kV</text>
          <text x="77" y="90" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">500mA SECONDARY</text>
          <text x="77" y="102" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">CURRENT LIMIT BALLAST</text>

          {/* Substrate Plank */}
          <rect x="150" y="60" width="210" height="110" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="255" y="80" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.6">WOOD SUBSTRATE + NaHCO₃ ELECTROLYTE</text>

          {/* Electrodes */}
          <line x1="115" y1="90" x2="170" y2="90" stroke="currentColor" strokeWidth="2" />
          <circle cx="170" cy="90" r="3.5" fill="currentColor" />
          <text x="170" y="82" textAnchor="middle" fontSize="6" fill="currentColor">HV+ (2.2kV)</text>

          <line x1="115" y1="140" x2="330" y2="140" stroke="currentColor" strokeWidth="2" />
          <circle cx="330" cy="140" r="3.5" fill="currentColor" />
          <text x="330" y="155" textAnchor="middle" fontSize="6" fill="currentColor">RETURN (GND)</text>

          {/* Fractal Lichtenberg Discharge Branches */}
          <path d="M 170,90 Q 200,92 215,100 T 240,95 T 265,110 T 290,120 T 330,140" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M 215,100 Q 225,115 240,122 T 260,135 T 295,138" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M 240,95 Q 255,85 270,88 T 290,98" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 1" />
          <path d="M 265,110 Q 280,105 300,112" fill="none" stroke="currentColor" strokeWidth="0.9" />
          <path d="M 190,91 Q 195,108 205,115" fill="none" stroke="currentColor" strokeWidth="0.8" />

          <text x="255" y="195" textAnchor="middle" fontSize="6.5" fill="currentColor">DIELECTRIC BREAKDOWN TREEING // FRACTAL CARBONIZATION</text>
          <text x="255" y="210" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">SAFETY DEAD-MAN FOOT PEDAL + OPTO-ISOLATED PRIMARY RELAY</text>
        </svg>
      );

    case "cnc-laser":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Frame Extrusions */}
          <rect x="50" y="40" width="300" height="140" fill="none" stroke="currentColor" strokeWidth="1.4" />
          {/* X-Gantry */}
          <line x1="50" y1="100" x2="350" y2="100" stroke="currentColor" strokeWidth="2" />
          <line x1="50" y1="110" x2="350" y2="110" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
          {/* Stepper Motors */}
          <rect x="35" y="90" width="15" height="25" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="25" y="105" fontSize="6" fill="currentColor" transform="rotate(-90 25 105)">NEMA17 X</text>
          <rect x="185" y="25" width="30" height="15" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="20" textAnchor="middle" fontSize="6" fill="currentColor">NEMA17 Y</text>
          {/* Laser Carriage */}
          <rect x="175" y="85" width="50" height="40" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="200" y="100" textAnchor="middle" fontSize="6" fill="currentColor">5.5W 450nm</text>
          <text x="200" y="110" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">TTL / PWM</text>
          {/* Laser Beam Focus Cone */}
          <polygon points="195,125 205,125 200,165" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="200" y1="165" x2="200" y2="175" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="200" cy="175" r="2" fill="currentColor" />
          <text x="200" y="185" textAnchor="middle" fontSize="5.5" fill="currentColor">FOCAL SPOT 0.08mm</text>
          {/* Workpiece */}
          <line x1="110" y1="175" x2="290" y2="175" stroke="currentColor" strokeWidth="2" />
          <text x="200" y="210" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">GRBL 1.1f 3-AXIS CNC // 0.05mm RESOLUTION T8 LEAD SCREW</text>
        </svg>
      );

    case "rc-esp32":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* ESP32 Module */}
          <rect x="140" y="45" width="120" height="90" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <rect x="170" y="48" width="60" height="25" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <text x="200" y="64" textAnchor="middle" fontSize="6.5" fill="currentColor">ESP-WROOM-32</text>
          <text x="200" y="84" textAnchor="middle" fontSize="7" fill="currentColor">WEBSOCKET SERVER</text>
          <text x="200" y="96" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">802.11b/g/n AP MODE</text>
          <text x="200" y="108" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">PORT 80 HTTP TELEMETRY</text>

          {/* Wi-Fi Radio Waves */}
          <path d="M 125,75 A 15,15 0 0,0 125,105" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M 115,65 A 30,30 0 0,0 115,115" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <text x="65" y="92" textAnchor="middle" fontSize="6" fill="currentColor">MOBILE UI</text>
          <text x="65" y="102" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">VIRTUAL JOYSTICK</text>

          {/* I2C IMU Gyro */}
          <rect x="290" y="45" width="70" height="35" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="325" y="62" textAnchor="middle" fontSize="6" fill="currentColor">ICM-20948</text>
          <text x="325" y="72" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">I2C 6-DOF FUSION</text>
          <line x1="260" y1="62" x2="290" y2="62" stroke="currentColor" strokeWidth="1" />

          {/* PWM Channels */}
          <line x1="200" y1="135" x2="200" y2="160" stroke="currentColor" strokeWidth="1" />
          <rect x="70" y="160" width="260" height="32" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="105" y="180" textAnchor="middle" fontSize="5.5" fill="currentColor">CH1: AILERON (GPIO13)</text>
          <text x="170" y="180" textAnchor="middle" fontSize="5.5" fill="currentColor">CH2: ELEVATOR (GPIO12)</text>
          <text x="235" y="180" textAnchor="middle" fontSize="5.5" fill="currentColor">CH3: ESC (GPIO14)</text>
          <text x="295" y="180" textAnchor="middle" fontSize="5.5" fill="currentColor">CH4: RUDDER</text>

          <text x="200" y="215" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">ESP32 FLY-BY-WIRE // WEBSOCKET TOUCH JOYSTICK LATENCY &lt; 20ms</text>
        </svg>
      );

    case "rc-3dprint":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Airfoil Cross-Section (Clark-Y) */}
          <path d="M 60,115 C 80,70 180,65 320,110 C 240,125 140,130 60,115 Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
          {/* Single-wall perimeter offset */}
          <path d="M 64,115 C 82,74 178,69 314,110 C 238,122 142,126 64,115 Z" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.5" />

          {/* Internal Gyroid Infill Spar Pattern */}
          <path d="M 120,85 Q 130,105 140,88 T 160,102 T 180,88 T 200,105" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <path d="M 130,120 Q 140,100 150,115 T 170,102 T 190,118 T 210,105" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.6" />

          {/* Carbon Fiber Spar Tube */}
          <circle cx="160" cy="100" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="160" cy="100" r="7" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <text x="160" y="80" textAnchor="middle" fontSize="6" fill="currentColor">4mm CF TUBE SPAR</text>

          {/* Active Foaming Callout */}
          <line x1="260" y1="95" x2="295" y2="60" stroke="currentColor" strokeWidth="0.8" />
          <text x="300" y="55" fontSize="6" fill="currentColor">ACTIVE FOAMING LW-PLA</text>
          <text x="300" y="66" fontSize="5" fill="currentColor" opacity="0.6">0.4mm THIN WALL (235°C)</text>
          <text x="300" y="76" fontSize="5" fill="currentColor" opacity="0.6">0.42 g/cm³ DENSITY</text>

          {/* Trailing edge control surface */}
          <line x1="290" y1="105" x2="290" y2="125" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <text x="325" y="135" fontSize="5.5" fill="currentColor" opacity="0.7">ELEVON HINGE</text>

          <text x="200" y="200" textAnchor="middle" fontSize="6.5" fill="currentColor">AERODYNAMIC 3D PRINTED WING // 320g ALL-UP WEIGHT</text>
          <text x="200" y="214" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">CURA SURFACE MODE // SINGLE-WALL VASCULAR STRUCTURE</text>
        </svg>
      );

    case "rc-hotwire":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Bow Frame */}
          <path d="M 60,60 L 60,170 L 340,170 L 340,60" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <text x="200" y="190" textAnchor="middle" fontSize="6.5" fill="currentColor">RIGID BOW FRAME TENSIONER</text>

          {/* Nichrome Hot Wire Under Tension */}
          <line x1="60" y1="70" x2="340" y2="70" stroke="currentColor" strokeWidth="1.6" />
          <text x="200" y="62" textAnchor="middle" fontSize="6" fill="currentColor">NICHROME 80 WIRE (28 AWG, 2.1 Ω/m)</text>

          {/* XPS Foam Billet */}
          <rect x="110" y="90" width="180" height="60" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
          <text x="200" y="125" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.5">EXTRUDED POLYSTYRENE (XPS)</text>

          {/* Airfoil Template Rib */}
          <path d="M 120,120 C 135,100 170,98 220,118 C 180,126 145,127 120,120 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="170" y="113" textAnchor="middle" fontSize="5.5" fill="currentColor">NACA 2412 PROFILE</text>

          {/* Power Supply Feed */}
          <line x1="60" y1="70" x2="35" y2="70" stroke="currentColor" strokeWidth="1.2" />
          <line x1="340" y1="70" x2="365" y2="70" stroke="currentColor" strokeWidth="1.2" />
          <rect x="15" y="60" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="25" y="73" textAnchor="middle" fontSize="5" fill="currentColor">12V</text>
          <rect x="365" y="60" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="375" y="73" textAnchor="middle" fontSize="5" fill="currentColor">3A</text>

          <text x="200" y="215" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">GRAVITY-ASSIST HOT-WIRE FOAM CUTTER // TAPERED WING SWEEP</text>
        </svg>
      );

    case "rc-wing":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Delta Wing Planform */}
          <polygon points="200,45 330,150 290,150 200,125 110,150 70,150" fill="none" stroke="currentColor" strokeWidth="1.6" />
          {/* Center Fuselage Crease */}
          <line x1="200" y1="45" x2="200" y2="125" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />

          {/* Elevon Control Surfaces */}
          <polygon points="70,150 110,150 100,165 60,165" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <polygon points="290,150 330,150 340,165 300,165" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="80" y="180" textAnchor="middle" fontSize="5" fill="currentColor">L_ELEVON</text>
          <text x="320" y="180" textAnchor="middle" fontSize="5" fill="currentColor">R_ELEVON</text>

          {/* Servos & Pushrods */}
          <rect x="135" y="120" width="14" height="18" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="142" y1="138" x2="95" y2="155" stroke="currentColor" strokeWidth="0.8" />
          <rect x="251" y="120" width="14" height="18" fill="none" stroke="currentColor" strokeWidth="1" />
          <line x1="258" y1="138" x2="305" y2="155" stroke="currentColor" strokeWidth="0.8" />
          <text x="200" y="140" textAnchor="middle" fontSize="5.5" fill="currentColor">2x 9g MICRO SERVOS</text>

          {/* Pusher Motor Mount */}
          <circle cx="200" cy="120" r="8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="185" y1="120" x2="215" y2="120" stroke="currentColor" strokeWidth="1.5" />
          <text x="200" y="105" textAnchor="middle" fontSize="5.5" fill="currentColor">2205 2300KV</text>

          {/* Wing Callouts */}
          <text x="200" y="202" textAnchor="middle" fontSize="6.5" fill="currentColor">SCRATCH-BUILT PUSHER DELTA WING // ELEVON CONTROL</text>
          <text x="200" y="215" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">2x 9g ELEVON SERVOS + BRUSHLESS PUSHER</text>
        </svg>
      );

    case "face-dcgan":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Latent Vector Z */}
          <rect x="30" y="80" width="25" height="80" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="42" y="123" textAnchor="middle" fontSize="6" fill="currentColor" transform="rotate(-90 42 123)">z ~ N(0, 1) [100]</text>

          {/* Arrow */}
          <line x1="55" y1="120" x2="80" y2="120" stroke="currentColor" strokeWidth="1" />

          {/* Generator Deconv Pyramid */}
          <polygon points="80,95 160,60 160,180 80,145" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="120" y="115" textAnchor="middle" fontSize="6.5" fill="currentColor">GENERATOR</text>
          <text x="120" y="128" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">CONV2D_TRANSPOSE</text>

          {/* Generated Image */}
          <rect x="175" y="85" width="50" height="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="200" cy="110" r="14" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="195" cy="107" r="2" fill="currentColor" />
          <circle cx="205" cy="107" r="2" fill="currentColor" />
          <path d="M 194,118 Q 200,123 206,118" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <text x="200" y="146" textAnchor="middle" fontSize="5" fill="currentColor">64x64 RGB</text>

          {/* Arrow */}
          <line x1="225" y1="120" x2="250" y2="120" stroke="currentColor" strokeWidth="1" />

          {/* Discriminator Conv Pyramid */}
          <polygon points="250,60 330,95 330,145 250,180" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="290" y="115" textAnchor="middle" fontSize="6.5" fill="currentColor">DISCRIMINATOR</text>
          <text x="290" y="128" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">CONV2D + LeakyReLU</text>

          {/* Scalar Output */}
          <line x1="330" y1="120" x2="355" y2="120" stroke="currentColor" strokeWidth="1" />
          <circle cx="365" cy="120" r="10" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="365" y="123" textAnchor="middle" fontSize="6" fill="currentColor">D(x)</text>

          <text x="200" y="202" textAnchor="middle" fontSize="6.5" fill="currentColor">DEEP CONVOLUTIONAL GAN (KERAS/TENSORFLOW) // CELEBA FACIAL SYNTHESIS</text>
          <text x="200" y="215" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">MINIMAX OBJECTIVE: min_G max_D E[log D(x)] + E[log(1 - D(G(z)))]</text>
        </svg>
      );

    case "fpv":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* True-X Carbon Fiber Arms */}
          <line x1="90" y1="50" x2="310" y2="170" stroke="currentColor" strokeWidth="3" opacity="0.4" />
          <line x1="90" y1="170" x2="310" y2="50" stroke="currentColor" strokeWidth="3" opacity="0.4" />

          {/* 4 Motors with Propeller Discs */}
          <circle cx="90" cy="50" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="90" cy="50" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="310" cy="50" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="310" cy="50" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="90" cy="170" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="90" cy="170" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="310" cy="170" r="18" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="310" cy="170" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="90" y="30" textAnchor="middle" fontSize="5" fill="currentColor">M4</text>
          <text x="310" y="30" textAnchor="middle" fontSize="5" fill="currentColor">M2</text>
          <text x="90" y="195" textAnchor="middle" fontSize="5" fill="currentColor">M3</text>
          <text x="310" y="195" textAnchor="middle" fontSize="5" fill="currentColor">M1</text>

          {/* Center 20x20 Stack */}
          <rect x="175" y="85" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="200" y="103" textAnchor="middle" fontSize="6.5" fill="currentColor">STM32F405</text>
          <text x="200" y="114" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">BETAFLIGHT</text>
          <text x="200" y="125" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">45A DSHOT600</text>

          {/* FPV Camera Nose */}
          <rect x="190" y="55" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="68" textAnchor="middle" fontSize="5" fill="currentColor">1200TVL</text>

          {/* VTX Antenna Tail */}
          <line x1="200" y1="135" x2="200" y2="165" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="200" cy="165" r="4" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="177" textAnchor="middle" fontSize="5" fill="currentColor">5.8GHz RHCP</text>

          <text x="200" y="215" textAnchor="middle" fontSize="6.5" fill="currentColor">5-INCH CARBON FIBER FREESTYLE QUAD // 2207 2450KV MOTORS // 4S 1500mAh</text>
        </svg>
      );

    case "drone":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Airframe Ring */}
          <circle cx="200" cy="110" r="70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" opacity="0.4" />
          {/* Diagonal Arms */}
          <line x1="150" y1="60" x2="250" y2="160" stroke="currentColor" strokeWidth="2.5" />
          <line x1="150" y1="160" x2="250" y2="60" stroke="currentColor" strokeWidth="2.5" />

          {/* Autopilot Center Unit */}
          <rect x="175" y="85" width="50" height="50" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="200" y="105" textAnchor="middle" fontSize="7" fill="currentColor">PIXHAWK</text>
          <text x="200" y="117" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">ARDUCOPTER</text>
          <text x="200" y="128" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">EKF3 NAV</text>

          {/* GPS Mast on Stand */}
          <line x1="200" y1="85" x2="200" y2="35" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
          <ellipse cx="200" cy="35" rx="15" ry="8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="38" textAnchor="middle" fontSize="5.5" fill="currentColor">M8N GPS</text>

          {/* Telemetry Radio */}
          <rect x="290" y="95" width="65" height="30" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="322" y="110" textAnchor="middle" fontSize="5.5" fill="currentColor">433MHz SiK</text>
          <text x="322" y="120" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">MAVLink 2.0</text>
          <line x1="225" y1="110" x2="290" y2="110" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

          <text x="200" y="200" textAnchor="middle" fontSize="6.5" fill="currentColor">AUTONOMOUS ARDUCOPTER PLATFORM // WAYPOINT MISSION FLIGHTS</text>
          <text x="200" y="214" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">GEO-FENCING, FAILSAFE AUTO-RTL &amp; REAL-TIME GROUND TELEMETRY</text>
        </svg>
      );

    case "flysky":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Transmitter Case Outline */}
          <path d="M 80,60 L 120,40 L 280,40 L 320,60 L 320,180 L 80,180 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />

          {/* Dual Gimbals */}
          <circle cx="135" cy="100" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="135" cy="100" r="5" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="135" y="132" textAnchor="middle" fontSize="5.5" fill="currentColor">THR / YAW</text>

          <circle cx="265" cy="100" r="22" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="265" cy="100" r="5" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="265" y="132" textAnchor="middle" fontSize="5.5" fill="currentColor">PITCH / ROLL</text>

          {/* LCD Screen with Open-Source Mod UI */}
          <rect x="165" y="60" width="70" height="50" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="75" textAnchor="middle" fontSize="6.5" fill="currentColor">FS-I6 MOD</text>
          <text x="200" y="87" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">10-CH ENABLED</text>
          <text x="200" y="99" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">IBUS TELEMETRY</text>

          {/* SWD Debug Port */}
          <rect x="175" y="145" width="50" height="20" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
          <text x="200" y="158" textAnchor="middle" fontSize="5" fill="currentColor">ST-LINK SWD</text>

          <text x="200" y="202" textAnchor="middle" fontSize="6.5" fill="currentColor">FLYSKY FS-I6 CUSTOM FIRMWARE FLASH // 6CH → 10CH MODIFICATION</text>
          <text x="200" y="215" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">STM32F072 MEMORY RE-FLASH // VOLTAGE TELEMETRY ALARM MOD</text>
        </svg>
      );

    case "pwnagotchi":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Device Outline */}
          <rect x="110" y="45" width="180" height="110" rx="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          {/* E-Paper Screen */}
          <rect x="125" y="58" width="150" height="65" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="140" y="78" fontSize="12" fill="currentColor">(◕‿‿◕)</text>
          <text x="205" y="75" fontSize="6.5" fill="currentColor">CH: 6 [2.4GHz]</text>
          <text x="205" y="86" fontSize="6" fill="currentColor" opacity="0.6">PWND: 42 APs</text>
          <text x="205" y="96" fontSize="6" fill="currentColor" opacity="0.6">A2C_RL: ACTIVE</text>
          <text x="135" y="112" fontSize="5.5" fill="currentColor" opacity="0.5">PMKID HARVESTING // PCAP EXPORT</text>
          {/* RPi Zero W / Nexmon Callout */}
          <text x="200" y="180" textAnchor="middle" fontSize="6.5" fill="currentColor">RPI ZERO W + WAVESHARE 2.13&quot; E-PAPER + PISUGAR LIPO</text>
          <text x="200" y="195" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.7">DEEP REINFORCEMENT LEARNING FOR OPTIMAL HANDSHAKE SNIFFING</text>
        </svg>
      );

    case "deauther":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* ESP8266/ESP32 Board */}
          <rect x="60" y="50" width="130" height="110" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <rect x="75" y="60" width="40" height="35" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <text x="95" y="80" textAnchor="middle" fontSize="6" fill="currentColor">ESP8266</text>
          <text x="125" y="120" textAnchor="middle" fontSize="6.5" fill="currentColor">PROMISCUOUS RX/TX</text>
          <text x="125" y="132" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">RAW FRAME INJECTION</text>
          <text x="125" y="144" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">CH 1-14 HOPPING</text>

          {/* OLED Screen 128x64 */}
          <rect x="220" y="50" width="120" height="70" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="230" y="70" fontSize="6" fill="currentColor">TARGET: [BSSID_SCAN]</text>
          <text x="230" y="82" fontSize="5.5" fill="currentColor" opacity="0.7">PKTS: 1,420/s</text>
          <text x="230" y="94" fontSize="5.5" fill="currentColor" opacity="0.7">TYPE: 0x00C0 DEAUTH</text>
          <text x="230" y="106" fontSize="5" fill="currentColor" opacity="0.5">REASON: 4 (INACTIVITY)</text>

          {/* 802.11 Frame Burst */}
          <path d="M 190,100 L 220,100" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M 280,120 L 280,160" stroke="currentColor" strokeWidth="1" />
          <rect x="220" y="160" width="120" height="24" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <text x="280" y="175" textAnchor="middle" fontSize="5.5" fill="currentColor">3-WAY NAV SWITCH CONTROL</text>

          <text x="200" y="210" textAnchor="middle" fontSize="6.5" fill="currentColor">802.11 DEAUTHENTICATION ATTACK AUDITOR // PROMISCUOUS PACKET INJECTION</text>
        </svg>
      );

    case "homeassistant":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Central HA Hub Node */}
          <rect x="150" y="70" width="100" height="60" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="200" y="95" textAnchor="middle" fontSize="7" fill="currentColor">HOME ASSISTANT</text>
          <text x="200" y="107" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">CORE OS (RPI4)</text>
          <text x="200" y="118" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">AIR-GAPPED LAN</text>

          {/* Zigbee Mesh Coordinator */}
          <line x1="150" y1="100" x2="80" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="80" cy="60" r="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="80" y="62" textAnchor="middle" fontSize="5.5" fill="currentColor">ZIGBEE 3.0</text>
          <text x="80" y="72" textAnchor="middle" fontSize="4.5" fill="currentColor" opacity="0.6">CC2652P</text>

          {/* MQTT Broker & ESPHome */}
          <line x1="250" y1="100" x2="320" y2="60" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="320" cy="60" r="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="320" y="62" textAnchor="middle" fontSize="5.5" fill="currentColor">ESPHOME</text>
          <text x="320" y="72" textAnchor="middle" fontSize="4.5" fill="currentColor" opacity="0.6">MOSQUITTO</text>

          {/* Smart Sensors Bus */}
          <line x1="200" y1="130" x2="200" y2="165" stroke="currentColor" strokeWidth="1" />
          <rect x="100" y="165" width="200" height="25" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="140" y="180" textAnchor="middle" fontSize="5" fill="currentColor">PIR MOTION</text>
          <text x="200" y="180" textAnchor="middle" fontSize="5" fill="currentColor">TEMP/HUMID BME280</text>
          <text x="260" y="180" textAnchor="middle" fontSize="5" fill="currentColor">POWER SHUNT</text>

          <text x="200" y="215" textAnchor="middle" fontSize="6.5" fill="currentColor">PRIVATE LOCAL AUTOMATION SERVER // ZERO CLOUD LEAKAGE PRIVACY ARCHITECTURE</text>
        </svg>
      );

    case "octoprint":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* OctoPrint Server Block */}
          <rect x="50" y="50" width="120" height="80" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="110" y="75" textAnchor="middle" fontSize="7" fill="currentColor">OCTOPRINT</text>
          <text x="110" y="88" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">OCTOPI DAEMON</text>
          <text x="110" y="100" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">MJPEG STREAMER</text>
          <text x="110" y="112" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">G-CODE INTERPRETER</text>

          {/* USB Serial Link */}
          <line x1="170" y1="90" x2="230" y2="90" stroke="currentColor" strokeWidth="1.6" />
          <text x="200" y="82" textAnchor="middle" fontSize="5.5" fill="currentColor">USB CDC</text>
          <text x="200" y="102" textAnchor="middle" fontSize="4.5" fill="currentColor" opacity="0.6">250k BAUD</text>

          {/* 3D Printer Motherboard */}
          <rect x="230" y="50" width="120" height="80" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="290" y="75" textAnchor="middle" fontSize="7" fill="currentColor">KLIPPER / MARLIN</text>
          <text x="290" y="88" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">STEPPER TIMING</text>
          <text x="290" y="100" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">HOTEND: 215°C</text>
          <text x="290" y="112" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">BED: 60°C</text>

          {/* Webcam & GPIO Safety Relay */}
          <circle cx="110" cy="165" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="110" y="168" textAnchor="middle" fontSize="5.5" fill="currentColor">WEBCAM</text>
          <line x1="110" y1="130" x2="110" y2="149" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />

          <rect x="230" y="150" width="120" height="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
          <text x="290" y="165" textAnchor="middle" fontSize="5.5" fill="currentColor">GPIO POWER RELAY</text>
          <text x="290" y="174" textAnchor="middle" fontSize="4.5" fill="currentColor" opacity="0.6">THERMAL RUNAWAY CUTOFF</text>

          <text x="200" y="215" textAnchor="middle" fontSize="6.5" fill="currentColor">HEADLESS PRINT FARM MANAGEMENT // REAL-TIME TELEMETRY &amp; EMERGENCY INTERLOCK</text>
        </svg>
      );

    case "tesla-coil":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Aluminum Toroid Topload */}
          <ellipse cx="200" cy="45" rx="55" ry="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="200" cy="45" rx="20" ry="6" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
          {/* Coronal Plasma Streamers */}
          <path d="M 255,45 Q 290,30 320,40 T 345,25" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M 145,45 Q 115,30 85,38 T 60,20" fill="none" stroke="currentColor" strokeWidth="1.2" />
          {/* Secondary Coil Cylinder */}
          <rect x="185" y="61" width="30" height="95" fill="none" stroke="currentColor" strokeWidth="1.2" />
          {/* Secondary Turns */}
          <line x1="185" y1="75" x2="215" y2="75" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1 1" />
          <line x1="185" y1="90" x2="215" y2="90" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1 1" />
          <line x1="185" y1="105" x2="215" y2="105" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1 1" />
          <line x1="185" y1="120" x2="215" y2="120" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1 1" />
          <line x1="185" y1="135" x2="215" y2="135" stroke="currentColor" strokeWidth="0.7" strokeDasharray="1 1" />
          <text x="225" y="105" fontSize="6" fill="currentColor" opacity="0.7">1000T 0.25mm WIRE</text>
          {/* Primary Spiral Coil */}
          <ellipse cx="200" cy="160" rx="45" ry="10" fill="none" stroke="currentColor" strokeWidth="2" />
          <text x="200" y="190" textAnchor="middle" fontSize="6.5" fill="currentColor">RESONANT FREQ: ~320 kHz (TUNED LC TANK)</text>
        </svg>
      );

    case "electrolysis":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Plating Bath Tank */}
          <rect x="80" y="65" width="240" height="110" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <line x1="80" y1="90" x2="320" y2="90" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
          <text x="200" y="85" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">CuSO₄ + H₂SO₄ ELECTROLYTE SOLUTION</text>

          {/* Anode: Sacrificial Copper Plate (+) */}
          <rect x="110" y="75" width="18" height="85" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="119" y="115" textAnchor="middle" fontSize="5.5" fill="currentColor" transform="rotate(-90 119 115)">COPPER ANODE (+)</text>

          {/* Cathode: Workpiece Target (-) */}
          <rect x="260" y="85" width="30" height="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="275" y="125" textAnchor="middle" fontSize="5.5" fill="currentColor" transform="rotate(-90 275 125)">CATHODE (-)</text>

          {/* Ion Migration Vectors */}
          <path d="M 140,115 L 245,115" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="195" y="110" textAnchor="middle" fontSize="6" fill="currentColor">Cu²⁺ →</text>
          <path d="M 140,135 L 245,135" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="195" y="130" textAnchor="middle" fontSize="6" fill="currentColor">Cu²⁺ →</text>

          {/* DC Lab Power Source */}
          <rect x="160" y="25" width="80" height="35" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="42" textAnchor="middle" fontSize="6" fill="currentColor">CONSTANT CURRENT</text>
          <text x="200" y="52" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">3.5V @ 1.8A (0.1A/cm²)</text>
          <path d="M 160,40 L 119,40 L 119,75" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M 240,40 L 275,40 L 275,85" fill="none" stroke="currentColor" strokeWidth="1" />

          <text x="200" y="202" textAnchor="middle" fontSize="6.5" fill="currentColor">ELECTROCHEMICAL PLATING RIG // HOMOGENEOUS COPPER/NICKEL DEPOSITION</text>
          <text x="200" y="215" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">SURFACE POLISHING &amp; PASSIVATION FINISH</text>
        </svg>
      );

    case "psu":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Main Enclosure */}
          <rect x="60" y="40" width="280" height="145" rx="5" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="200" y="58" textAnchor="middle" fontSize="7" fill="currentColor">LAB BENCH POWER SUPPLY UNIT</text>

          {/* Digital CC/CV Channel Display */}
          <rect x="80" y="70" width="110" height="55" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="135" y="90" textAnchor="middle" fontSize="9" fill="currentColor">24.00 V</text>
          <text x="135" y="105" textAnchor="middle" fontSize="8" fill="currentColor" opacity="0.8">05.00 A</text>
          <text x="135" y="118" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.5">120.0W [CV MODE]</text>

          {/* Multi-Rail Terminal Posts */}
          <circle cx="230" cy="85" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="230" y="88" textAnchor="middle" fontSize="5" fill="currentColor">+30V</text>
          <circle cx="260" cy="85" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="260" y="88" textAnchor="middle" fontSize="5" fill="currentColor">GND</text>
          <circle cx="290" cy="85" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="290" y="88" textAnchor="middle" fontSize="5" fill="currentColor">+12V</text>
          <circle cx="320" cy="85" r="8" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="320" y="88" textAnchor="middle" fontSize="5" fill="currentColor">+5V</text>

          {/* USB-C PD 100W Port */}
          <rect x="230" y="110" width="40" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="250" y="120" textAnchor="middle" fontSize="4.5" fill="currentColor">USB-C PD</text>

          {/* Internal Shunt & Toroidal Step-down */}
          <rect x="80" y="135" width="240" height="35" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 2" />
          <text x="200" y="152" textAnchor="middle" fontSize="5.5" fill="currentColor">PRECISION CURRENT SHUNT + ACTIVE PWM DUAL-BEARING COOLING FAN</text>
          <text x="200" y="163" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">RIPPLE &lt; 10mV RMS // SHORT-CIRCUIT &amp; REVERSE-POLARITY PROTECTED</text>

          <text x="200" y="212" textAnchor="middle" fontSize="6.5" fill="currentColor">CUSTOM REGULATED MULTI-RAIL LABORATORY BENCH SUPPLY</text>
        </svg>
      );

    case "crt-vector":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* CRT Bell and Phosphor Screen */}
          <path d="M 90,80 L 130,105 L 210,75 L 310,75 L 310,165 L 210,165 L 130,135 L 90,160 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
          {/* Deflection Yoke */}
          <rect x="145" y="90" width="35" height="60" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="162" y="116" textAnchor="middle" fontSize="5.5" fill="currentColor">YOKE</text>
          <text x="162" y="125" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">X/Y COILS</text>
          {/* Phosphor screen trace (Lissajous figure) */}
          <path d="M 235,120 Q 260,85 285,120 T 235,120 Q 260,155 285,120" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x="260" y="178" textAnchor="middle" fontSize="6" fill="currentColor">LISSAJOUS PHOSPHOR TRACE</text>
          <text x="200" y="210" textAnchor="middle" fontSize="6.5" fill="currentColor" opacity="0.8">CRT BEAM DEFLECTION DRIVEN BY DUAL CLASS-AB AUDIO AMPLIFIERS</text>
        </svg>
      );

    case "fire-cnn":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Video Stream Input */}
          <rect x="40" y="65" width="60" height="45" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="70" y="85" textAnchor="middle" fontSize="6" fill="currentColor">1080p RTSP</text>
          <text x="70" y="95" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">VIDEO FRAME</text>

          {/* Arrow */}
          <line x1="100" y1="87" x2="125" y2="87" stroke="currentColor" strokeWidth="1" />

          {/* CNN Backbone Conv Slices */}
          <rect x="125" y="55" width="15" height="65" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="145" y="62" width="15" height="51" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="165" y="70" width="15" height="35" fill="none" stroke="currentColor" strokeWidth="1" />
          <text x="152" y="132" textAnchor="middle" fontSize="5.5" fill="currentColor">CONV2D</text>
          <text x="152" y="142" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">RESNET/MOBILENET</text>

          {/* Feature Pyramid Arrow */}
          <line x1="180" y1="87" x2="205" y2="87" stroke="currentColor" strokeWidth="1" />

          {/* Dual Heads */}
          <rect x="205" y="50" width="80" height="35" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="245" y="66" textAnchor="middle" fontSize="5.5" fill="currentColor">FLAME CLASS: 98.4%</text>
          <text x="245" y="77" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">BINARY SOFTMAX</text>

          <rect x="205" y="95" width="80" height="35" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="245" y="111" textAnchor="middle" fontSize="5.5" fill="currentColor">SMOKE BBOX [x,y,w,h]</text>
          <text x="245" y="122" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">IOU &gt; 0.82</text>

          {/* Bounding Box Visualizer */}
          <rect x="310" y="55" width="55" height="75" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="325" y="80" width="25" height="35" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="337" y="75" textAnchor="middle" fontSize="5" fill="currentColor">FIRE_01</text>

          <text x="200" y="202" textAnchor="middle" fontSize="6.5" fill="currentColor">REAL-TIME CONVOLUTIONAL HAZARD &amp; FIRE DETECTION PIPELINE</text>
          <text x="200" y="215" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">LOW-LATENCY EDGE INFERENCE &lt; 25ms // OPENCV + TENSORFLOW</text>
        </svg>
      );

    case "icy-tower-neat":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Game State Input Nodes */}
          <rect x="35" y="50" width="70" height="110" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="70" y="66" textAnchor="middle" fontSize="6" fill="currentColor">SENSORY INPUTS</text>
          <text x="70" y="80" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">PLAYER_X, Y</text>
          <text x="70" y="92" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">VELOCITY_X, Y</text>
          <text x="70" y="104" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">PLATFORM_DIST[3]</text>
          <text x="70" y="116" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">SCROLL_SPEED</text>
          <text x="70" y="128" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">COMBO_TIMER</text>

          {/* NEAT Genetic Graph with dynamic nodes & recurrent loops */}
          <circle cx="160" cy="70" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="160" cy="110" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="160" cy="140" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />

          <circle cx="220" cy="85" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="220" cy="125" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />

          {/* Synapses with weights */}
          <line x1="105" y1="80" x2="153" y2="70" stroke="currentColor" strokeWidth="1" />
          <line x1="105" y1="92" x2="153" y2="110" stroke="currentColor" strokeWidth="1.5" />
          <line x1="105" y1="116" x2="153" y2="140" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="167" y1="70" x2="213" y2="85" stroke="currentColor" strokeWidth="1.2" />
          <line x1="167" y1="110" x2="213" y2="85" stroke="currentColor" strokeWidth="1" />
          <line x1="167" y1="110" x2="213" y2="125" stroke="currentColor" strokeWidth="1.4" />
          <line x1="167" y1="140" x2="213" y2="125" stroke="currentColor" strokeWidth="0.9" />

          {/* Output Motor Actions */}
          <rect x="280" y="55" width="85" height="100" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="322" y="73" textAnchor="middle" fontSize="6" fill="currentColor">MOTOR NEURONS</text>
          <text x="322" y="90" textAnchor="middle" fontSize="5.5" fill="currentColor">PRESS_LEFT</text>
          <text x="322" y="105" textAnchor="middle" fontSize="5.5" fill="currentColor">PRESS_RIGHT</text>
          <text x="322" y="120" textAnchor="middle" fontSize="5.5" fill="currentColor">CHARGE_JUMP</text>
          <text x="322" y="135" textAnchor="middle" fontSize="5.5" fill="currentColor">COMBO_TRIGGER</text>

          <line x1="227" y1="85" x2="280" y2="90" stroke="currentColor" strokeWidth="1.2" />
          <line x1="227" y1="85" x2="280" y2="105" stroke="currentColor" strokeWidth="1" />
          <line x1="227" y1="125" x2="280" y2="120" stroke="currentColor" strokeWidth="1.5" />

          <text x="200" y="202" textAnchor="middle" fontSize="6.5" fill="currentColor">NEUROEVOLUTION OF AUGMENTING TOPOLOGIES // AUTONOMOUS ICY TOWER AGENT</text>
          <text x="200" y="215" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">FITNESS = HEIGHT * 10 + COMBO_STREAK² // GENETIC TOPOLOGY MUTATION</text>
        </svg>
      );

    case "pneumonia-xray":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Ribcage & Torso Outline */}
          <path d="M 60,60 C 90,45 130,45 160,60 C 170,100 170,140 150,170 C 120,180 100,180 70,170 C 50,140 50,100 60,60 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
          {/* Rib lines */}
          <path d="M 75,80 Q 110,95 145,80" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <path d="M 70,105 Q 110,120 150,105" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <path d="M 72,130 Q 110,145 148,130" fill="none" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />

          {/* Grad-CAM Heatmap Cloud (Right Lung Infiltrate) */}
          <ellipse cx="85" cy="120" rx="15" ry="20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2" />
          <text x="85" y="122" textAnchor="middle" fontSize="5" fill="currentColor">OPACITY</text>
          <text x="110" y="172" textAnchor="middle" fontSize="5.5" fill="currentColor">DICOM 512x512</text>

          {/* Arrow */}
          <line x1="175" y1="115" x2="205" y2="115" stroke="currentColor" strokeWidth="1" />

          {/* DenseNet-121 Feature Extractor */}
          <rect x="205" y="60" width="75" height="110" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="242" y="80" textAnchor="middle" fontSize="6.5" fill="currentColor">DENSENET-121</text>
          <text x="242" y="95" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">DENSE BLOCKS 1-4</text>
          <text x="242" y="108" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">TRANSITION LAYERS</text>
          <text x="242" y="121" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">GLOBAL AVG POOL</text>
          <text x="242" y="134" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">GRAD-CAM ACTIVATION</text>

          {/* Classification Probabilities */}
          <rect x="295" y="65" width="80" height="100" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="335" y="85" textAnchor="middle" fontSize="6" fill="currentColor">PREDICTION</text>
          <text x="335" y="102" textAnchor="middle" fontSize="5.5" fill="currentColor">BACTERIAL: 94.2%</text>
          <text x="335" y="118" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">VIRAL: 04.1%</text>
          <text x="335" y="132" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">NORMAL: 01.7%</text>

          <text x="200" y="202" textAnchor="middle" fontSize="6.5" fill="currentColor">DEEP CONVOLUTIONAL RADIOGRAPHY DIAGNOSTIC CLASSIFIER</text>
          <text x="200" y="215" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">TRANSFER LEARNING // CLAHE PREPROCESSING // HEATMAP INTERPRETABILITY</text>
        </svg>
      );

    case "kernel":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Ring-3 User Mode Box */}
          <rect x="50" y="45" width="130" height="75" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="115" y="65" textAnchor="middle" fontSize="7" fill="currentColor">USER MODE (RING 3)</text>
          <text x="115" y="80" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">CLIENT APPLICATION</text>
          <text x="115" y="93" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">DeviceIoControl() CALL</text>
          <text x="115" y="105" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">IOCTL_READ_VIRTUAL_MEM</text>

          {/* Syscall Transition Boundary */}
          <line x1="180" y1="82" x2="225" y2="82" stroke="currentColor" strokeWidth="1.5" />
          <line x1="202" y1="35" x2="202" y2="185" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
          <text x="202" y="30" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">SECURITY BOUNDARY</text>

          {/* Ring-0 Kernel Mode Box */}
          <rect x="225" y="45" width="145" height="135" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="297" y="65" textAnchor="middle" fontSize="7" fill="currentColor">KERNEL MODE (RING 0)</text>
          <text x="297" y="80" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.8">KMDF DRIVER (.SYS)</text>

          {/* CR3 Paging & Memory Hooks */}
          <rect x="235" y="92" width="125" height="40" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <text x="297" y="106" textAnchor="middle" fontSize="5.5" fill="currentColor">CR3 PHYSICAL PAGING</text>
          <text x="297" y="118" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">PML4 → PDPT → PD → PT</text>

          <rect x="235" y="137" width="125" height="35" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <text x="297" y="152" textAnchor="middle" fontSize="5.5" fill="currentColor">DKOM PROCESS UNLINKING</text>
          <text x="297" y="162" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">ActiveProcessLinks BYPASS</text>

          <text x="200" y="205" textAnchor="middle" fontSize="6.5" fill="currentColor">WINDOWS KMDF RING-0 KERNEL DRIVER // PHYSICAL MEMORY ARBITRATION</text>
          <text x="200" y="218" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">VIRTUAL ADDRESS TRANSLATION &amp; HEAP EXPLOITATION AUDITING</text>
        </svg>
      );

    case "tir-erp":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Frontend Web / Mobile UI */}
          <rect x="40" y="55" width="85" height="95" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="82" y="75" textAnchor="middle" fontSize="6.5" fill="currentColor">WORKSHOP UI</text>
          <text x="82" y="90" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">NEXT.JS / REACT</text>
          <text x="82" y="103" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">VIN BARCODE SCAN</text>
          <text x="82" y="116" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">JOB CARDS QUEUE</text>
          <text x="82" y="129" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">TIME TRACKING</text>

          {/* REST API & Business Logic Middleware */}
          <line x1="125" y1="102" x2="160" y2="102" stroke="currentColor" strokeWidth="1" />
          <rect x="160" y="55" width="90" height="95" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="205" y="75" textAnchor="middle" fontSize="6.5" fill="currentColor">CORE SERVICES</text>
          <text x="205" y="90" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">WORK ORDER MGR</text>
          <text x="205" y="103" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">INVENTORY SYNC</text>
          <text x="205" y="116" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.7">INVOICING ENGINE</text>
          <text x="205" y="129" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.5">WHATSAPP NOTIFY</text>

          {/* Relational Database Schema */}
          <line x1="250" y1="102" x2="285" y2="102" stroke="currentColor" strokeWidth="1" />
          <rect x="285" y="55" width="85" height="95" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="327" y="75" textAnchor="middle" fontSize="6.5" fill="currentColor">POSTGRESQL</text>
          <text x="327" y="90" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">CUSTOMERS_TBL</text>
          <text x="327" y="103" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">VEHICLES_TBL</text>
          <text x="327" y="116" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">PARTS_INVENTORY</text>
          <text x="327" y="129" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">AUDIT_LOG_TBL</text>

          <text x="200" y="195" textAnchor="middle" fontSize="6.5" fill="currentColor">TIR-ERP: SPECIALIZED AUTOMOTIVE REPAIR ENTERPRISE PLATFORM</text>
          <text x="200" y="210" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">MULTI-TIER ARCHITECTURE // END-TO-END TELEMETRY &amp; REPAIR LIFECYCLE</text>
        </svg>
      );

    case "robot-arm":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Base Plate */}
          <rect x="120" y="190" width="120" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="180" y="216" textAnchor="middle" fontSize="6" fill="currentColor" opacity="0.6">BASE (EXCLUDED FROM MEASUREMENT)</text>
          {/* Shoulder Servo */}
          <rect x="152" y="166" width="56" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="180" y="181" textAnchor="middle" fontSize="6" fill="currentColor">SERVO_S1 2G</text>
          {/* Upper Arm Link */}
          <line x1="180" y1="166" x2="216" y2="110" stroke="currentColor" strokeWidth="1.6" />
          <line x1="186" y1="168" x2="222" y2="112" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          {/* Elbow Servo */}
          <circle cx="219" cy="108" r="11" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="219" y="111" textAnchor="middle" fontSize="5" fill="currentColor">S2</text>
          {/* Forearm Link */}
          <line x1="226" y1="100" x2="268" y2="72" stroke="currentColor" strokeWidth="1.6" />
          <line x1="229" y1="105" x2="271" y2="77" stroke="currentColor" strokeWidth="1" opacity="0.5" />
          {/* Wrist + Gripper */}
          <circle cx="271" cy="70" r="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <line x1="276" y1="66" x2="296" y2="56" stroke="currentColor" strokeWidth="1.4" />
          <line x1="296" y1="56" x2="306" y2="62" stroke="currentColor" strokeWidth="1.4" />
          <line x1="296" y1="56" x2="303" y2="48" stroke="currentColor" strokeWidth="1.4" />
          <text x="312" y="52" fontSize="5.5" fill="currentColor" opacity="0.6">GRIPPER</text>
          {/* Dimension Lines */}
          <line x1="100" y1="48" x2="100" y2="190" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 2" opacity="0.7" />
          <line x1="94" y1="48" x2="106" y2="48" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <line x1="94" y1="190" x2="106" y2="190" stroke="currentColor" strokeWidth="0.8" opacity="0.7" />
          <text x="90" y="122" textAnchor="middle" fontSize="6" fill="currentColor" transform="rotate(-90 90 122)">MAX_DIM: 35MM TARGET</text>
          {/* Joint Rotation Arcs */}
          <path d="M 196 150 A 30 30 0 0 1 210 166" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6" />
          <path d="M 232 96 A 18 18 0 0 1 240 114" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 2" opacity="0.6" />
          <text x="200" y="30" textAnchor="middle" fontSize="6.5" fill="currentColor">MICRO-ARTICULATED ROBOT ARM // RECORD-CLASS MINIATURIZATION</text>
          <text x="200" y="42" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">2G SERVO DRIVE // RESIN PRINT // CURRENT RECORD 39.25MM</text>
        </svg>
      );

    case "ai-enterprise":
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          {/* Multi-Source Enterprise Data */}
          <rect x="30" y="55" width="75" height="100" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="67" y="75" textAnchor="middle" fontSize="6" fill="currentColor">ENTERPRISE DATA</text>
          <text x="67" y="90" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">JIRA / CONFLUENCE</text>
          <text x="67" y="103" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">GIT REPOSITORIES</text>
          <text x="67" y="116" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">DOCS &amp; MANUALS</text>
          <text x="67" y="129" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">SAP &amp; ERP FEEDS</text>

          {/* Embeddings & Vector DB */}
          <line x1="105" y1="105" x2="135" y2="105" stroke="currentColor" strokeWidth="1" />
          <rect x="135" y="60" width="75" height="90" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="172" y="80" textAnchor="middle" fontSize="6" fill="currentColor">VECTOR STORE</text>
          <text x="172" y="95" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">PGVECTOR / QDRANT</text>
          <text x="172" y="108" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">HYBRID RETRIEVAL</text>
          <text x="172" y="121" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">DENSE + SPARSE</text>

          {/* Security & RBAC Guardrails */}
          <line x1="210" y1="105" x2="240" y2="105" stroke="currentColor" strokeWidth="1" />
          <rect x="240" y="60" width="60" height="90" rx="3" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="270" y="80" textAnchor="middle" fontSize="6" fill="currentColor">GUARDRAILS</text>
          <text x="270" y="95" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">PII FILTER</text>
          <text x="270" y="108" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">RBAC AUDIT</text>
          <text x="270" y="121" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.6">LLM PROMPT SEC</text>

          {/* Agent Reasoning Loop */}
          <line x1="300" y1="105" x2="325" y2="105" stroke="currentColor" strokeWidth="1" />
          <rect x="325" y="60" width="55" height="90" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <text x="352" y="80" textAnchor="middle" fontSize="6" fill="currentColor">AI AGENTS</text>
          <text x="352" y="95" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.7">TOOL USE</text>
          <text x="352" y="108" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.7">MULTI-STEP</text>
          <text x="352" y="121" textAnchor="middle" fontSize="5" fill="currentColor" opacity="0.7">CITATIONS</text>

          <text x="200" y="195" textAnchor="middle" fontSize="6.5" fill="currentColor">SECURE ENTERPRISE RETRIEVAL-AUGMENTED GENERATION (RAG) &amp; AGENT PLATFORM</text>
          <text x="200" y="210" textAnchor="middle" fontSize="5.5" fill="currentColor" opacity="0.6">AIR-GAPPED CORPORATE CONTEXT // AUDITABLE ACCESS CONTROLS</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 400 240" className="w-full h-full p-4 text-white">
          <rect x="60" y="50" width="110" height="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="115" y="85" textAnchor="middle" fontSize="7" fill="currentColor">INPUT_STAGE</text>
          <line x1="170" y1="85" x2="230" y2="85" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="230" y="50" width="110" height="70" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="285" y="85" textAnchor="middle" fontSize="7" fill="currentColor">CORE_LOGIC</text>
          <line x1="285" y1="120" x2="285" y2="160" stroke="currentColor" strokeWidth="1.2" />
          <rect x="140" y="160" width="120" height="40" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x="200" y="184" textAnchor="middle" fontSize="6.5" fill="currentColor">SYSTEM_TELEMETRY</text>
        </svg>
      );
  }
}

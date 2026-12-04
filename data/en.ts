/**
 * Angielskie tłumaczenia treści. Struktura (zdjęcia, rozmiary, linki, kolejność) pochodzi z danych polskich;
 * tu są tylko teksty, dopasowywane po slugu / id / indeksie.
 */
import type { SkillGroup, TimelineItem } from "./profile";

export type SectionText = {
  title?: string;
  paragraphs?: string[];
  bullets?: string[];
  figures?: { alt?: string; caption?: string; hrefLabel?: string }[];
};

export type ProjectText = {
  title?: string;
  summary?: string;
  coverAlt?: string;
  status?: string;
  tags?: string[];
  highlights?: { value: string; label: string }[];
  specs?: { label: string; value: string }[];
  pillars?: { title: string; text: string }[];
  sections?: SectionText[];
  links?: { label: string }[];
};

export const projectsEn: Record<string, ProjectText> = {
  "ramie-robotyczne": {
    title: "6-DOF robotic arm",
    summary:
      "A six-axis manipulator of my own design, made with 3D printing, with a custom control panel that runs in the browser.",
    coverAlt: "Render of the 6-DOF robotic arm with a gripper",
    status: "Commissioning",
    tags: ["CAD", "3D printing", "ESP32-S3", "GRBL", "TypeScript", "three.js", "Kinematics"],
    highlights: [
      { value: "6", label: "rotary axes" },
      { value: "PTP · LIN · CIRC", label: "planner motion types" },
      { value: "410 + 38", label: "unit and E2E tests" },
      { value: "ESP32-S3", label: "axis controller" },
    ],
    specs: [
      { label: "Number of axes", value: "6 + gripper" },
      { label: "Kinematic layout", value: "6R, spherical wrist (A4–A6)" },
      { label: "Drive", value: "1.8° stepper motors with gearboxes" },
      { label: "Gearboxes", value: "cycloidal 20 : 1 (A1, A2), cycloidal 10 : 1 (A3, A4), planetary 3.5 : 1 (A5, A6)" },
      { label: "Ratios A1–A6", value: "9.64 · 20 · 20 · 10 · 9.13 · 4.57 : 1" },
      { label: "Joint ranges", value: "A1 ±180°, A2 −105…100°, A3 ±180°, A4 ±270°, A5 ±110°, A6 ±270° (software limits)" },
      { label: "Controller", value: "ESP32-S3, GRBL-compatible firmware" },
      { label: "Homing", value: "limit switch on every axis" },
      { label: "Power supply", value: "24 V" },
      { label: "Gripper", value: "two jaws, servo drive (PWM), opening approx. 30 mm" },
      { label: "A2 axis height", value: "270 mm" },
      { label: "A3 → wrist centre", value: "207.5 mm" },
      { label: "Wrist centre → TCP", value: "133.25 mm" },
    ],
    pillars: [
      {
        title: "Mechanics",
        text: "Own design, 3D printed, six axes with reduction gearboxes and a two-jaw gripper.",
      },
      {
        title: "Electronics",
        text: "ESP32-S3 with GRBL-compatible firmware, stepper motors, limit switches and a gripper servo.",
      },
      {
        title: "Software",
        text: "Browser-based panel: kinematics, motion planning, a simulator and a custom program language.",
      },
    ],
    sections: [
      {
        title: "About the project",
        paragraphs: [
          "A six-axis robotic arm designed from scratch: CAD design, 3D-printed body, my own electronics and my own control software that runs in the browser. The robot moves objects like industrial machines do — it picks, carries and places them.",
          "The animation above is computed with the same kinematics and on the same CAD model that the simulator in the control panel uses.",
        ],
      },
      {
        title: "Mechanical design",
        paragraphs: [
          "The layout follows classic industrial robots: a rotating base (A1), an upper arm (A2), a forearm (A3) and a three-axis wrist (A4–A6).",
          "The wrist axes intersect at a single point, so the inverse kinematics can be solved with closed-form equations, without iteration.",
        ],
        bullets: [
          "Reach: A2 axis at a height of 270 mm, forearm 207.5 mm, 133.25 mm from the wrist centre to the tool tip.",
          "Drive: stepper motors with a gearbox on every axis: cycloidal 20 : 1 in axes A1 and A2, smaller cycloidal 10 : 1 in A3 and A4, and planetary 3.5 : 1 in A5 and A6.",
          "Gripper: two servo-driven jaws, opening approx. 30 mm.",
          "Manufacturing: links and housings are 3D printed.",
        ],
        figures: [
          {
            alt: "Arm base (axis A1), top view",
            caption: "Base of axis A1: body on the mounting plate, with the fixing screws and shaft bearings visible.",
          },
          {
            alt: "Axis A1 carousel from the inside",
            caption: "Rotating link of axis A1 from the inside: a belt drive (toothed belt) transmits power to axis A2.",
          },
          {
            alt: "Axis A3 link with the cycloidal gearbox of axis A2",
            caption: "Inside the axis A3 link, with the cycloidal gearbox of axis A2 at the bottom.",
            hrefLabel: "See project: Cycloidal gearbox",
          },
          {
            alt: "Axis A4: stepper motor with gearbox, side view",
            caption: "Axis A4: stepper motor with a gearbox in its housing, side view of the wiring harness, board and mounts.",
          },
          {
            alt: "Axis A6: stepper motor with gearbox, side view",
            caption: "Axis A6: stepper motor with a gearbox, side view — clamping screws and gearbox housing.",
          },
          {
            alt: "Planetary gearbox",
            caption: "3.5 : 1 planetary gearbox of axes A5 and A6: sun gear, three planet gears and ring gear.",
          },
          { alt: "Gripper", caption: "Gripper with two jaws on guide rails." },
        ],
      },
      {
        title: "Electronics and firmware",
        paragraphs: [
          "The controller is an ESP32-S3 microcontroller. Each axis is driven by a stepper motor, and limit switches let the robot find its zero position on its own.",
          "The firmware is GRBL-compatible: the robot axes appear as X, Y, Z, A, B and C (1 mm = 1°), so standard software can control it like a multi-axis machine.",
        ],
        bullets: [
          "Per axis: STEP and DIR signals, a shared ENABLE and a limit switch; the gripper servo has its own PWM channel.",
          "24 V supply, wiring in harnesses with 12-pin connectors.",
          "Step pulses are generated in hardware by the microcontroller’s RMT peripheral.",
        ],
      },
      {
        title: "How the robot moves",
        paragraphs: [
          "You point to where the tool tip should go, and the program calculates the angles of all six axes and plans a smooth motion.",
          "Inverse kinematics gives up to eight solutions (front/back, elbow up/down, wrist positive/negative). The program rejects those outside the joint limits and picks the one closest to the current position, so the arm does not jump between configurations.",
        ],
        bullets: [
          "PTP (shortest joint path), LIN (straight line), CIRC (arc) and CONE (tool rotation around a cone) motions.",
          "Trapezoidal velocity profile smoothed to an S-curve, synchronised across all axes.",
          "Corner blending, so the robot does not stop at intermediate points.",
          "Automatic slowdown at joint velocity limits and a warning about a possible singularity.",
        ],
      },
      {
        title: "Control panel",
        paragraphs: [
          "A browser application, the equivalent of an industrial robot’s teach pendant. It connects to the robot over USB and has a built-in simulator, so every program can be checked without hardware.",
          "Written in TypeScript (Vite, three.js).",
        ],
        bullets: [
          "Custom program language: points, loops, conditions, subroutines; a text editor synchronised with the step list, and G-code export.",
          "3D visualisation, an environment with obstacles and simulated grasping of objects.",
          "Collision check before every motion.",
          "Tool calibration, plots of joint positions and velocities, GRBL settings diagnostics.",
        ],
        figures: [
          {
            alt: "Main view of the control panel",
            caption: "Main view of the panel: 3D scene with the robot’s surroundings and the “Tower of three blocks” program.",
          },
          { alt: "Robot program panel", caption: "Programmer: points with configuration flags and the step list." },
          {
            alt: "Program run plot",
            caption: "Plot of the planned program: joint positions and velocities over time.",
          },
        ],
      },
      {
        title: "Safety",
        paragraphs: ["The first runs on the real robot are protected by several safeguards."],
        bullets: [
          "STOP (also with the Esc key), a 10–100 % speed slider that works during motion, and T1 mode limited to 250 mm/s.",
          "A confirmation prompt before starting a program on a robot that has not been homed.",
          "Step mode and resuming a program from the interrupted step after an alarm.",
          "The program is checked before the first motion — if there is an error, the robot does not move.",
        ],
      },
      {
        title: "Software quality",
        bullets: [
          "410 unit tests (Vitest) and 38 browser tests (Playwright).",
          "Continuous integration in GitHub Actions: types, tests and build on every change.",
          "Interface in Polish and English, layout adapted to tablets and phones.",
        ],
      },
      {
        title: "Status",
        paragraphs: [
          "The control panel is finished and tested on the simulator. The robot is being commissioned: the first axis tests on real hardware are under way.",
        ],
      },
    ],
  },

  cnc: {
    title: "CNC milling machine",
    summary: "A gantry milling machine I built myself, together with its control electronics.",
    coverAlt: "Render of the CNC milling machine: gantry on guide rails, three stepper motors and a spindle",
    tags: ["CNC", "Mechanics", "Electronics"],
    sections: [
      {
        title: "About the project",
        paragraphs: [
          "A CNC milling machine moves a tool along three axes according to a program and cuts shapes out of material. This one is my own design: I built it from scratch together with its control electronics.",
          "Gantry design: a moving gantry with the spindle travels on guide rails along the table.",
        ],
        bullets: [
          "Three axes (X, Y, Z), each driven by a stepper motor.",
          "Ground steel round guide rails and a moving gantry with the spindle.",
          "Base plate with a hole grid and a marked working area.",
        ],
      },
    ],
  },

  "przekladnia-cykloidalna": {
    title: "Cycloidal gearbox",
    summary:
      "A 20 : 1 cycloidal gearbox for the robotic arm — 3D printed, with steel rods and brass bushings.",
    coverAlt: "Cycloidal gearbox, angled top view",
    tags: ["Mechanics", "CAD", "3D printing", "Robotics"],
    highlights: [
      { value: "20 : 1", label: "gear ratio" },
      { value: "3D printing", label: "manufacturing" },
    ],
    specs: [
      { label: "Type", value: "cycloidal gearbox" },
      { label: "Gear ratio", value: "20 : 1" },
      { label: "Manufacturing", value: "3D-printed parts" },
      { label: "Metal parts", value: "steel rods, brass bushings" },
      { label: "Application", value: "axes A1 and A2 of the 6-DOF robotic arm" },
    ],
    sections: [
      {
        title: "About the project",
        paragraphs: [
          "A cycloidal gearbox is a compact reducer with a high gear ratio: here 20 : 1, which means 20 motor turns give one output turn. I designed it from scratch for the 6-DOF robotic arm, where it drives axes A1 and A2. Axes A3 and A4 use smaller 10 : 1 cycloidal gearboxes.",
          "The cycloidal discs roll around a ring of pins, which gives a high ratio in a single stage with small dimensions.",
        ],
        bullets: [
          "Materials: housing and discs 3D printed, pins made of steel rods, brass bushings.",
          "Application: axes A1 and A2 of the 6-DOF robotic arm.",
        ],
        figures: [
          {
            alt: "Cycloidal gearbox, top view",
            caption: "Top view: housing with mounting holes and the output disc.",
          },
          { alt: "Cycloidal gearbox, side view", caption: "The housing from the side, at an angle." },
        ],
      },
      {
        title: "Design",
        paragraphs: [
          "Inside: a ring of steel rods and cycloidal discs that roll around it and reduce the speed. The cross-section below shows how the parts are arranged in the housing.",
        ],
        figures: [
          {
            alt: "Inside the cycloidal gearbox",
            caption: "Inside the gearbox: the ring of rods and the cycloidal discs.",
          },
          {
            alt: "Cross-section of the cycloidal gearbox",
            caption: "Cross-section of the gearbox; the colours mark the individual parts.",
          },
        ],
      },
    ],
    links: [{ label: "Used in: 6-DOF robotic arm" }],
  },

  keychain3d: {
    title: "Keychain3D",
    summary:
      "A web app where you describe a keychain in words and an AI agent designs a print-ready 3D model. Browser preview, edits through chat, STL export.",
    coverAlt: "Keychain3D home page with an animation of a keychain being printed layer by layer",
    status: "Live",
    tags: ["React", "Three.js", "FastAPI", "Python", "OpenSCAD", "Claude API", "3D printing"],
    highlights: [{ value: "STL", label: "ready for FDM printing" }],
    specs: [
      { label: "Type", value: "web application (full-stack)" },
      { label: "Frontend", value: "React, Vite, Tailwind, Three.js" },
      { label: "Backend", value: "FastAPI (Python)" },
      { label: "AI", value: "chat with the model via the Anthropic API" },
      { label: "Models", value: "OpenSCAD code, STL export" },
      { label: "Accounts", value: "login, archive, token limit" },
    ],
    pillars: [
      { title: "Design from a description", text: "You type what the keychain should look like. The AI agent writes the model as OpenSCAD code." },
      { title: "Live preview", text: "The browser turns the code into a 3D solid in about a second, with a millimetre scale." },
      { title: "Ready to print", text: "Models respect the limits of FDM printing. You download the STL file in one click." },
    ],
    sections: [
      {
        title: "About the project",
        paragraphs: [
          "Keychain3D turns a description into a printable 3D keychain model. No CAD skills are needed: you write, for example, “round pendant with the name Natalia” and a moment later you see the solid in the browser.",
          "Under the hood, an AI agent generates OpenSCAD code — a parametric description of the solid — and the browser renders it with Three.js. This makes edits an ordinary conversation (“make the text bolder”, “add a hole for the ring”), and every version is saved.",
        ],
        figures: [
          {
            alt: "Keychain3D generator: chat with the AI agent on the left, 3D model of a cat with the text meow and dimensions in millimetres on the right",
            caption:
              "Generator. On the left, the chat with the AI agent: the keychain description (“Kotek z wyszczególnionymi szczegółami i napisem meow” — a detailed cat with the text meow) and an edit (“Dodaj ogon” — add a tail). On the right, the 3D model with millimetre rulers (here 43.2 × 64.0 × 3.2 mm) and the “Download STL” and “Send to print” buttons.",
          },
        ],
      },
      {
        title: "How it works",
        bullets: [
          "You describe the keychain: shape, size, text.",
          "The AI agent designs the model as OpenSCAD code, and the browser turns it into a 3D model in about a second.",
          "You refine the model through chat until it is right, then download the STL file.",
        ],
      },
      {
        title: "Preview and tools",
        paragraphs: [
          "The 3D preview is a custom Three.js scene: rotate, zoom, millimetre rulers on the X, Y and Z axes and a helper grid. Rulers, edges and height colours (which show the model’s layers) can be toggled.",
        ],
        bullets: [
          "Model dimensions shown live (X, Y, Z in mm).",
          "Designs adapted to the limits of FDM printing.",
          "STL download in one click.",
          "Example descriptions to get started.",
        ],
      },
      {
        title: "Archive and accounts",
        paragraphs: [
          "A logged-in user has a project archive with thumbnails. Every keychain keeps its chat history and successive model versions, which you can go back to, download as STL or keep editing.",
          "Use of the AI agent is limited by a token allowance assigned to the account.",
        ],
        figures: [
          {
            alt: "Keychain3D archive: version 1 of the keychain, a cat with the text meow without a tail",
            caption:
              "Archive, version 1: the first model from the description. A notice above the preview marks an older version, and the chat history with dates is on the right.",
          },
          {
            alt: "Keychain3D archive: version 2 of the keychain, a cat with the text meow and an added tail",
            caption:
              "Archive, version 2 (current): the model after the “Dodaj ogon” (add a tail) prompt. You switch between versions with the buttons above the preview, and “Edit” takes you back to the chat.",
          },
        ],
      },
      {
        title: "Technology",
        paragraphs: [
          "Frontend: React, Vite, Tailwind and Three.js. Backend: FastAPI in Python, which handles accounts, the archive, sending emails and the chat with the model via the Anthropic API. The agent’s behaviour is defined by a separate system prompt.",
        ],
      },
    ],
    links: [{ label: "Open the app" }],
  },

  "modul-analizy-gleby": {
    title: "Soil analysis module",
    summary:
      "A module used in one of the Legendary Rover missions at the Tottori Rover Challenge 2026 in Japan.",
    tags: ["Legendary Rover", "Measurement", "Competition"],
    sections: [
      {
        title: "About the project",
        paragraphs: [
          "A module developed for the Legendary Rover. It was used in one of the missions at the Tottori Rover Challenge 2026 in Japan. Its task was to measure the density of a collected material sample.",
          "The team took 4th place — the highest of all teams from outside Japan.",
        ],
      },
    ],
    links: [{ label: "Legendary Rover website" }],
  },
};

export const postsEn: Record<number, { title: string; content: string }> = {
  1: {
    title: "Legendary Rover – 4th place at the Tottori Rover Challenge 2026",
    content: `
Our Legendary Rover took 4th place at the Tottori Rover Challenge 2026 in Japan. It is the highest position of all teams from outside Japan.

I developed the soil analysis module that was used in one of the missions. Its task was to measure the density of a collected material sample.

<a href="/en/portfolio/modul-analizy-gleby">Soil analysis module</a>
<a href="https://legendary.prz.edu.pl/" target="_blank" rel="noopener noreferrer">Legendary Rover website</a>
<a href="https://b86c96fe-cbec-47d7-b89b-7c4b4d3fdd26.filesusr.com/ugd/de35c0_b6d4987f5d524062905eccded0635705.pdf" target="_blank" rel="noopener noreferrer">Results</a>
    `,
  },
  2: {
    title: "6-DOF robotic arm – progress",
    content: `
I prepared a new project page for the robotic arm with a full description. I designed the manipulator from scratch, 3D printed its parts and wrote my own control panel that runs in the browser.

On the project page I added a 3D visualisation in which the robot runs my palletising program, as well as CAD models of the individual axes.

<a href="/en/portfolio/ramie-robotyczne">6-DOF robotic arm</a>
    `,
  },
  3: {
    title: "Keychain3D is live",
    content: `
I launched Keychain3D, a web app for designing 3D-printable keychains. You describe the keychain in words, an AI agent creates the model as OpenSCAD code, and the browser shows it in 3D right away. You refine the model through chat and download it as an STL file.

<a href="/en/portfolio/keychain3d">Project description</a>
<a href="https://brelok3d.vercel.app/" target="_blank" rel="noopener noreferrer">Open the app</a>
    `,
  },
};

export const certificatesEn: Record<string, { description: string }> = {
  elm06: { description: "Operation and programming of mechatronic devices and systems" },
  elm03: { description: "Assembly, commissioning and maintenance of mechatronic devices and systems" },
};

export const experienceEn: Omit<TimelineItem, "org">[] = [
  {
    role: "Automation Technician",
    period: "July 2025 – September 2025",
    duration: "3 months",
    description:
      "Continued work on control cabinet prefabrication: component assembly, wiring and preparing panels for the next production stages. I worked on more complex automation systems, which helped me develop my skills in organising installations and working with technical documentation. I supported the team during internal testing and ongoing quality control.",
  },
  {
    role: "Automation Technician",
    period: "May 2024 – September 2024",
    duration: "5 months",
    description:
      "Prefabrication of panels and control cabinets: machining, assembly, diagnostics and functional testing. Installation work: pneumatic and electrical installations, cable routing, labelling components according to P&ID.",
  },
  {
    role: "Intern",
    period: "June 2023 – August 2023",
    duration: "3 months",
    description:
      "Prefabrication of panels and control cabinets: machining, assembly, diagnostics and functional testing. Electrical and pneumatic installations, cable routing.",
  },
  {
    role: "Intern",
    period: "March 2023",
    duration: "1 month",
    description: "Prefabrication of panels and control cabinets, component assembly, diagnostics and functional testing.",
  },
  {
    role: "Intern",
    period: "November 2021",
    duration: "1 month",
    description: "Electrical assembly in control cabinets and warehouse work.",
  },
];

export const educationEn: TimelineItem[] = [
  {
    role: "Automation and Robotics",
    org: "Rzeszów University of Technology",
    period: "October 2024 – present",
    description:
      "Engineering degree in Automation and Robotics, covering robotics, mechatronics, control systems and the design of automation systems.",
  },
  {
    role: "Mechatronics Technician",
    org: "Zespół Szkół im. prof. Janusza Groszkowskiego (technical secondary school)",
    period: "September 2019 – May 2024",
    description:
      "Technical secondary school in mechatronics, covering the basics of automation, electronics, pneumatics, mechanics and the design of mechatronic systems.",
  },
];

export const skillsEn: SkillGroup[] = [
  {
    title: "Automation and electrical",
    items: [
      "Control cabinet prefabrication",
      "Electrical installation",
      "Diagnostics and functional testing",
      "Labelling components according to P&ID",
      "Working with technical documentation",
    ],
  },
  {
    title: "Technical and tools",
    items: [
      "Panel machining",
      "Wiring configuration",
      "Assembly and installation work",
      "FAT testing",
      "Working with workshop tools",
    ],
  },
  {
    title: "Software",
    items: ["3D CAD (Fusion 360)", "PLC basics", "3D model design"],
  },
  {
    title: "Soft skills",
    items: [
      "Accuracy and precision",
      "Working independently",
      "Teamwork",
      "Technical problem solving",
      "Work organisation",
    ],
  },
];

import type { PortfolioProject } from "./types";

export const allProjects: PortfolioProject[] = [
  {
    slug: "quadcopter-flight-control",
    title: "Quadcopter flight control",
    subtitle: "Flight software for a 32-gram quadcopter, from motor tests to an autonomous competition run. We won.",
    category: "Course project · UC Berkeley",
    duration: "Sep 2026 - Dec 2026",
    visibility: "public",
    featured: false,
    context:
      "Team of four in the hardware labs of ME 236U at UC Berkeley. Over five labs we wrote the flight software for a 32-gram quadcopter in C++, one layer at a time: motor model, attitude estimation, attitude control, hover, and finally an autonomous run. The course ended with a flight competition in a netted cage: start the run with one button, then take off, fly forward over a 12 cm hurdle and land with no pilot input.",
    contribution:
      "- Motor model: measured propeller speed against motor command with a tachometer, and thrust on a hinged rig, giving the force-to-PWM map every later lab used.\n- Attitude estimation: gyro bias calibration and a complementary filter fusing gyro and accelerometer (0.2 s time constant). After a full 3D motion test, roll and pitch came back within 0.006 rad.\n- Attitude control: cascaded rate and angle loops and a motor mixer. Pushing the angle loop to 0.1 s made the vehicle oscillate at 2.5 Hz; a third-order model with Routh-Hurwitz showed that about 0.1 s of motor lag explains it.\n- Hover: height from a range sensor, horizontal velocity from optical flow, and a velocity-to-attitude cascade. The flight logs showed the motors giving 19-25 % more thrust than the model and every take-off tipping 10-25° before leaving the ground.\n- Competition run: a timed sequence from one button press: 0.5 s spin-up with equal motors so it leaves the ground level, hold at 0.2 m, a smooth forward move with feed-forward, controlled descent and motor cut at touch-down. Added a height integral, rejection of range-sensor jumps at the hurdle edge, and a test bench that runs the firmware against a simulated vehicle before each flight.",
    outcome: "First place in the ME 236U flight competition, December 2026.",
    methods: [
      "C++",
      "embedded firmware",
      "complementary filter",
      "cascaded control",
      "PID control",
      "sensor fusion",
      "optical flow",
      "system identification",
      "Routh-Hurwitz stability",
      "flight-log analysis",
      "Python",
      "simulation",
    ],
    cover: {
      kind: "image",
      src: "/media/quadcopter-competition.jpg",
      alt: "Students gathered around the netted flight cage during the ME 236U quadcopter competition",
    },
    media: [
      {
        kind: "image",
        src: "/media/quadcopter-test-rig.jpg",
        alt: "The 32-gram quadcopter mounted on a hinged test rig under a table",
        caption: "The quadcopter on the hinged rig used to measure propeller thrust.",
      },
      {
        kind: "image",
        src: "/media/quadcopter-motor-test.jpg",
        alt: "The quadcopter taped to a table with its battery beside it",
        caption: "Taped down for the motor-speed tests.",
      },
      {
        kind: "image",
        src: "/media/quadcopter-ground-station.jpg",
        alt: "Laptop running the firmware IDE, connected to a radio dongle and a gamepad",
        caption: "Ground station: firmware on the laptop, radio link and gamepad for the start buttons.",
      },
      {
        kind: "image",
        src: "/media/quadcopter-hover-flight.png",
        alt: "Plot of height and forward velocity estimates for two hover flights",
        caption: "From the flight logs: the baseline controller (blue) holds 0.5 m for about 4.5 s; a faster velocity loop (orange) does not.",
      },
      {
        kind: "image",
        src: "/media/quadcopter-takeoff-tilt.png",
        alt: "Plot of pitch and roll estimates during the first second of eight take-offs",
        caption: "Pitch and roll in the first second of eight flights: each tipped 10-25° before lift-off, which led to the level spin-up in the final code.",
      },
    ],
  },
  {
    slug: "compute-aware-vio",
    title: "Compute-aware VIO",
    subtitle: "Camera and IMU state estimation for a drone, built to run on very little compute.",
    category: "Course project · UC Berkeley",
    duration: "Nov 2026 - present",
    visibility: "public",
    featured: true,
    context:
      "Team project in Navigation for Physical AI (EECS 216). The task: estimate a drone camera's position and velocity from camera frames (20 Hz) and an IMU (200 Hz), shipped as a single WebAssembly module and scored on both accuracy and compute per frame.",
    contribution:
      "- Built the training pipeline in PyTorch: small convolutional networks that predict the camera's motion between two frames from the images and preintegrated IMU data, starting from the course's example network.\n- Generated the training data in the HyperDrone simulator.\n- Built a recurrent (GRU) variant with memory across frames, trained on whole flights, and a gyroscope-only estimator as a near-zero-compute baseline.",
    methods: [
      "PyTorch",
      "C++",
      "WebAssembly",
      "SIMD",
      "visual-inertial odometry",
      "sensor fusion",
      "IMU preintegration",
      "CNN",
      "GRU",
      "OpenCV",
      "simulation data generation",
    ],
    cover: {
      kind: "graphic",
      label: "VIO",
      detail: "Course project",
      motif: "trajectory",
    },
    media: [],
  },
  {
    slug: "fpv-drone-builds",
    title: "FPV-drone builds",
    category: "Work and free time",
    duration: "Mar 2025 - Dec 2025",
    visibility: "public",
    featured: true,
    contribution:
      "Built and modified 20+ drone configurations, ranging from FPV quadcopters to fixed-wing systems, with variations in communication methods, payload capability, firmware, and operating environment. The work has focused mainly on adapting off-the-shelf products, including configurations for GNSS-denied and EW-disrupted conditions.",
    constraints:
      "I cannot share specific technical information about the individual projects at this point.",
    methods: [
      "Analog radio",
      "software-defined radio",
      "mechatronics",
      "soldering",
      "part sourcing",
      "firmware",
      "UAV design",
      "prototyping",
      "production-oriented design",
    ],
    cover: {
      kind: "image",
      src: "/media/fpv-drone-flight.jpg",
      alt: "FPV drone flying outdoors",
    },
    media: [
      {
        kind: "video",
        src: "/media/story-clip-2.mp4",
        poster: "/media/story-clip-2-poster.jpg",
        alt: "FPV drone project video",
      },
    ],
  },
  {
    slug: "distributed-elevator-system",
    title: "Distributed elevator system",
    category: "School",
    duration: "Jan 2026 - May 2026",
    visibility: "public",
    featured: true,
    contribution:
      "Built software for coordinating multiple elevators, with distributed call handling.",
    methods: [
      "Real-time systems",
      "distributed systems",
      "networking",
      "fault tolerance",
      "concurrency",
      "state machines",
    ],
    cover: {
      kind: "image",
      src: "/media/distributed-elevator-system.jpg",
      alt: "Laboratory elevator rigs used for distributed control testing",
    },
    media: [],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/vehoug/TTK4145.git",
      },
    ],
  },
  {
    slug: "analog-servo-controller",
    title: "Analog servo controller",
    category: "School",
    duration: "Jan 2023 - Mar 2023",
    visibility: "public",
    featured: false,
    contribution:
      "Built and tested an analog servo motor control system for a DC motor, including speed and position measurement, controller tuning, and frequency-response analysis.",
    methods: [
      "Analog electronics",
      "signal conditioning",
      "op-amp circuits",
      "PI control",
      "position control",
      "oscilloscope measurements",
      "Bode plot analysis",
    ],
    cover: {
      kind: "image",
      src: "/media/servo-breadboard-full.jpg",
      alt: "Full analog servo controller breadboard",
    },
    media: [
      {
        kind: "image",
        src: "/media/servo-labeled-system.png",
        alt: "Analog servo motor system with English labels",
      },
      {
        kind: "image",
        src: "/media/control-system-diagram.png",
        alt: "Analog servo control system block diagram",
      },
      {
        kind: "image",
        src: "/media/servo-schematic.png",
        alt: "Analog servo controller schematic",
      },
    ],
  },
  {
    slug: "cutlery-sorting-machine",
    title: "Cutlery sorting machine - coming soon",
    category: "Free time",
    duration: "Jul 2026 - Present",
    visibility: "draft",
    featured: false,
    context: "Coming soon.",
    methods: ["mechatronics", "sensors", "mechanical layout", "prototyping"],
    cover: {
      kind: "graphic",
      label: "Coming soon",
      detail: "Cutlery sorting machine",
    },
    media: [],
  },
  {
    slug: "hospitality-investment-analysis",
    title: "Hospitality investment analysis",
    category: "Free time",
    duration: "Dec 2025 - Mar 2026",
    visibility: "draft",
    featured: false,
    contribution:
      "Built a data-driven analysis to evaluate the impact of a specific investment in our family business. The project combined historical room-night data, group booking demand, accounting figures, construction cost assumptions, live competitor pricing, and financial benchmarks to estimate capacity effects, revenue upside, and profitability scenarios.",
    constraints:
      "The data used is proprietary, so I cannot share the repository.",
    methods: ["data analysis", "financial modelling"],
    cover: {
      kind: "graphic",
      label: "Hospitality investment analysis",
      detail: "No public image",
    },
    media: [],
    links: [
      {
        label: "Sundvolden Hotel",
        href: "https://sundvolden.no/?gad_source=1&gad_campaignid=11416463408&gbraid=0AAAAADoYwh_IsvNoIGrD1_BhEz6ykjyNw&gclid=CjwKCAjwyOzSBhBTEiwAmxvJ-r9HoEJGyJFqLg_pVHdk3OYVg2v-HwrKolfAVO-XSsxgReA5NGQFsxoC5nkQAvD_BwE",
      },
    ],
  },
  {
    slug: "flipper-zero-exploration",
    title: "Flipper Zero explorations",
    category: "Free time",
    duration: "Aug 2022 - Sep 2023",
    visibility: "public",
    featured: false,
    contribution:
      "Bought and set up a Flipper Zero with a Wi-Fi development board. Experimented with infrared remote control, RFID, Wi-Fi tooling, and Bluetooth protocol exploration.",
    methods: [
      "embedded setup",
      "wireless protocol fundamentals",
      "RF security awareness",
    ],
    cover: {
      kind: "image",
      src: "/media/flipper-zero.jpg",
      alt: "Flipper Zero device",
    },
    media: [],
  },
  {
    slug: "tieup-social-platform",
    title: "Social platform (TieUp)",
    category: "Free time",
    duration: "Apr 2021 - Aug 2021 (second year of high school)",
    visibility: "public",
    featured: false,
    contribution:
      "Registered the company and built an early prototype for a social platform focused on physical meetups after the COVID lockdowns.",
    context:
      "Started building a social platform to facilitate physical meetups, such as social training and events, as the COVID lockdown was coming to an end. I registered the company, built an early prototype, and spoke with mentors, but soon realized I did not yet have the software skills needed to build it.\n\nThat knowledge gap motivated me to start programming. I began with Harvard's online CS50: Introduction to Computer Science course and changed subjects at school to pursue this direction.",
    methods: [
      "Company registration",
      "grant applications",
      "prototyping",
      "mentor outreach",
      "early-stage product development",
    ],
    cover: {
      kind: "image",
      src: "/media/tieup-first-sketch.png",
      alt: "Early hand-drawn TieUp login and sign-up interface",
    },
    media: [],
    links: [
      {
        label: "Prototype",
        href: "https://marvelapp.com/prototype/14aj7hae/screen/78212187",
      },
    ],
  },
  {
    slug: "sundvolden-hotel-project",
    title: "Sundvolden Hotel project",
    category: "Draft",
    duration: "Started at age 13",
    visibility: "draft",
    featured: false,
    context:
      "I started working at Sundvolden Hotel when I was 13. The rest of this story needs Gard's approval before publication.",
    methods: [],
    cover: {
      kind: "graphic",
      label: "Draft",
      detail: "Sundvolden Hotel project",
    },
    media: [],
  },
];

export const publicProjects = allProjects.filter(
  (project) => project.visibility === "public",
);

export const featuredProjects = publicProjects.filter(
  (project) => project.featured,
);

export function getPublicProject(slug: string) {
  return publicProjects.find((project) => project.slug === slug);
}

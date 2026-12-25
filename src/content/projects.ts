export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  stack: string[];
  /** Idea that was not built: the stack is labelled as proposed technologies. */
  proposed?: boolean;
  role?: string;
  context: string;
  links: ProjectLink[];
  /** Plain line under the links, e.g. why there is no demo. */
  linksNote?: string;
  /** Real project images go in /public/projects/<slug>/. Until then a labeled placeholder is shown. */
  /** Shown uncropped (object-contain); `background` fills any space around it and should match the image's edges. */
  /** `cover` fills the frame instead, for an image made at the card's 2:1 shape: the border otherwise leaves 1px side bars. */
  image?: { src: string; alt: string; background?: string; cover?: boolean };
  featured?: boolean;
  /** Spans both columns of the project grid, with no cover image: the gallery shows the images. */
  wide?: boolean;
  metrics?: { value: string; label: string; detail?: string }[];
  metricsNote?: string;
  /** Rows of images shown on the card, each with a short heading. */
  galleries?: ProjectGallery[];
};

export type ProjectFigure = {
  /** Path under /public. width/height are the file's intrinsic size, so it is never stretched or cropped. */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Names the figure in its "View full size" link, e.g. "pH trend chart". */
  name: string;
};

export type ProjectGallery = {
  title: string;
  /** Columns on desktop; tablets show two and phones one. */
  columns: 2 | 3 | 5;
  /** Show every image in the same square frame filled with this colour (match the images' edges), uncropped. */
  frame?: string;
  /** Show every image in an equal 3:2 tile, centre-cropped; "View full size" still opens the whole file. */
  crop?: boolean;
  figures: ProjectFigure[];
};

// Every claim below comes from the project's own documentation or repository.
export const projects: Project[] = [
  {
    slug: "verde",
    title: "VERDE",
    subtitle:
      "IoT-Based Hydroponics System with Sensor–Vision Fusion for Plant Health Monitoring and Nutrient Management",
    category: "Thesis · AI / IoT",
    summary:
      "A hydroponic monitoring and control system for prototype-scale lettuce cultivation. A Random Forest classifier assesses water quality from pH, EC, temperature and turbidity. YOLOv8 models detect plant condition and pest presence and assess harvest readiness, and a sensor–vision fusion engine combines the water-quality and vision results. It includes a locally hosted web dashboard, a companion mobile app, GSM SMS alerts, and Full and Semi-Automation modes.",
    stack: ["Python", "YOLOv8", "PyTorch", "Random Forest", "Raspberry Pi", "Sensors", "GSM"],
    role: "Collected, annotated and augmented lettuce images, trained the YOLOv8 model, and built the block diagram and schematic",
    context: "Undergraduate thesis · team of 4",
    links: [],
    featured: true,
    image: {
      src: "/projects/verde/verde-dashboard.png",
      alt: "VERDE web dashboard showing live pH, EC, turbidity, water temperature and humidity readings, each marked Optimal, with Semi-Automation mode active.",
      background: "#f7faf6",
    },
    metrics: [
      { value: "96.67%", label: "Plant-condition mAP@0.5" },
      { value: "100%", label: "Water-quality classifier accuracy" },
      { value: "4.9 s", label: "Maximum response latency" },
      {
        value: "20 / 20",
        label: "Verified combinations",
        detail:
          "Sensor-vision fusion engine: expected confidence level in 20 of 20 tested combinations (thesis-reported, prototype testing)",
      },
    ],
    metricsNote:
      "Thesis-reported results from prototype-scale testing with Butterhead and Looseleaf lettuce. mAP@0.5 covers the Healthy, Yellowing and Wilting classes on 200 test images, some showing plants also present in training data. Water-quality accuracy covers 30 readings labeled by threshold rules. Latency is the slowest of 30 timed trials. These are not production or externally validated figures.",
    galleries: [
      {
        title: "Hardware",
        columns: 3,
        figures: [
          {
            src: "/projects/verde/verde-hardware-prototype.jpg",
            width: 900,
            height: 1200,
            name: "prototype photo",
            alt: "The VERDE prototype: a metal shelving rack holding a hydroponic grow channel with lettuce under a light, an enclosure box on the top shelf, and a reservoir and nutrient bottles on the bottom shelf.",
            caption: "The VERDE prototype.",
          },
          {
            src: "/projects/verde/verde-hardware-sensor-box.jpg",
            width: 900,
            height: 1200,
            name: "sensor enclosure photo",
            alt: "Open waterproof box beside the grow channel holding the water quality sensor circuit boards, wired with jumper cables.",
            caption: "Water quality sensor enclosure (open).",
          },
          {
            src: "/projects/verde/verde-hardware-pump-box.jpg",
            width: 900,
            height: 1200,
            name: "pump enclosure photo",
            alt: "Open waterproof box holding the relay modules, peristaltic dosing pumps, a power adapter and wiring.",
            caption: "Pump enclosure (open): relays, dosing pumps and power.",
          },
        ],
      },
      {
        title: "Computer vision and web dashboard",
        columns: 2,
        frame: "#f7faf6",
        figures: [
          {
            src: "/projects/verde/verde-app-plant-monitoring.jpg",
            width: 1080,
            height: 1302,
            name: "mobile app screenshot",
            alt: "Top-down camera view of eight lettuce positions, P1 to P8, with green detection boxes on most plants and a red box on a wilting plant held up by hand.",
            caption: "Mobile app, Plant Monitoring screen: detection boxes from the latest two-stage YOLO analysis, shown as an experimental overlay.",
          },
          {
            src: "/projects/verde/verde-dashboard.png",
            name: "web dashboard screenshot",
            width: 972,
            height: 790,
            alt: "VERDE web dashboard showing live pH, EC, turbidity, water temperature and humidity readings, each marked Optimal, with Semi-Automation mode active and a Random Forest water-quality result of Optimal.",
            caption:
              "Web dashboard in Semi-Automation mode with a safety override notice active, showing live sensor readings and the Random Forest water-quality result.",
          },
        ],
      },
      {
        title: "Readings",
        columns: 5,
        figures: [
          {
            src: "/projects/verde/verde-trend-ph.jpg",
            width: 600,
            height: 550,
            name: "pH trend chart",
            alt: "pH trend chart, 80 samples from 12:04 AM to 6:37 AM. Readings vary early, spike once, then stay level; the current value is about 6.32.",
            caption: "pH: 80 samples.",
          },
          {
            src: "/projects/verde/verde-trend-ec.jpg",
            width: 600,
            height: 550,
            name: "EC trend chart",
            alt: "EC trend chart, 80 samples from 12:04 AM to 6:37 AM. A raised plateau and a brief dip early on, then a level reading; the current value is about 1.55 mS/cm.",
            caption: "EC (electrical conductivity): 80 samples.",
          },
          {
            src: "/projects/verde/verde-trend-turbidity.jpg",
            width: 600,
            height: 554,
            name: "turbidity trend chart",
            alt: "Turbidity trend chart, 80 samples from 12:04 AM to 6:37 AM. Early spikes and a raised plateau, then a low, level reading; the current value is about 1.59 NTU.",
            caption: "Turbidity: 80 samples.",
          },
          {
            src: "/projects/verde/verde-trend-water-temperature.jpg",
            width: 600,
            height: 562,
            name: "water temperature trend chart",
            alt: "Water temperature trend chart, 72 samples from 12:04 AM to 6:37 AM. It rises early, then declines slowly; the current value is 23.812 °C.",
            caption: "Water temperature: 72 samples.",
          },
          {
            src: "/projects/verde/verde-trend-humidity.jpg",
            width: 600,
            height: 551,
            name: "humidity trend chart",
            alt: "Ambient humidity trend chart, 74 samples from 12:04 AM to 6:34 AM. It climbs to a peak, then falls and levels off; the current value is 36%.",
            caption: "Ambient humidity: 74 samples.",
          },
        ],
      },
    ],
  },
  {
    slug: "budget-tracker",
    title: "Budget Tracker",
    subtitle: "Personal money tracker for web and Android",
    category: "Full-Stack Web and Android",
    summary:
      "A private, single-user money tracker. A React website with an Android app built around it records spending and cash received, shows a three-month balance outlook from recurring and one-time plans, and reads receipt photos through a server function. Nothing is saved until the receipt reading has been checked and Save is tapped.",
    stack: ["React", "Vite", "TypeScript", "Supabase", "Capacitor", "Android"],
    role: "Decided what the app does and how it looks, and tested it on my phone, including receipt scanning on 20 real receipts.",
    context: "Personal project",
    links: [{ label: "GitHub", href: "https://github.com/jbpantalla/budget-tracker" }],
    linksNote: "No public demo: private app with a sign-in. Screenshots use sample data.",
    wide: true,
    galleries: [
      {
        title: "Screens (sample data)",
        columns: 2,
        frame: "#000000",
        figures: [
          {
            src: "/projects/budget-tracker/budget-home.png",
            width: 1280,
            height: 1113,
            name: "home screenshot",
            alt: "Budget Tracker home screen showing a balance ring, spending by category and recent entries, using sample data",
            caption: "Home: balance and spending by category. Sample data.",
          },
          {
            src: "/projects/budget-tracker/budget-outlook.png",
            width: 1280,
            height: 1156,
            name: "outlook screenshot",
            alt: "Budget Tracker outlook screen with a balance chart, monthly table and a below-zero warning, using sample data",
            caption: "Outlook: three-month balance forecast with lowest balance. Sample data.",
          },
          {
            src: "/projects/budget-tracker/budget-plans.png",
            width: 1280,
            height: 800,
            name: "plans screenshot",
            alt: "Budget Tracker plans screen listing recurring and one-time items, using sample data",
            caption: "Plans: recurring and one-time items. Sample data.",
          },
          {
            src: "/projects/budget-tracker/budget-receipt-check.png",
            width: 1280,
            height: 1128,
            name: "receipt check screenshot",
            alt: "Budget Tracker receipt check screen showing a made-up receipt beside the fields read from it, using sample data",
            caption: "Check the receipt: reading shown beside a made-up receipt. Sample data.",
          },
        ],
      },
    ],
  },
  {
    slug: "campus-lost-and-found",
    title: "Campus Lost and Found",
    subtitle: "Management System",
    category: "Full-Stack Web",
    summary:
      "A web platform where campus users report lost and found items, search reports and file claims. A REST API handles JWT authentication and role-based access, and administrators manually confirm matches and review claims.",
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL"],
    role: "Designed the 5-table PostgreSQL schema, built the 25+ endpoint REST API with JWT and role-based access, and built the admin dashboard",
    context: "Software Design course project · team of 7",
    links: [
      { label: "Live site (sign-in required)", href: "https://campus-lost-and-found-frontend-snowy.vercel.app/" },
      { label: "GitHub", href: "https://github.com/jbpantalla/campus-lost-and-found" },
    ],
    image: {
      src: "/projects/campus-lost-and-found/campus-admin-dashboard.png",
      alt: "Campus Lost and Found admin dashboard with sample demo data: summary cards, a pending claim with Approve and Reject buttons, and a found-item intake table.",
      background: "#f1f5f9",
    },
  },
  {
    slug: "water-quality-control",
    title: "Water Quality Control System",
    subtitle: "Embedded pH and TDS control design for domestic RO units",
    category: "Embedded Systems",
    summary:
      "A laboratory-scale prototype designed to monitor water pH and TDS with an Arduino Uno and switch filtration pumps through relays when readings pass set thresholds, with LED indicators and an I2C LCD for status.",
    stack: ["Arduino Uno", "pH Sensor", "TDS Sensor", "Relay Control", "I2C LCD"],
    role: "Designed the block diagram and circuit schematic, then wired the prototype",
    context: "Laboratory-scale prototype · team of 4",
    links: [],
    image: {
      src: "/projects/water-quality-control/water-control-flow.svg",
      alt: "Designed control flow in three stages: 01 Sense, pH and TDS sensors; 02 Control, an Arduino Uno, with status on an I2C LCD and LEDs; 03 Actuate, relay-switched RO and alkaline filtration pumps. A return path from stage 03 to stage 01 is designed to recirculate treated water to be rechecked.",
      background: "#0f1418",
    },
    galleries: [
      {
        title: "Hardware prototype",
        columns: 3,
        crop: true,
        figures: [
          {
            src: "/projects/water-quality-control/water-prototype-wiring.jpg",
            width: 1200,
            height: 900,
            name: "control board wiring photo",
            alt: "Top view of the control board: an Arduino Uno, two relay modules, a TDS meter board, a sensor board with a BNC connector and a small perfboard, joined by many jumper wires, with white tubing running past.",
            caption: "Control board wiring, top view.",
          },
          {
            src: "/projects/water-quality-control/water-prototype-assembled.jpg",
            width: 1200,
            height: 662,
            name: "assembled prototype photo",
            alt: "The assembled prototype on a workbench: a clear acrylic case holding the electronics, with lit indicator LEDs and a blue LCD, white tubing looped over it, and a water container on each side.",
            caption: "Assembled prototype with two water containers.",
          },
          {
            src: "/projects/water-quality-control/water-prototype-container.jpg",
            width: 1200,
            height: 683,
            name: "prototype with large container photo",
            alt: "A large translucent water container in front of the acrylic electronics case, with white tubing and a black cable running into it.",
            caption: "Prototype with the large water container.",
          },
        ],
      },
    ],
  },
  {
    slug: "heras-shield",
    title: "Hera's Shield",
    subtitle: "Smart-straw IoT safety concept",
    category: "IoT · Concept",
    summary:
      "A proposed smart-straw design intended to flag unusual changes in drink chemistry that may indicate tampering. The design pairs pH and TDS sensors with an ESP32 that would trigger discreet vibration and LED alerts, and a companion app with GPS SOS, location sharing and emergency-contact alerts. It was not built or validated and cannot identify specific substances.",
    stack: ["ESP32", "pH Sensor", "TDS Sensor", "Mobile App Concept"],
    proposed: true,
    role: "Worked on hardware and sensor design and documentation, and 3D modeled the straw",
    context: "Top 8 · Alertong Arduino Hackathon 2025 · team of 4",
    links: [],
    image: {
      src: "/projects/heras-shield/heras-straw-render-side.jpg",
      alt: "3D render of a black straw bent near one end, with a light grey cylindrical housing fitted around its longer section, on an orange-brown background.",
      background: "linear-gradient(to bottom, #916502, #95690a) left / 50% 100% no-repeat, linear-gradient(to bottom, #c1924c, #b6873f, #b08036, #a9792d, #a57628) right / 50% 100% no-repeat",
    },
  },
  {
    slug: "ethically-me",
    title: "Ethically Me",
    subtitle: "Digital Ethics Journal",
    category: "Web · Interactive",
    summary:
      "A digital ethics journal built as one self-contained web page shaped like a leather-bound book. Readers turn pages with buttons, arrow keys or swipes, search the text and link directly to a page. It uses no external files or libraries, and includes ARIA labels and a reduced-motion mode.",
    stack: ["HTML", "CSS", "JavaScript"],
    role: "Built the HTML, CSS, and JavaScript front end.",
    context: "Ethics course · Individual project",
    links: [
      { label: "Open the live journal", href: "https://digital-ethics-journal.vercel.app/" },
      { label: "GitHub", href: "https://github.com/jbpantalla/digital-ethics-journal" },
    ],
    image: {
      src: "/projects/ethically-me/ethics-card.jpg",
      alt: "Closed cover of the Ethically Me digital journal, styled as a dark brown leather book with gold ornaments, against a pale sky and water.",
      background: "#24160f",
      cover: true,
    },
  },
];

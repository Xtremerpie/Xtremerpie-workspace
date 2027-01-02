import { DownloadOption, DownloadsCollection } from "@/lib/downloads";

export interface Feature {
  title: string;
  description: string;
  iconName: string;
  highlight?: boolean;
}

export interface Screenshot {
  url: string;
  caption: string;
  isCover?: boolean;
}

export interface InstallationStep {
  step: number;
  title: string;
  description: string;
  warning?: string;
  tip?: string;
}

export interface SystemRequirements {
  os: string;
  processor: string;
  ram: string;
  storage: string;
  architecture: string;
  additional?: string[];
}

export interface ReleaseNote {
  version: string;
  date: string;
  isLatest?: boolean;
  highlight?: string;
  changes: string[];
  fixes?: string[];
  knownIssues?: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AppData {
  id: string;
  name: string;
  tagline: string;
  version: string;
  status: "available" | "development" | "coming_soon";
  category: "Windows Applications" | "AI Tools" | "Productivity" | "Developer Tools" | "Experimental Projects";
  description: string;
  longDescription: string;
  problemSolved: string;
  whoIsItFor: string;
  logo: string;
  platform: string;
  fileSize?: string;
  releaseDate: string;
  featured?: boolean;
  githubUrl?: string;
  license?: string;
  downloads: DownloadsCollection;
  features: Feature[];
  screenshots: Screenshot[];
  installation: InstallationStep[];
  requirements: SystemRequirements;
  releases: ReleaseNote[];
  faq: FAQItem[];
}

export const apps: AppData[] = [
  {
    id: "xtreme-ai-browser",
    name: "Xtreme AI Browser",
    tagline: "AI-Powered Next-Generation Desktop Browser",
    version: "0.9.0",
    status: "available",
    category: "AI Tools",
    description: "Xtreme AI Browser v0.9.0 brings a refreshed browsing experience with Rafail AI, multi-profile workflows, premium themes, improved media and document handling, and smarter tab management.",
    longDescription:
      "Xtreme AI Browser is a Windows desktop browser built around a focused browsing workflow and Rafail AI assistance. Version 0.9.0 introduces a refreshed interface, premium theme direction, configurable motion, improved tab and drag-and-drop workflows, integrated media and document viewing, profile and account improvements, downloads, and website-app installation support. Feature availability depends on the included build and supported system capabilities.",
    problemSolved:
      "Standard web browsers consume gigabytes of memory, track user activities relentlessly, and isolate AI into disjointed chat tabs. Xtreme AI Browser brings local AI assistance directly to the DOM and user viewport while enforcing strict zero-telemetry identity boundaries between your tasks.",
    whoIsItFor:
      "Developers, researchers, and privacy-conscious users seeking an AI-integrated browser with local sandboxing, multiple isolated profiles, and direct desktop automation.",
    logo: "/images/apps/xtreme-browser.svg",
    platform: "Windows 10 / 11 (64-bit)",
    fileSize: "See Google Drive file details",
    releaseDate: "2027-01-02",
    featured: true,
    githubUrl: "https://github.com/Xtremerpie",
    downloads: {
      windowsInstaller: {
        label: "Download Xtreme AI Browser v0.9.0 (Windows .exe)",
        url: "https://drive.google.com/uc?export=download&id=19S7Iq8qjcLJE8X5C9G_Y3nh2JAgItX64",
        fileSize: "See Google Drive file details",
        format: "exe",
        platform: "windows",
        isPrimary: true,
      },
    },
    features: [
      {
        title: "Rafail AI In-Browser Copilot",
        description: "Summarize research papers, explain complex web documentation, extract structured data, and translate in real-time.",
        iconName: "Bot",
        highlight: true,
      },
      {
        title: "Multi-Identity Sandboxing",
        description: "Run multiple isolated browser instances simultaneously with distinct cookies, session data, and proxy configurations.",
        iconName: "Shield",
        highlight: true,
      },
      {
        title: "Privacy Shield & Zero Telemetry",
        description: "Aggressive tracker blocking, fingerprinting protection, and zero background analytics to protect your digital sovereignty.",
        iconName: "Lock",
      },
      {
        title: "Integrated Developer Toolkit",
        description: "Built-in network inspection, quick script injector, and DOM telemetry designed for rapid web inspection.",
        iconName: "Code2",
      },
      {
        title: "Low Memory Architecture",
        description: "Aggressively sleeps inactive background tabs to maintain peak system responsiveness and reduce RAM spikes.",
        iconName: "Cpu",
      },
      {
        title: "Futuristic Dark UI",
        description: "Custom-crafted interface styled in graphite, gold, and crimson with keyboard-driven commands and quick-switcher palette.",
        iconName: "Layers",
      },
    ],
    screenshots: [
      {
        url: "/images/screenshots/browser-main.svg",
        caption: "Main browser window with Rafail AI sidebar assistant and quick-launch bookmarks.",
        isCover: true,
      },
      {
        url: "/images/screenshots/browser-profiles.svg",
        caption: "Identity manager displaying multi-profile sandboxes and custom proxy toggles.",
      },
    ],
    installation: [
      {
        step: 1,
        title: "Download the Official Installer",
        description: "Click the primary Windows Installer button above to download the latest setup executable.",
        tip: "Save the installer to your Downloads folder or Desktop for easy access.",
      },
      {
        step: 2,
        title: "Run the Installer Executable",
        description: "Double-click the downloaded setup file to begin the installation procedure.",
        warning: "Because this is an independent developer build, Windows Defender SmartScreen may display 'Windows protected your PC'. Click 'More info' and then select 'Run anyway'.",
      },
      {
        step: 3,
        title: "Select Installation Preferences",
        description: "Choose your preferred destination folder and whether to create a desktop shortcut and taskbar pin.",
      },
      {
        step: 4,
        title: "Complete Setup & Launch",
        description: "Click Finish to complete installation. Xtreme AI Browser will automatically launch and initiate your initial configuration.",
      },
      {
        step: 5,
        title: "Initial Configuration",
        description: "Configure your initial profile name, default search engine, and toggle Rafail AI sidebar options in Settings.",
      },
    ],
    requirements: {
      os: "Windows 10 / Windows 11",
      processor: "64-bit Dual Core 2.0 GHz or higher",
      ram: "4 GB minimum (8 GB recommended for heavy tab multitasking)",
      storage: "300 MB free hard drive space",
      architecture: "x64 (64-bit Intel/AMD)",
      additional: ["Internet connection for Rafail AI features", "Microsoft Visual C++ Redistributable (included in installer)"],
    },
    releases: [
      {
        version: "0.9.0",
        date: "2027-01-02",
        isLatest: true,
        highlight: "Major browser upgrade focused on a premium interface, smoother workflows, media/document viewing, profiles and Rafail AI.",
        changes: [
          "Refreshed browser experience with premium themes, animated tab/window transitions and an Xtreme-branded startup experience.",
          "Improved top tab-strip workflow, tab management and drag-and-drop handling for links and local files.",
          "Expanded integrated viewing for supported video, PDF, image and document formats.",
          "Improved profile and Google account workflows, downloads and website-app installation.",
          "Continued Rafail AI and performance improvements for everyday browsing and productivity.",
        ],
        fixes: [
          "Addressed tab drop behaviour so dropped links and files can open separately without unexpectedly replacing an existing tab.",
          "Improved settings layout and browser UI stability across supported window sizes.",
          "Improved handling and error feedback for supported media and document formats.",
        ],
        knownIssues: [
          "Media codec support depends on the packaged Chromium/Electron runtime and the codec used by the file.",
          "Google sign-in and website installation can depend on provider configuration and website support.",
        ],
      },
      {
        version: "0.6.0",
        date: "2026-06-17",
        highlight: "Rafail AI 2.0 sidebar integration, enhanced multi-profile sandboxing, and reduced memory footprint.",
        changes: [
          "Introduced real-time AI contextual sidebar with page summarization.",
          "Implemented isolated profile compartments with unique storage states.",
          "Overhauled tab suspension engine to free up to 45% RAM when idle.",
          "Added custom theme controls with gold/crimson accent schemes.",
        ],
        fixes: [
          "Fixed session restore bug when reopening closed windows.",
          "Resolved GPU acceleration flickering on select NVIDIA cards.",
        ],
        knownIssues: [
          "Extension store synchronization is currently in progress for a future update.",
        ],
      },
      {
        version: "0.5.2",
        date: "2026-08-30",
        highlight: "Stability improvements, enhanced tracker shielding, and quick command palette.",
        changes: [
          "Added Ctrl+K Command Palette for instant navigation and tool toggles.",
          "Integrated advanced Privacy Shield ruleset.",
        ],
        fixes: [
          "Fixed cookie isolation between incognito and main workspaces.",
        ],
      },
    ],
    faq: [
      {
        question: "Why does Windows SmartScreen show an unrecognized app warning?",
        answer: "Xtreme AI Browser is an independently developed open project. Commercial code-signing certificates cost hundreds of dollars per year. To proceed, click 'More info' and then 'Run anyway'. The application is safe, contains zero spyware, and never collects telemetry.",
      },
      {
        question: "Can I use Chrome extensions with Xtreme AI Browser?",
        answer: "Xtreme AI Browser is built on a Chromium-compatible foundation. Manual CRX extension loading is supported in Developer Mode, with full one-click extension store integration planned for v0.8.0.",
      },
      {
        question: "Does Rafail AI send my personal browsing data to remote servers?",
        answer: "No. Rafail AI only processes data when you explicitly ask it to analyze or summarize a page. In default mode, no browsing history, credentials, or personal queries are ever stored or uploaded.",
      },
      {
        question: "How do I update to the newest version?",
        answer: "Simply download the latest installer from this App Hub and run it over your current installation. Your profiles, bookmarks, and settings will remain completely intact.",
      },
    ],
  },
  {
    id: "awaken",
    name: "Awaken",
    tagline: "Customizable Hourly Wake-Up, Alert & Focus Application",
    version: "1.0.0",
    status: "available",
    category: "Productivity",
    description: "A customizable hourly wake-up and alert application for Windows with user-selected media and low-footprint background alerts.",
    longDescription:
      "Awaken is an intuitive, lightweight desktop utility created to solve time blindness, eye strain, and physical fatigue during long programming and computer sessions. It quietly sits in your Windows system tray and triggers customizable hourly audio chimes, voice reminders, or custom media files to remind you to stretch, hydrate, and maintain physical alignment without disrupting your flow.",
    problemSolved:
      "Developers and professionals routinely sit for 6+ hours without moving, leading to severe fatigue, back pain, and burnout. Generic alarms are jarring and intrusive, while simple timers lack flexibility. Awaken provides elegant, customizable, ambient hourly reminders tailored specifically for focused desk workers.",
    whoIsItFor:
      "Programmers, designers, gamers, students, and desk workers who need structured, non-intrusive reminders to stay hydrated, active, and focused throughout the day.",
    logo: "/images/apps/awaken.svg",
    platform: "Windows 10 / 11 (64-bit)",
    fileSize: "24.5 MB",
    releaseDate: "2026-09-12",
    featured: true,
    githubUrl: "https://github.com/Xtremerpie",
    downloads: {
      windowsInstaller: {
        label: "Windows Download (.exe)",
        url: "https://drive.google.com/file/d/1jNNIWfWup1qVC9fG2QgtwkvEpg9KI12z/view?usp=drive_link",
        fileSize: "21.5 MB",
        checksum: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        format: "exe",
        platform: "windows",
        isPrimary: true,
      },
      portable: {
        label: "Portable Standalone",
        url: "https://drive.google.com/file/d/1jNNIWfWup1qVC9fG2QgtwkvEpg9KI12z/view?usp=drive_link",
        fileSize: "21.5 MB",
        format: "portable",
        platform: "windows",
      },
    },
    features: [
      {
        title: "Customizable Hourly Reminders",
        description: "Choose gentle audio chimes, soothing tone sequences, spoken time announcements, or load your custom audio track.",
        iconName: "Bell",
        highlight: true,
      },
      {
        title: "User-Selected Media Integration",
        description: "Easily load any MP3, WAV, or audio cue from your local drive to personalize your wake-up cues.",
        iconName: "Music",
        highlight: true,
      },
      {
        title: "Silent Tray Minimization",
        description: "Runs seamlessly in the Windows notification area with near-zero memory footprint (< 25 MB RAM).",
        iconName: "Minimize2",
      },
      {
        title: "Focus & Gaming DND Mode",
        description: "Automatically or manually pause notifications during full-screen applications, video games, or video calls.",
        iconName: "Moon",
      },
      {
        title: "Modern Dark Dashboard",
        description: "Sleek graphite interface with countdown clocks, visual sound previews, and instant toggle switches.",
        iconName: "Clock",
      },
      {
        title: "Startup & Auto-Resume",
        description: "Optionally launch on Windows boot and quietly resume your preset schedules without manual setup.",
        iconName: "Power",
      },
    ],
    screenshots: [
      {
        url: "/images/screenshots/awaken-main.svg",
        caption: "Main timer dashboard with hourly chime toggles, time display, and audio cue selector.",
        isCover: true,
      },
    ],
    installation: [
      {
        step: 1,
        title: "Download Awaken Setup",
        description: "Download the Windows Setup (.exe) or Portable Standalone executable using the buttons above.",
      },
      {
        step: 2,
        title: "Run the Installer",
        description: "Run 'Awaken-Setup-1.0.0.exe'. If prompted by Windows SmartScreen, click 'More info' and select 'Run anyway'.",
      },
      {
        step: 3,
        title: "Configure Media & Alerts",
        description: "Launch Awaken from your Desktop or Start menu. Select your favorite chime or browse your computer for a custom MP3/WAV file.",
      },
      {
        step: 4,
        title: "Enable System Tray Mode",
        description: "Click the minimize button to send Awaken to the background tray. It will keep time silently until your next interval.",
      },
    ],
    requirements: {
      os: "Windows 10 / Windows 11 (64-bit)",
      processor: "1.0 GHz or higher",
      ram: "2 GB RAM",
      storage: "60 MB free disk space",
      architecture: "x64",
      additional: ["Audio output device (speakers or headphones)"],
    },
    releases: [
      {
        version: "1.0.0",
        date: "2026-09-12",
        isLatest: true,
        highlight: "Official stable release with custom media playback and tray minimization.",
        changes: [
          "Initial public release of Awaken for Windows.",
          "Custom MP3 / WAV audio file loader.",
          "System tray minimization with right-click quick controls.",
          "DND schedule rules for nighttime and deep work blocks.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I use my own custom audio files for the alerts?",
        answer: "Yes! Awaken supports standard .mp3, .wav, and .ogg audio formats. You can browse and select any audio file from your computer.",
      },
      {
        question: "Does Awaken consume high battery or CPU?",
        answer: "No. Awaken is engineered with event-driven timers that use less than 0.1% CPU and approximately 20 MB of RAM while minimized to the tray.",
      },
    ],
  },
  {
    id: "raphael-ai",
    name: "RAPHAEL AI",
    tagline: "One Analytical AI Engine. Two Connected Desktop Interfaces.",
    version: "0.1.0-dev",
    status: "available",
    category: "AI Tools",
    description: "A Windows desktop AI workstation combining a full assistant application, a lightweight floating companion, and one shared memory-aware engine.",
    longDescription:
      "RAPHAEL AI is an analytical personal AI workstation built around one shared engine and two connected interfaces: a full resizable desktop application and a lightweight floating companion with a system-tray Quick Panel. Both interfaces share conversations, settings, persistent memory, reminders, skills, MCP connections, and permissions. RAPHAEL is an original assistant persona inspired by calm, analytical AI archetypes; it is powered by the AI provider, model, and tools the user configures and is not genuinely conscious or independently sentient.",
    problemSolved:
      "AI assistants are often fragmented across browser tabs, separate desktop utilities, and disconnected memory stores. RAPHAEL AI brings the full assistant workspace and quick-access companion together while keeping their engine, conversations, memory, and permissions synchronized.",
    whoIsItFor:
      "Windows users, students, developers, and power users who want a configurable AI workspace with persistent context, optional voice, visual assistance, reminders, and permission-gated desktop tools.",
    logo: "/images/apps/raphael-ai.svg",
    platform: "Windows 11 (64-bit)",
    fileSize: "50.6",
    releaseDate: "2026-12-19",
    featured: true,
    license: "AGPL-3.0",
    downloads: {
      // Add the public Google Drive share URL after the signed Windows release is built.
      // Then change status to "available" when the installer has been tested.
      windowsInstaller: {
        label: "RAPHAEL AI Setup (.exe)",
        url: "https://drive.google.com/file/d/1dSX5E-j6lCPIXj5gldcgJatMJVZpPTd7/view?usp=drive_link",
        fileSize: "50.6",
        format: "exe",
        platform: "windows",
        isPrimary: true,
      },
      portable: {
        label: "Portable Edition (.zip)",
        url: "https://drive.google.com/file/d/1TZkweJfCdV4XtUqpvXwV24sLbact5vPz/view?usp=drive_link",
        fileSize: "21.5",
        format: "zip",
        platform: "windows",
      },
    },
    features: [
      {
        title: "Full Desktop AI Application",
        description: "A standalone resizable workspace with Home, AI Chat, Conversations, Memory, Reminders, Voice, Skills & Tools, Providers & Models, Permissions, Settings, and About.",
        iconName: "Layers",
        highlight: true,
      },
      {
        title: "Floating Desktop Companion",
        description: "An always-accessible lightweight overlay with the RAPHAEL geometric core, eight preserved animated companion looks, and a compact system-tray Quick Panel.",
        iconName: "Sparkles",
        highlight: true,
      },
      {
        title: "One Shared Engine & Memory",
        description: "The full application and companion use the same Node.js sidecar and share settings, conversations, memory, reminders, skills, MCP connections, and permissions.",
        iconName: "Network",
        highlight: true,
      },
      {
        title: "Multi-Provider AI",
        description: "Connect supported Claude, ChatGPT/OpenAI, Gemini, OpenRouter, DeepSeek, Groq, xAI, Ollama, LM Studio, or compatible providers. Credentials and provider access are configured by the user.",
        iconName: "Bot",
      },
      {
        title: "Persistent Memory & Routines",
        description: "Store useful facts and commitments, manage conversation history, create repeating reminders, schedule background jobs, and use focus blocks or briefings.",
        iconName: "Clock",
      },
      {
        title: "Screen & Visual Assistance",
        description: "Optional screen awareness, area capture, window reading, OCR, visual walkthroughs, diagrams, charts, timelines, and interactive learning visuals.",
        iconName: "Eye",
      },
      {
        title: "Optional Voice",
        description: "Text-first by default, with optional Fish Audio, Gemini TTS, VoiceStudio output, and Parakeet speech recognition.",
        iconName: "Music",
      },
      {
        title: "Permission-Gated Tools & MCP",
        description: "File and command actions sit behind explicit safety permissions; learned SKILL.md workflows and MCP integrations require user configuration and approval.",
        iconName: "Shield",
      },
      {
        title: "Automatic Low-Resource Mode",
        description: "Auto-enabled on systems with 5.5 GB RAM or less: reduces decorative work, lowers cursor polling, lazy-loads the full window, and prefers cloud AI providers.",
        iconName: "Cpu",
      },
      {
        title: "Privacy & Local Data Control",
        description: "No developer telemetry is declared. RAPHAEL data lives in the user's application data folder with non-destructive migration from legacy Roamies data locations.",
        iconName: "Lock",
      },
    ],
    screenshots: [
      {
        url: "/images/screenshots/raphael-ai-overview.svg",
        caption: "Concept artwork illustrating the full desktop workspace and floating companion connected to one shared engine; this is not a live application screenshot.",
        isCover: true,
      },
    ],
    installation: [
      {
        step: 1,
        title: "Windows Release Build in Preparation",
        description: "The source, sidecar assets, and frontend have been prepared. The native Windows installer and portable archive still need a successful cloud build and installation test.",
        warning: "Do not treat this development listing as a published or verified installer. Download buttons will be enabled only after the release files are uploaded and the status is changed to available.",
      },
      {
        step: 2,
        title: "Connect the Release Downloads",
        description: "After the Windows build is verified, upload RAPHAEL-AI-Setup.exe and RAPHAEL-AI-Portable-win-x64.zip to Google Drive. Paste each share URL into the matching downloads entry in src/data/apps.ts.",
        tip: "Set the Drive files to Anyone with the link can view. Do not publish API keys, personal data, or development files.",
      },
      {
        step: 3,
        title: "Install RAPHAEL AI",
        description: "When the tested release is available, download the Windows installer, run setup, and follow the installation wizard. The portable edition can be extracted and launched from its folder.",
      },
      {
        step: 4,
        title: "Configure an AI Provider",
        description: "On first launch, sign in or configure a supported AI provider and model. RAPHAEL AI does not include paid provider access or API credentials.",
      },
      {
        step: 5,
        title: "Review Permissions & Privacy",
        description: "Choose whether to enable optional voice, screen awareness, file and command tools, skills, and MCP connections. Keep permissions disabled unless you need the corresponding capability.",
      },
    ],
    requirements: {
      os: "Windows 11 (64-bit)",
      processor: "64-bit dual-core processor; Intel Celeron J3355-class hardware is within the project's low-resource target",
      ram: "4 GB minimum target; 8 GB or more recommended",
      storage: "Final installer size and storage requirement pending the verified release build",
      architecture: "x64 (64-bit Intel/AMD)",
      additional: [
        "Internet connection and a user-configured AI provider for cloud AI features",
        "Local Ollama/LM Studio models are optional and may be slow on low-end CPUs",
        "The optional Parakeet speech model is approximately 670 MB and is off by default",
      ],
    },
    releases: [
      {
        version: "0.1.0-dev",
        date: "2026-12-19",
        isLatest: true,
        highlight: "Unified desktop application and floating companion prepared for the first Windows release build.",
        changes: [
          "Added the RAPHAEL AI identity and shared-engine desktop architecture.",
          "Prepared persistent memory, reminders, conversations, provider configuration, voice, visual assistance, skills, and permission-gated tools.",
          "Prepared Windows frontend assets, sidecar bundles, Node.js runtime, and ONNX Runtime assets.",
          "Added a Windows cloud-build workflow and release packaging automation.",
        ],
        knownIssues: [
          "The Windows installer and portable archive have not yet been built and runtime-verified.",
          "An AI provider or API/OAuth configuration is required for connected AI features.",
        ],
      },
    ],
    faq: [
      {
        question: "Is RAPHAEL AI genuinely conscious or independently intelligent?",
        answer: "No. RAPHAEL AI is an original assistant persona and software environment. Its responses and capabilities depend on the AI provider, model, and tools configured by the user.",
      },
      {
        question: "Does RAPHAEL AI include an AI model or API access?",
        answer: "No paid provider access or API keys are bundled. Configure a supported cloud provider or optionally connect a local Ollama, LM Studio, or compatible server.",
      },
      {
        question: "Can it run on a computer with 4 GB RAM?",
        answer: "The project includes an automatic low-resource mode intended for systems with 5.5 GB RAM or less. Cloud AI is recommended; local models and local speech recognition can be demanding and remain optional.",
      },
      {
        question: "Do the full application and floating companion share memory?",
        answer: "Yes. Both interfaces connect to the same engine and share settings, conversations, memory, reminders, skills, MCP connections, and permissions.",
      },
      {
        question: "Where is RAPHAEL AI data stored?",
        answer: "On Windows, application data is stored in %APPDATA%\\RAPHAEL\\Data. Migration from legacy Roamies data is designed to preserve the original files and avoid overwriting newer RAPHAEL data.",
      },
      {
        question: "Is every credential encrypted with Windows DPAPI?",
        answer: "No. Voice, MCP, and sync keys are encrypted with Windows DPAPI in Data/secrets.json. The upstream GG provider authentication file at %USERPROFILE%\\.gg\\auth.json is not DPAPI-encrypted by that upstream component; review the privacy documentation before configuring credentials.",
      },
      {
        question: "Are file, command, and MCP actions automatic?",
        answer: "No. File and command execution is guarded by explicit permission controls, and MCP integrations require configuration and approval. Review permissions before enabling these capabilities.",
      },
      {
        question: "When will the Windows download be available?",
        answer: "The Windows installer and portable archive are pending a successful cloud build and real installation/runtime verification. Download links will be published after those checks pass.",
      },
      {
        question: "What license does RAPHAEL AI use?",
        answer: "RAPHAEL AI is licensed under AGPL-3.0 and is a modified derivative of Roamies by Ken Kai. Preserve the project's LICENSE, THIRD_PARTY_NOTICES.md, upstream notices, and applicable source-distribution obligations.",
      },
    ],
  },
  {
    id: "rafail-ai",
    name: "Rafail AI",
    tagline: "Your AI Assistant & Intelligent Desktop Environment Project",
    version: "0.2.0",
    status: "development",
    category: "AI Tools",
    description: "An AI assistant and intelligent desktop environment project designed for autonomous execution and local desktop orchestration.",
    longDescription:
      "Rafail AI is an ambitious personal AI companion and desktop assistant created to unify local task automation, intelligent context understanding, and developer workflows. Rafail AI acts as your primary interactive interface: listening for commands, reviewing codebases, executing terminal scripts in sandboxes, and orchestrating everyday digital workflows.",
    problemSolved:
      "Current AI tools are confined to browser tabs or mobile apps without real access to local file systems, development tools, or system shortcuts. Rafail AI bridges the divide between intelligent LLM reasoning and local operating system control.",
    whoIsItFor:
      "Developers, automators, and power users eager to explore proactive desktop AI assistants with terminal scripting abilities.",
    logo: "/images/apps/rafail-ai.svg",
    platform: "Windows 10 / 11 (Cross-platform in development)",
    fileSize: "Coming Soon",
    releaseDate: "In Development",
    featured: true,
    githubUrl: "https://github.com/Xtremerpie",
    downloads: {
      windowsInstaller: {
        label: "Windows Early Access",
        url: "", // In development, will show Coming Soon badge
        fileSize: "Pending build",
        format: "exe",
        platform: "windows",
        isPrimary: true,
      },
    },
    features: [
      {
        title: "System-Wide Quick Summon",
        description: "Global keyboard shortcut brings up an obsidian-black command prompt ready to interpret natural language.",
        iconName: "Terminal",
        highlight: true,
      },
      {
        title: "Local Script Automation",
        description: "Generates and executes verified Python and PowerShell snippets to manage files, convert media, and organize directories.",
        iconName: "Cpu",
        highlight: true,
      },
      {
        title: "Multi-Model Flexibility",
        description: "Engineered to connect with local offline models (via Ollama/GGUF) or cloud intelligence APIs.",
        iconName: "Network",
      },
      {
        title: "Contextual Screen & Code Inspector",
        description: "Intelligently understands active code files or clipboard content to assist in debugging and rapid prototyping.",
        iconName: "Eye",
      },
    ],
    screenshots: [
      {
        url: "/images/screenshots/rafail-preview.svg",
        caption: "Early prototype of Rafail AI desktop command interface with real-time prompt telemetry.",
        isCover: true,
      },
    ],
    installation: [
      {
        step: 1,
        title: "Development Phase",
        description: "Rafail AI is actively under development. Public build downloads will become accessible here as soon as closed alpha testing concludes.",
        tip: "Follow the Xtremerpie GitHub repository for early preview updates and devlogs.",
      },
    ],
    requirements: {
      os: "Windows 10 / Windows 11 (64-bit)",
      processor: "Intel Core i5 / AMD Ryzen 5 or higher",
      ram: "8 GB RAM minimum (16 GB recommended for local model inference)",
      storage: "500 MB free disk space",
      architecture: "x64",
    },
    releases: [
      {
        version: "0.2.0-dev",
        date: "Current Progress",
        isLatest: true,
        highlight: "Core automation engine, keyboard HUD overlay, and model adapter layer.",
        changes: [
          "Developed local command dispatcher with safety sandbox.",
          "Implemented global hotkey HUD interface with Framer Motion transitions.",
          "Added support for Python background scripts.",
        ],
      },
    ],
    faq: [
      {
        question: "When will Rafail AI be available for public download?",
        answer: "Rafail AI is currently undergoing active private developer testing. A public preview build will be released on this App Hub once the core safety sandboxing and initial assistant commands are finalized.",
      },
    ],
  },
  {
    id: "vyrxone-forge",
    name: "VYRXONE Forge",
    tagline: "Developer Studio & Workflow Automation Workbench",
    version: "0.1.0",
    status: "coming_soon",
    category: "Developer Tools",
    description: "An experimental developer workspace and automation pipeline tool engineered for rapid prototyping and system management.",
    longDescription:
      "VYRXONE Forge is an experimental developer workbench designed to streamline repetitive local workflows, environment variables, build triggers, and microservice testing into a unified high-tech dashboard.",
    problemSolved:
      "Modern developers juggle dozens of terminal tabs, conflicting environment configs, and disconnected scripts. VYRXONE Forge unifies these into one reactive control center.",
    whoIsItFor:
      "Software engineers and independent creators managing multi-project pipelines and automation routines.",
    logo: "/images/apps/vyrxone-forge.svg",
    platform: "Windows / Linux",
    releaseDate: "Upcoming 2025",
    githubUrl: "https://github.com/Xtremerpie",
    downloads: {
      windowsInstaller: {
        label: "Upcoming Release",
        url: "",
        format: "exe",
        platform: "windows",
      },
    },
    features: [
      {
        title: "Pipeline Orchestration",
        description: "Visual nodes for chaining build steps, test suites, and deployment tasks.",
        iconName: "Workflow",
      },
      {
        title: "Environment Vault",
        description: "Secure, encrypted local storage for API tokens and environment secrets.",
        iconName: "Key",
      },
    ],
    screenshots: [
      {
        url: "/images/screenshots/forge-preview.png",
        caption: "Conceptual architecture of VYRXONE Forge workspace.",
        isCover: true,
      },
    ],
    installation: [
      {
        step: 1,
        title: "Under Architecture Design",
        description: "This project is currently in early conceptual development. Releases will be posted when ready.",
      },
    ],
    requirements: {
      os: "Windows 10 / 11 or Linux",
      processor: "Multi-core 64-bit CPU",
      ram: "4 GB RAM",
      storage: "200 MB",
      architecture: "x64",
    },
    releases: [
      {
        version: "0.1.0-alpha",
        date: "Design Phase",
        isLatest: true,
        changes: ["Architecture blueprint and UI design system conceptualization."],
      },
    ],
    faq: [
      {
        question: "What is the primary language used to build VYRXONE Forge?",
        answer: "It is being engineered primarily in TypeScript and Python for optimal performance and cross-platform automation capabilities.",
      },
    ],
  },
  {
    id: "aurix",
    name: "AURIX",
    tagline: "A Personal AI Command Environment — Six Worlds. One Assistant.",
    version: "1.0.0",
    status: "available",
    category: "AI Tools",
    description: "A native Windows desktop AI assistant with an animated holographic interface, voice interaction, six immersive visual themes, persistent settings, and configurable AI providers.",
    longDescription: "AURIX 1.0 is a native C# and .NET 10 desktop AI environment reimagined from the ITACHI codebase. Its interface combines a central AI cockpit with an animated visual system, a permanent command dock, a dedicated Settings window, and six distinct atmospheric themes. The Windows release has been compiled, launched, visually inspected, and packaged as a self-contained installer and portable archive. Cloud AI providers can be configured by the user; live cloud API calls still require provider credentials and have not been verified in this release report.",
    problemSolved: "AI tools are often scattered across browser tabs and separate utilities. AURIX brings assistant controls, voice interaction, provider configuration, and a customizable desktop interface into one focused environment.",
    whoIsItFor: "Windows users, students, developers, and AI enthusiasts who want a customizable desktop assistant with voice controls, multiple AI-provider options, and an immersive interface.",
    logo: "/images/apps/aurix.svg",
    platform: "Windows 10 / 11 (64-bit)",
    fileSize: "83.84 MB installer · 83.79 MB portable ZIP",
    releaseDate: "2026-12-29",
    featured: true,
    downloads: {
      windowsInstaller: {
        label: "AURIX Windows Installer (.exe)",
        url: "https://drive.google.com/uc?export=download&id=16NN6B0iIE3kCHFrUTLrqMFz3wgYWN1Ai",
        fileSize: "83.84 MB",
        format: "exe",
        platform: "windows",
        isPrimary: true,
      },
    },
    features: [
      {
        title: "Six Immersive Visual Worlds",
        description: "Switch between Aurora Nexus, Cosmic Purple, Green Forest, Cherry Blossom, Cozy Winter, and Obsidian Elite, each with its own artwork, lighting, borders, and ambient particle effects.",
        iconName: "Sparkles",
        highlight: true,
      },
      {
        title: "Animated AI Cockpit",
        description: "A native Direct3D 11 interface with an animated optical-core presentation, atmospheric effects, and a dedicated command dock.",
        iconName: "Eye",
        highlight: true,
      },
      {
        title: "Voice Interaction",
        description: "Voice-oriented controls and companion listening/speaking interface states. Actual speech recognition and synthesis availability depends on the configured runtime components and devices.",
        iconName: "Mic",
      },
      {
        title: "Multi-Provider AI Registry",
        description: "Provider integrations for Google Gemini, OpenAI, Anthropic Claude, OpenRouter, Groq, Ollama, and an offline fast path. Cloud use requires the user's own API key; live provider requests were not part of the release verification.",
        iconName: "Network",
        highlight: true,
      },
      {
        title: "Persistent Settings & Theme Selection",
        description: "Open Settings and Themes from the permanent dock. Theme choice, particle density, and selected settings state persist between launches.",
        iconName: "Settings",
      },
      {
        title: "Self-Contained Windows Packages",
        description: "Includes a Windows installer and portable ZIP with the required .NET runtime components, theme artwork, fonts, sounds, and application executables.",
        iconName: "Download",
      },
    ],
    screenshots: [],
    installation: [
      {
        step: 1,
        title: "Download the AURIX Release",
        description: "Download the AURIX Windows package using the official download button above. If Google Drive opens a preview, use its Download control.",
      },
      {
        step: 2,
        title: "Install or Extract",
        description: "When the public package is available, run AURIX-Setup-1.0.0-x64.exe or extract AURIX-Portable-1.0.0-x64.zip and launch app\\ItachiSpatial.exe.",
        warning: "The installer is unsigned, so Windows SmartScreen may show an unfamiliar-app warning. Only install a release obtained from the official Xtremerpie download page.",
      },
      {
        step: 3,
        title: "Configure Your AI Provider",
        description: "Open Settings from the permanent dock and configure a supported provider with your own API credentials, or use the offline fast path where supported.",
      },
      {
        step: 4,
        title: "Choose Your Theme",
        description: "Open Themes and select one of the six visual environments. Your selected theme and particle density are saved between launches.",
      },
    ],
    requirements: {
      os: "Windows 10 / Windows 11 (64-bit)",
      processor: "64-bit dual-core processor; 2.0 GHz or higher recommended",
      ram: "4 GB RAM minimum; additional memory may be needed for external AI tools or local models",
      storage: "At least 300 MB free disk space recommended",
      architecture: "x64 (64-bit Intel/AMD)",
      additional: ["Microphone and audio output for voice workflows", "Internet connection and a valid provider API key for cloud AI", "Local model runtime required for Ollama-based workflows"],
    },
    releases: [
      {
        version: "1.0.0",
        date: "2026-12-29",
        isLatest: true,
        highlight: "Native .NET 10 Windows release with six visual themes, permanent Settings access, and self-contained Windows packages.",
        changes: [
          "Rebranded the ITACHI-based desktop application as AURIX.",
          "Added six distinct theme environments with original artwork, theme-specific chrome, borders, lighting, and particles.",
          "Added permanent Settings and Themes access from the command dock.",
          "Added persistent theme selection and particle-density preferences.",
          "Built AURIX-Setup-1.0.0-x64.exe and AURIX-Portable-1.0.0-x64.zip.",
          "Captured and reviewed genuine 1440×900 screenshots of all six themes and key interface states.",
        ],
        fixes: [
          "Fixed theme artwork rendering and theme-specific accent colours.",
          "Fixed dock layout overlap and speaking-caption positioning.",
          "Fixed repeated Settings launch so an existing Settings window is brought to the foreground.",
        ],
        knownIssues: [
          "503 of 510 automated tests passed; seven failures require optional media samples or wake-word ONNX model assets.",
          "Live cloud API requests were not verified because provider credentials were not configured during testing.",
          "Android APK is not included in this Windows release.",
          "Cold startup on low-spec hardware can take approximately 43–53 seconds while Direct3D shaders compile.",
          "Windows installer is unsigned and may trigger SmartScreen.",
        ],
      },
    ],
    faq: [
      {
        question: "Which operating systems are supported?",
        answer: "The 1.0.0 packages are for 64-bit Windows 10 and Windows 11. An Android APK has not been released as part of this build.",
      },
      {
        question: "Which AI providers can I configure?",
        answer: "The provider registry includes Gemini, OpenAI, Anthropic Claude, OpenRouter, Groq, Ollama, and an offline fast path. Cloud providers require your own API credentials, and their live connections were not verified in the published test run.",
      },
      {
        question: "What themes are included?",
        answer: "Aurora Nexus, Cosmic Purple, Green Forest, Cherry Blossom, Cozy Winter, and Obsidian Elite. Each theme changes more than the accent colour, including artwork, lighting, borders, and ambient effects.",
      },
      {
        question: "Are the public download links ready?",
        answer: "The Windows release is hosted on Google Drive. Use the download button on this page to access the package.",
      },
    ],
  },
  {
    id: "eclipse-cyber",
    name: "ECLIPSE-CYBER",
    tagline: "Your Workspace. Ready in One Click.",
    version: "0.1.0",
    status: "available",
    category: "Productivity",
    description: "A desktop tab-launch automation tool that helps you open a chosen set of websites and work tabs quickly using saved launch presets.",
    longDescription: "ECLIPSE-CYBER is a productivity automation concept for people who repeatedly open the same websites at the start of a study session, coding sprint, research task, or daily workflow. Create named workspace presets, add the sites you need, and launch the whole set with one action instead of opening each tab manually. The project is being positioned as a fast, simple workspace launcher; advanced scheduling, browser integrations, and cross-device sync should only be listed as features once implemented and tested.",
    problemSolved: "Repeatedly opening the same websites wastes time and makes it easy to forget an important tab. ECLIPSE-CYBER aims to turn that routine into a reusable one-click launch workflow.",
    whoIsItFor: "Students, developers, researchers, and anyone who starts work by opening a predictable collection of websites.",
    logo: "/images/apps/eclipse-cyber.svg",
    platform: "Windows 10 / 11 (64-bit)",
    fileSize: "Google Drive hosted release",
    releaseDate: "2026-12-29",
    featured: true,
    downloads: {
      windowsInstaller: {
        label: "ECLIPSE-CYBER Windows Download",
        url: "https://drive.google.com/uc?export=download&id=1lPLphjIsJnwbGd5XsMeTmqtXHEp7ryYf",
        format: "exe",
        platform: "windows",
        isPrimary: true,
      },
    },
    features: [
      {
        title: "One-Click Workspace Launch",
        description: "Launch a saved group of websites together instead of opening every tab individually.",
        iconName: "Zap",
        highlight: true,
      },
      {
        title: "Named Launch Presets",
        description: "Organize tab collections into named presets such as Study, Development, Research, or Daily Work.",
        iconName: "Layers",
        highlight: true,
      },
      {
        title: "Quick Website Management",
        description: "Add, remove, and reorder website entries in each workspace preset.",
        iconName: "PanelsTopLeft",
      },
      {
        title: "Browser-Aware Launching",
        description: "Designed to open selected links in the user's chosen browser, subject to the final desktop integration.",
        iconName: "Globe",
      },
    ],
    screenshots: [],
    installation: [
      {
        step: 1,
        title: "Follow Development",
        description: "ECLIPSE-CYBER is currently in development. Public installers and setup instructions will be added after a tested release is available.",
      },
    ],
    requirements: {
      os: "Windows 10 / Windows 11 (planned)",
      processor: "Modern 64-bit processor",
      ram: "2 GB RAM minimum (planned)",
      storage: "100 MB free disk space (planned)",
      architecture: "x64 (64-bit)",
      additional: ["A supported web browser"],
    },
    releases: [
      {
        version: "0.1.0",
        date: "2026-12-29",
        isLatest: true,
        highlight: "Initial project listing and product direction.",
        changes: [
          "Defined one-click launch presets for groups of websites.",
          "Outlined a simple workflow for study, development, research, and daily browsing sessions.",
        ],
        knownIssues: [
          "This listing links to the current shared Windows build; confirm its included features and compatibility after installation.",
        ],
      },
    ],
    faq: [
      {
        question: "What does ECLIPSE-CYBER do?",
        answer: "ECLIPSE-CYBER is designed to open saved groups of websites quickly using reusable workspace presets.",
      },
      {
        question: "Can I download it now?",
        answer: "Not yet. The project is listed as in development; download links will appear after a working build is tested and released.",
      },
    ],
  },
]; 

export function getAppById(id: string): AppData | undefined {
  return apps.find((app) => app.id.toLowerCase() === id.toLowerCase());
}

export function getFeaturedApps(): AppData[] {
  return apps.filter((app) => app.featured);
}

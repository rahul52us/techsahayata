export interface FeatureCard {
  id: string;
  title: string;
  description: string;
  previewType:
    | "wizard"
    | "unlimited"
    | "styles"
    | "cloud"
    | "prompt"
    | "consistency"
    | "character"
    | "editor"
    | "voiceover"
    | "slide"
    | "import";
  fullWidth?: boolean;
}

// --- Data ---
export const FEATURES: FeatureCard[] = [
  {
    id: "wizard",
    title: "AI Video Wizard Engine",
    description:
      "Type an idea or paste a script — ToonBee generates storyboards, scenes, voiceover, music, and final video automatically.",
    previewType: "wizard",
  },
  {
    id: "unlimited",
    title: "Create Unlimited Toon Videos",
    description:
      "Generate as many toon videos as you desire, empowering you to express your creativity without boundaries.",
    previewType: "unlimited",
  },
  {
    id: "styles",
    title: "10+ Visual Styles Included",
    description:
      "Instantly switch the look of your toon video: 3D, classic cartoon, modern, comic book, illustration, fine art, and more.",
    previewType: "styles",
  },
  {
    id: "cloud",
    title: "Cloud-Rendered HD Exports",
    description:
      "No heavy processing on your computer — ToonBee renders in the cloud and delivers a ready-to-download HD video.",
    previewType: "cloud",
  },
  {
    id: "prompt",
    title: "Prompt-to-Video Workflow",
    description:
      "Describe it + click Generate = download a fully animated cartoon video in minutes. No timelines. No learning curve.",
    previewType: "prompt",
  },
  {
    id: "consistency",
    title: "Style Consistency Pipeline",
    description:
      "Every scene stays cohesive — no mismatched frames, no random style jumps.",
    previewType: "consistency",
  },
  {
    id: "character",
    title: "Character Consistency Engine",
    description:
      "Create a character once — and keep the same look across the entire video (same face, same outfit, same vibe).",
    previewType: "character",
  },
  {
    id: "editor",
    title: "Professional Multi-Track Editor",
    description:
      'Full timeline control with drag-and-drop scenes, trimming, timing modes, waveforms, and real-time preview — without "pro editor" overwhelm.',
    previewType: "editor",
  },
  {
    id: "voiceover",
    title: "Script + Voiceover in 55+ Languages",
    description:
      "Generate complete videos with localized scripts, narration, and captions — in virtually any language.",
    previewType: "voiceover",
  },
  {
    id: "slide",
    title: "Slide Effects + Transitions + Motion",
    description:
      "Add cinematic motion effects, clean transitions, timed text overlays, and animated titles in one simple workflow.",
    previewType: "slide",
  },
  // {
  //   id: "import",
  //   title: "Import your own images (Image To Toon Converter)",
  //   description:
  //     "Transform your own images, including logos and custom graphics, into captivating toon animations.",
  //   previewType: "import",
  //   fullWidth: true,
  // },
];
interface TechItem {
  name: string;
  logo: string;
}

export interface TechLayer {
  /** Plain-language layer name, read top (what users touch) to bottom (what it runs on). */
  label: string;
  items: TechItem[];
}

const icon = (name: string) => `/images/tech/${name}.svg`;

/**
 * The stack drawn as a system: each layer sits on the one below it, the way
 * a real project is put together. Order matters — the homepage assembles the
 * layers bottom-up and traces a request top-down through them.
 */
export const techLayers: TechLayer[] = [
  {
    label: "Web & mobile",
    items: [
      { name: "React", logo: icon("react") },
      { name: "Next.js", logo: icon("nextjs") },
      { name: "Angular", logo: icon("angularjs") },
      { name: "Vue", logo: icon("vuejs") },
      { name: "Flutter", logo: icon("flutter") },
      { name: "React Native", logo: icon("react") },
    ],
  },
  {
    label: "Backend & CMS",
    items: [
      { name: "Node.js", logo: icon("nodejs") },
      { name: "Laravel", logo: icon("laravel") },
      { name: "Python", logo: icon("python") },
      { name: "Java", logo: icon("java") },
      { name: "WordPress", logo: icon("wordpress") },
    ],
  },
  {
    label: "AI",
    items: [
      { name: "OpenAI", logo: icon("openai") },
      { name: "TensorFlow", logo: icon("tensorflow") },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "PostgreSQL", logo: icon("postgresql") },
      { name: "MongoDB", logo: icon("mongodb") },
      { name: "Redis", logo: icon("redis") },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "AWS", logo: icon("aws") },
      { name: "Azure", logo: icon("azure") },
      { name: "Docker", logo: icon("docker") },
      { name: "Kubernetes", logo: icon("kubernetes") },
    ],
  },
];

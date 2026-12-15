export const techStack = {
  frontend: [
    "Next.js",
    "React",
    "React Native",
    "Expo",
    "Flutter",
    "TypeScript",
    "Tailwind CSS",
    "Vite",
    "HTML5",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "Firebase",
    "Prisma",
    "Swagger API",
    "REST API",
  ],
  devOps: [
    "Linux",
    "Docker",
    "Nginx",
    "Cloudflare",
    "Proxmox / Homelab",
    "n8n Automation",
    "Ollama / AI",
    "GitHub",
  ],
  tools: ["Git", "Figma", "PostCSS", "ESLint"],
};

function quoteList(items, indent) {
  const inner = items
    .map((item) => `${indent}  '${item.replace(/'/g, "\\'")}',`)
    .join("\n");
  return `[\n${inner}\n${indent}]`;
}

function cleanUrl(value) {
  return (value || "")
    .replace(/^mailto:/, "")
    .replace(/^https?:\/\/(www\.)?/, "")
    .replace(/\/$/, "");
}

export function buildProfileCode(dict, socialLinks = {}) {
  const contacts = [
    ["github", cleanUrl(socialLinks.github) || "github.com/kevinsultana"],
    [
      "linkedin",
      cleanUrl(socialLinks.linkedin) ||
        "linkedin.com/in/kevinsultanaherman",
    ],
    ["instagram", cleanUrl(socialLinks.instagram) || "instagram.com/kevinsultana"],
    ["whatsapp", cleanUrl(socialLinks.whatsapp) || "wa.me/6285718159757"],
    ["email", cleanUrl(socialLinks.email) || "kevinpdg.ks@gmail.com"],
  ];

  const contactUnion = contacts.map(([key]) => `'${key}'`).join(" | ");
  const contactCases = contacts
    .map(([key, value]) => `    case '${key}':\n      return '${value}';`)
    .join("\n");

  return `interface Developer {
  name: string;
  role: string;
  location: string;
  skills: string[];
  interests: string[];
}

interface TechStack {
  frontend: string[];
  backend: string[];
  devOps: string[];
  tools: string[];
}

type ContactType = ${contactUnion};

const techStack: TechStack = {
  frontend: ${quoteList(techStack.frontend, "  ")},
  backend: ${quoteList(techStack.backend, "  ")},
  devOps: ${quoteList(techStack.devOps, "  ")},
  tools: ${quoteList(techStack.tools, "  ")},
};

// Developer profile
const me: Developer = {
  name: '${dict.meta.name}',
  role: '${dict.meta.role}',
  location: '${dict.meta.location}',
  skills: [
    ...techStack.frontend,
    ...techStack.backend,
    ...techStack.devOps,
    ...techStack.tools,
  ],
  interests: ${quoteList(dict.about.interests || [], "  ")},
};

const contact = (type: ContactType): string => {
  switch (type) {
${contactCases}
    default:
      return 'Send email.';
  }
};`;
}

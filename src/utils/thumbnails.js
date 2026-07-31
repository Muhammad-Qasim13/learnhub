// Generates a branded SVG thumbnail for a course based on its category, instead of relying on
// random stock photo services (which don't represent what the course is actually about).
// Each category gets a distinct icon + gradient so the thumbnail is instantly recognizable
// and the whole set stays visually consistent with the rest of the design system.

const CATEGORY_THEME = {
  "web-dev": {
    from: "#2563EB",
    to: "#1D4ED8",
    icon: `<path d="M78 96 L48 128 L78 160" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>
           <path d="M170 96 L200 128 L170 160" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.92"/>
           <line x1="130" y1="82" x2="112" y2="174" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="0.75"/>`,
  },
  "data-science": {
    from: "#7C3AED",
    to: "#5B21B6",
    icon: `<rect x="66" y="140" width="24" height="46" rx="4" fill="#fff" opacity="0.9"/>
           <rect x="106" y="110" width="24" height="76" rx="4" fill="#fff" opacity="0.95"/>
           <rect x="146" y="80" width="24" height="106" rx="4" fill="#fff" opacity="0.9"/>
           <rect x="186" y="120" width="24" height="66" rx="4" fill="#fff" opacity="0.8"/>
           <path d="M60 100 L110 70 L150 95 L210 55" fill="none" stroke="#fde68a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  design: {
    from: "#F59E0B",
    to: "#EA580C",
    icon: `<path d="M138 78c-45 0-72 30-72 62 0 24 16 38 34 38 10 0 16-6 16-14 0-6-4-9-4-16 0-14 12-24 30-24 30 0 48-18 48-42 0-24-24-42-52-42z" fill="#fff" opacity="0.92"/>
           <circle cx="112" cy="118" r="8" fill="#EA580C"/>
           <circle cx="146" cy="100" r="8" fill="#7C3AED"/>
           <circle cx="176" cy="120" r="8" fill="#2563EB"/>
           <circle cx="150" cy="148" r="8" fill="#10B981"/>`,
  },
  marketing: {
    from: "#0EA5E9",
    to: "#0369A1",
    icon: `<path d="M70 128 L140 96 L140 160 L70 148 Z" fill="#fff" opacity="0.92"/>
           <path d="M140 96 L196 78 C204 108 204 148 196 178 L140 160 Z" fill="#fff" opacity="0.8"/>
           <rect x="60" y="122" width="16" height="30" rx="4" fill="#fff" opacity="0.92"/>
           <path d="M88 152 L96 182" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity="0.85"/>
           <circle cx="204" cy="128" r="5" fill="#fde68a"/>
           <circle cx="212" cy="112" r="4" fill="#fde68a"/>
           <circle cx="212" cy="146" r="4" fill="#fde68a"/>`,
  },
  business: {
    from: "#10B981",
    to: "#047857",
    icon: `<rect x="66" y="112" width="148" height="88" rx="12" fill="#fff" opacity="0.92"/>
           <path d="M112 112 v-16 a12 12 0 0 1 12 -12 h32 a12 12 0 0 1 12 12 v16" fill="none" stroke="#fff" stroke-width="9" opacity="0.92"/>
           <rect x="66" y="146" width="148" height="14" fill="#047857" opacity="0.55"/>
           <circle cx="140" cy="153" r="9" fill="#10B981"/>`,
  },
  "mobile-dev": {
    from: "#EF4444",
    to: "#B91C1C",
    icon: `<rect x="104" y="66" width="72" height="128" rx="14" fill="#fff" opacity="0.92"/>
           <rect x="114" y="84" width="52" height="92" rx="3" fill="#B91C1C" opacity="0.5"/>
           <circle cx="140" cy="180" r="5" fill="#B91C1C" opacity="0.7"/>`,
  },
  "ai-ml": {
    from: "#6366F1",
    to: "#4338CA",
    icon: `<circle cx="140" cy="128" r="16" fill="#fff" opacity="0.95"/>
           <circle cx="86" cy="90" r="10" fill="#fff" opacity="0.85"/>
           <circle cx="194" cy="90" r="10" fill="#fff" opacity="0.85"/>
           <circle cx="86" cy="166" r="10" fill="#fff" opacity="0.85"/>
           <circle cx="194" cy="166" r="10" fill="#fff" opacity="0.85"/>
           <g stroke="#fff" stroke-width="4" opacity="0.6">
             <line x1="140" y1="128" x2="86" y2="90"/>
             <line x1="140" y1="128" x2="194" y2="90"/>
             <line x1="140" y1="128" x2="86" y2="166"/>
             <line x1="140" y1="128" x2="194" y2="166"/>
           </g>`,
  },
  photography: {
    from: "#EC4899",
    to: "#BE185D",
    icon: `<rect x="66" y="104" width="148" height="96" rx="14" fill="#fff" opacity="0.92"/>
           <rect x="108" y="86" width="40" height="22" rx="6" fill="#fff" opacity="0.92"/>
           <circle cx="140" cy="152" r="34" fill="#BE185D" opacity="0.55"/>
           <circle cx="140" cy="152" r="20" fill="#fff" opacity="0.9"/>
           <circle cx="190" cy="120" r="6" fill="#BE185D" opacity="0.7"/>`,
  },
};

const DEFAULT_THEME = { from: "#2563EB", to: "#7C3AED", icon: "" };

/** Break a title into up to 2 readable lines for the thumbnail caption. */
function wrapTitle(title, maxCharsPerLine = 24) {
  const words = title.split(" ");
  const lines = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxCharsPerLine && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
    if (lines.length === 2) break;
  }
  if (lines.length < 2 && current) lines.push(current);
  if (lines.length === 2 && words.join(" ").length > lines.join(" ").length) {
    lines[1] = lines[1].length > maxCharsPerLine - 1 ? `${lines[1].slice(0, maxCharsPerLine - 1)}…` : `${lines[1]}…`;
  }
  return lines.slice(0, 2);
}

const escapeXml = (str) =>
  str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Build a data-URI SVG thumbnail that visually represents the course's category
 * (icon + brand-consistent gradient) with the course title captioned on top,
 * so every course image is meaningful instead of a random stock photo.
 */
export function buildCourseThumbnail({ category, title, categoryLabel }) {
  const theme = CATEGORY_THEME[category] || DEFAULT_THEME;
  const gradientId = `g-${category}`;
  const lines = wrapTitle(title || "");
  const lineY = lines.length === 1 ? [232] : [222, 250];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
    <defs>
      <linearGradient id="${gradientId}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${theme.from}"/>
        <stop offset="100%" stop-color="${theme.to}"/>
      </linearGradient>
      <linearGradient id="scrim-${category}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="55%" stop-color="#000" stop-opacity="0"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0.55"/>
      </linearGradient>
    </defs>
    <rect width="600" height="400" fill="url(#${gradientId})"/>
    <circle cx="540" cy="40" r="130" fill="#fff" opacity="0.06"/>
    <circle cx="40" cy="380" r="110" fill="#fff" opacity="0.06"/>
    <g transform="translate(300,60) scale(1.05)">${theme.icon}</g>
    <rect width="600" height="400" fill="url(#scrim-${category})"/>
    ${categoryLabel ? `<text x="32" y="40" font-family="Inter, Segoe UI, sans-serif" font-size="13" font-weight="700" letter-spacing="1" fill="#ffffff" opacity="0.85">${escapeXml(categoryLabel.toUpperCase())}</text>` : ""}
    ${lines
      .map(
        (line, i) =>
          `<text x="32" y="${lineY[i]}" font-family="Sora, Segoe UI, sans-serif" font-size="26" font-weight="700" fill="#ffffff">${escapeXml(line)}</text>`
      )
      .join("")}
  </svg>`;

  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

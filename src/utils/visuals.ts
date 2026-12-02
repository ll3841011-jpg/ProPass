// Deterministic crisp SVG generators for avatars, portfolio work photos, and certificate previews.
// Ensures 100% offline reliability with zero broken external image links.

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toDataUri(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export interface AvatarPalette {
  bg: string;
  shirt: string;
  skin: string;
  hair: string;
  accent: string;
}

const PALETTES: AvatarPalette[] = [
  { bg: '#E6EFFB', shirt: '#142B4A', skin: '#D99B72', hair: '#1E2430', accent: '#13B8A6' },
  { bg: '#E5F7F5', shirt: '#2864DC', skin: '#C8865C', hair: '#181C24', accent: '#F59E0B' },
  { bg: '#EEF2F7', shirt: '#1D3E6A', skin: '#E2AC85', hair: '#2A2321', accent: '#13B8A6' },
  { bg: '#EAF1FE', shirt: '#0E7490', skin: '#B9784E', hair: '#171717', accent: '#2864DC' },
  { bg: '#ECFDF5', shirt: '#1E3A5F', skin: '#D4956A', hair: '#2D2A2E', accent: '#10B981' },
  { bg: '#EFF6FF', shirt: '#23416E', skin: '#C48158', hair: '#1F1B18', accent: '#13B8A6' },
];

export function generateAvatarSvg(name: string, index = 0, badgeIcon?: string): string {
  const palette = PALETTES[index % PALETTES.length];
  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const hasGlasses = index % 3 === 1;
  const hasBeard = index % 2 === 0;

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <linearGradient id="bgGrad${index}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${palette.bg}" />
      <stop offset="100%" stop-color="#DCE6F5" />
    </linearGradient>
  </defs>
  <rect width="200" height="200" rx="28" fill="url(#bgGrad${index})" />
  <circle cx="164" cy="36" r="24" fill="${palette.accent}" opacity="0.12" />
  <circle cx="32" cy="168" r="20" fill="${palette.shirt}" opacity="0.08" />
  <!-- Shoulders / Uniform -->
  <path d="M36 200 C38 152, 66 138, 100 138 C134 138, 162 152, 164 200 Z" fill="${palette.shirt}" />
  <!-- Collar / Pocket detail -->
  <path d="M84 138 L100 162 L116 138 Z" fill="#FFFFFF" opacity="0.9" />
  <rect x="118" y="166" width="22" height="10" rx="3" fill="${palette.accent}" opacity="0.88" />
  <!-- Neck -->
  <rect x="86" y="114" width="28" height="30" rx="12" fill="${palette.skin}" />
  <!-- Ears -->
  <circle cx="62" cy="88" r="8" fill="${palette.skin}" />
  <circle cx="138" cy="88" r="8" fill="${palette.skin}" />
  <!-- Head -->
  <rect x="64" y="46" width="72" height="80" rx="34" fill="${palette.skin}" />
  <!-- Hair -->
  <path d="M62 82 C60 48, 80 34, 102 34 C126 34, 140 50, 138 82 C132 62, 118 56, 100 56 C82 56, 68 64, 62 82 Z" fill="${palette.hair}" />
  <!-- Eyes -->
  <circle cx="84" cy="86" r="3.6" fill="#142B4A" />
  <circle cx="116" cy="86" r="3.6" fill="#142B4A" />
  <path d="M77 77 Q84 74 91 77" stroke="${palette.hair}" stroke-width="2.5" fill="none" stroke-linecap="round" />
  <path d="M109 77 Q116 74 123 77" stroke="${palette.hair}" stroke-width="2.5" fill="none" stroke-linecap="round" />
  ${
    hasGlasses
      ? `<rect x="73" y="79" width="22" height="14" rx="4" fill="none" stroke="#142B4A" stroke-width="2.2"/>
         <rect x="105" y="79" width="22" height="14" rx="4" fill="none" stroke="#142B4A" stroke-width="2.2"/>
         <line x1="95" y1="86" x2="105" y2="86" stroke="#142B4A" stroke-width="2.2"/>`
      : ''
  }
  ${
    hasBeard
      ? `<path d="M68 98 C70 120, 86 128, 100 128 C114 128, 130 120, 132 98 C126 112, 114 116, 100 116 C86 116, 74 112, 68 98 Z" fill="${palette.hair}" opacity="0.22" />`
      : ''
  }
  <!-- Smile -->
  <path d="M89 104 Q100 112 111 104" stroke="#8C4B32" stroke-width="2.8" fill="none" stroke-linecap="round" />
  <!-- Subtle ID tag -->
  <text x="16" y="26" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#142B4A" opacity="0.45">${escapeXml(
    badgeIcon || initials
  )}</text>
</svg>`.trim();

  return toDataUri(svg);
}

export function generatePortfolioSvg(
  title: string,
  category: string,
  accentColor = '#2864DC',
  variant = 0
): string {
  const bgColors = ['#142B4A', '#1B3A63', '#0F2942', '#173459'];
  const bg = bgColors[variant % bgColors.length];

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="640" height="400">
  <defs>
    <linearGradient id="pgrad${variant}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}" />
      <stop offset="100%" stop-color="#0C1C32" />
    </linearGradient>
    <pattern id="grid${variant}" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFFFFF" stroke-opacity="0.06" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="640" height="400" fill="url(#pgrad${variant})" />
  <rect width="640" height="400" fill="url(#grid${variant})" />
  <!-- Technical blueprint / work schematic elements -->
  <rect x="44" y="44" width="552" height="312" rx="16" fill="#FFFFFF" fill-opacity="0.05" stroke="#FFFFFF" stroke-opacity="0.14" />
  <circle cx="515" cy="135" r="78" fill="${accentColor}" fill-opacity="0.22" />
  <circle cx="515" cy="135" r="46" fill="none" stroke="#13B8A6" stroke-width="2.5" stroke-dasharray="6 5" />
  <!-- Schematic card mockup -->
  <rect x="76" y="88" width="220" height="140" rx="12" fill="#FFFFFF" fill-opacity="0.09" stroke="#FFFFFF" stroke-opacity="0.18" />
  <line x1="98" y1="122" x2="262" y2="122" stroke="#13B8A6" stroke-width="4" stroke-linecap="round" />
  <line x1="98" y1="146" x2="232" y2="146" stroke="#FFFFFF" stroke-opacity="0.45" stroke-width="4" stroke-linecap="round" />
  <line x1="98" y1="170" x2="205" y2="170" stroke="#FFFFFF" stroke-opacity="0.3" stroke-width="4" stroke-linecap="round" />
  <rect x="98" y="192" width="76" height="18" rx="9" fill="${accentColor}" />
  <rect x="184" y="192" width="60" height="18" rx="9" fill="#13B8A6" />
  <!-- Worksite badge -->
  <rect x="76" y="254" width="144" height="28" rx="14" fill="#13B8A6" fill-opacity="0.22" stroke="#13B8A6" stroke-opacity="0.5" />
  <text x="92" y="272" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#7FF4E7">${escapeXml(
    category.toUpperCase()
  )}</text>
  <!-- Title -->
  <text x="76" y="316" font-family="Inter, sans-serif" font-size="22" font-weight="700" fill="#FFFFFF">${escapeXml(
    title.length > 38 ? title.slice(0, 38) + '…' : title
  )}</text>
  <text x="76" y="339" font-family="Inter, sans-serif" font-size="13" fill="#ABC0D9">ProPass Verified Work Record • Field Photo Preview</text>
</svg>`.trim();

  return toDataUri(svg);
}

export function generateCertificatePreviewSvg(name: string, authority: string): string {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 360" width="560" height="360">
  <rect width="560" height="360" rx="14" fill="#FFFFFF" />
  <rect x="14" y="14" width="532" height="332" rx="10" fill="#F8FAFC" stroke="#142B4A" stroke-width="2" />
  <rect x="24" y="24" width="512" height="312" rx="6" fill="none" stroke="#2864DC" stroke-opacity="0.35" stroke-width="1" stroke-dasharray="5 3" />
  <rect x="44" y="44" width="140" height="26" rx="13" fill="#142B4A" />
  <text x="64" y="61" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#FFFFFF">CERTIFICATE</text>
  <text x="44" y="114" font-family="Inter, sans-serif" font-size="20" font-weight="700" fill="#142B4A">${escapeXml(
    name.length > 36 ? name.slice(0, 36) + '…' : name
  )}</text>
  <text x="44" y="146" font-family="Inter, sans-serif" font-size="14" fill="#475569">Issued by: ${escapeXml(
    authority
  )}</text>
  <line x1="44" y1="184" x2="516" y2="184" stroke="#E2E8F0" stroke-width="1.5" />
  <text x="44" y="216" font-family="Inter, sans-serif" font-size="12" fill="#64748B">Simulated Credential Document Preview for ProPass Verification</text>
  <circle cx="468" cy="272" r="34" fill="#13B8A6" fill-opacity="0.16" stroke="#13B8A6" stroke-width="2" />
  <text x="446" y="276" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0B7469">SEALED</text>
  <line x1="44" y1="286" x2="210" y2="286" stroke="#94A3B8" stroke-width="1.5" />
  <text x="44" y="304" font-family="Inter, sans-serif" font-size="11" fill="#64748B">Authorized Registrar Signature</text>
</svg>`.trim();

  return toDataUri(svg);
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

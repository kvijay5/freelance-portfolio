
"use client";

import { useEffect, useRef, useState } from "react";

interface CodeRowConfig {
  id: string;
  snippets: string[];
  durationSec: number;
  opacity: number;
  tone: "charcoal" | "rose";
}

const CODE_ROWS: CodeRowConfig[] = [
  {
    id: "row-1",
    snippets: [
      "export async function GET(req: Request) { return Response.json({ ok: true }); }",
      'type Artifact<T> = { id: string; value: T; published: boolean };',
      'const cache = "public, max-age=60, stale-while-revalidate=300";',
    ],
    durationSec: 44,
    opacity: 0.22,
    tone: "charcoal",
  },
  {
    id: "row-2",
    snippets: [
      "const [idea, build] = useReducer(productReducer, initialDraft);",
      'interface Props { variant?: "editorial" | "minimal"; }',
      "useEffect(() => controller.abort(), [signal]);",
    ],
    durationSec: 34,
    opacity: 0.3,
    tone: "rose",
  },
  {
    id: "row-3",
    snippets: [
      ".hero-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); }",
      "await db.transaction(async (tx) => tx.insert(releases).values(payload));",
      '"From lines of code to things that matter"',
    ],
    durationSec: 52,
    opacity: 0.2,
    tone: "charcoal",
  },
  {
    id: "row-4",
    snippets: [
      'const res = await fetch("/api/work", { next: { revalidate: 3600 } });',
      'if (!res.ok) throw new ApiError(res.status, "Request failed");',
      "return projects.filter((item) => item.featured);",
    ],
    durationSec: 38,
    opacity: 0.28,
    tone: "rose",
  },
  {
    id: "row-5",
    snippets: [
      'const tokens = { paper: "#f6f2ea", ink: "#161513", rose: "#cfa3b0" } as const;',
      "function turnIntoProduct(lines: string[]) { return lines.filter(Boolean).join('\\n'); }",
      "status: 200",
    ],
    durationSec: 48,
    opacity: 0.21,
    tone: "charcoal",
  },
  {
    id: "row-6",
    snippets: [
      "@media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }",
      "const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));",
      "export default function Page() { return <Hero />; }",
    ],
    durationSec: 32,
    opacity: 0.28,
    tone: "rose",
  },
  {
    id: "row-7",
    snippets: [
      "async function verifyWebhook(raw: string, sig: string): Promise<boolean>",
      'return NextResponse.json({ ready: true, version: "2.0" });',
      'role="img"',
    ],
    durationSec: 56,
    opacity: 0.18,
    tone: "charcoal",
  },
];

export function HeroIllustration({
  className = "",
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const node = containerRef.current;

    if (!node || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.05 }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <figure
      ref={containerRef}
      className={`hero-illustration-shell ${
        !isInView ? "hero-illustration-paused" : ""
      } ${className}`.trim()}
      role="img"
      aria-label="Illustration of a woman developer working at her laptop, with moving programming code behind her."
    >
      <div className="hero-code-backdrop" aria-hidden="true">
        {CODE_ROWS.map((row) => {
          const lineText = row.snippets.join("   ·   ");

          return (
            <div
              key={row.id}
              className={`hero-code-row hero-code-row--${row.tone}`}
              style={{ opacity: row.opacity }}
            >
              <div
                className="hero-code-track"
                style={{
                  animationDuration: `${row.durationSec}s`,
                  animationDelay: `${-row.durationSec * 0.25}s`,
                }}
              >
                <span className="hero-code-segment">
                  {lineText}　·　
                </span>
                <span className="hero-code-segment" aria-hidden="true">
                  {lineText}　·　
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <svg
        viewBox="0 0 420 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hero-illustration-svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="heroCreamHalo" cx="48%" cy="54%" r="50%">
            <stop offset="0%" stopColor="#f6f2ea" stopOpacity="0.96" />
            <stop offset="64%" stopColor="#f6f2ea" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#f6f2ea" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="screenGlow" x1="1" y1="0.35" x2="0" y2="0.65">
            <stop offset="0%" stopColor="#f6f2ea" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#f6f2ea" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse cx="206" cy="245" rx="188" ry="192" fill="url(#heroCreamHalo)" />

        <path
          d="M68 386 V196 C68 106 128 48 208 48 C288 48 348 106 348 196 V386"
          stroke="#9a5b6f"
          strokeOpacity="0.24"
          strokeWidth="1.4"
          strokeDasharray="3 6"
        />

        <g stroke="#9a5b6f" strokeWidth="2.2" strokeLinecap="round">
          <path d="M84 98 L73 85" />
          <path d="M97 88 L95 73" />
          <path d="M71 113 L58 111" />
        </g>

        <ellipse cx="210" cy="396" rx="174" ry="8" fill="#6b665d" fillOpacity="0.14" />

        {/* Hair behind the head */}
        <path
          d="M110 128 C89 134 78 158 85 179 C72 194 72 220 87 235 C76 254 85 282 104 288 C112 303 136 305 153 295 L214 288 C231 293 248 278 246 256 C259 241 257 215 244 200 C255 179 248 151 231 136 C231 110 212 89 189 87 C170 76 140 80 127 98 C110 102 104 115 110 128 Z"
          fill="#161513"
        />

        <g stroke="#6b665d" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
          <path d="M97 173 C91 188 95 205 106 213" />
          <path d="M93 239 C91 256 99 271 112 277" />
          <path d="M235 177 C242 192 237 209 229 220" />
          <path d="M159 93 C176 89 195 93 208 104" />
        </g>

        {/* Back arm */}
        <path
          d="M199 248 C222 265 241 307 258 358 L231 368 C216 332 201 300 186 279 Z"
          fill="#9a5b6f"
          stroke="#161513"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M245 364 C256 362 273 368 279 379 C273 385 256 385 243 379 Z"
          fill="#f6f2ea"
          stroke="#161513"
          strokeWidth="2.2"
        />

        {/* Sweater */}
        <path
          d="M127 230 C104 241 89 273 85 320 C83 350 87 377 95 396 L235 396 C233 351 225 292 210 254 C203 237 191 228 180 226 Z"
          fill="#cfa3b0"
          stroke="#161513"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path
          d="M95 396 C89 366 89 328 97 288 C106 318 114 358 127 396 Z"
          fill="#9a5b6f"
          fillOpacity="0.34"
        />
        <path
          d="M193 271 C201 305 208 349 210 396 L235 396 C231 345 222 294 208 258 Z"
          fill="#9a5b6f"
          fillOpacity="0.28"
        />
        <path
          d="M142 260 C148 290 157 324 155 356"
          stroke="#9a5b6f"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Collar */}
        <path
          d="M146 220 C148 237 184 239 189 222 C187 211 180 207 167 207 C155 207 148 211 146 220 Z"
          fill="#cfa3b0"
          stroke="#161513"
          strokeWidth="2.4"
        />

        {/* Neck */}
        <path
          d="M157 194 L156 215 C163 222 176 222 180 214 L178 192 Z"
          fill="#f6f2ea"
          stroke="#161513"
          strokeWidth="2.3"
        />

        {/* Ear */}
        <path
          d="M137 154 C128 154 126 167 132 173 C136 176 140 175 142 172"
          fill="#f6f2ea"
          stroke="#161513"
          strokeWidth="2.3"
        />
        <circle cx="136" cy="173" r="2.7" fill="#9a5b6f" />

        {/* Face */}
        <path
          d="M138 139 C138 113 157 101 178 103 C199 105 212 122 212 149 C212 173 199 194 178 198 C159 201 140 185 138 160 Z"
          fill="#f6f2ea"
          stroke="#161513"
          strokeWidth="2.5"
        />

        <ellipse cx="159" cy="172" rx="9" ry="4.7" fill="#cfa3b0" fillOpacity="0.6" />
        <ellipse cx="201" cy="170" rx="8" ry="4.4" fill="#cfa3b0" fillOpacity="0.6" />

        {/* Eyes and expression */}
        <path d="M156 141 C161 138 169 138 174 140" stroke="#161513" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M189 139 C194 137 200 137 205 140" stroke="#161513" strokeWidth="2.1" strokeLinecap="round" />

        <ellipse cx="166" cy="156" rx="3.6" ry="4.6" fill="#161513" />
        <circle cx="167.3" cy="154.4" r="1.15" fill="#f6f2ea" />
        <ellipse cx="196" cy="155" rx="3.4" ry="4.4" fill="#161513" />
        <circle cx="197.3" cy="153.5" r="1.1" fill="#f6f2ea" />

        <path d="M183 158 C185 163 185 167 182 169" stroke="#161513" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M174 180 C179 184 187 183 191 179" stroke="#161513" strokeWidth="2" strokeLinecap="round" />

        {/* Glasses */}
        <rect x="150" y="144" width="28" height="22" rx="8.5" fill="#f6f2ea" fillOpacity="0.22" stroke="#161513" strokeWidth="2.5" />
        <rect x="184" y="143" width="27" height="22" rx="8.5" fill="#f6f2ea" fillOpacity="0.22" stroke="#161513" strokeWidth="2.5" />
        <path d="M178 153 C180 151 182 151 184 153" stroke="#161513" strokeWidth="2.3" />
        <path d="M150 153 L136 155" stroke="#161513" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M156 150 L160 147 M190 149 L194 146" stroke="#f6f2ea" strokeWidth="1.6" strokeLinecap="round" />

        {/* Front hair and curls */}
        <path
          d="M127 143 C129 115 148 98 176 96 C201 94 218 109 220 134 C210 120 197 113 182 113 C176 124 167 132 155 137 C159 126 161 120 159 115 C146 124 138 134 127 143 Z"
          fill="#161513"
        />
        <path d="M134 137 C123 154 119 179 127 200 C132 211 125 224 117 230" stroke="#161513" strokeWidth="5.8" strokeLinecap="round" />
        <path d="M212 128 C223 143 225 164 218 183" stroke="#161513" strokeWidth="4.4" strokeLinecap="round" />
        <path d="M170 89 C178 79 193 79 202 87" stroke="#161513" strokeWidth="1.8" strokeLinecap="round" />

        {/* Front arm */}
        <path
          d="M121 269 C102 298 100 343 121 366 C142 387 187 389 225 385 L225 364 C193 366 159 362 146 347 C136 334 138 307 148 283"
          fill="#cfa3b0"
          stroke="#161513"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M216 364 L227 364 L227 385 L216 385 Z" fill="#9a5b6f" stroke="#161513" strokeWidth="2.2" />
        <path d="M227 368 C240 366 255 371 261 381 C255 387 238 387 227 383 Z" fill="#f6f2ea" stroke="#161513" strokeWidth="2.3" />

        {/* Laptop */}
        <polygon points="326,388 367,279 227,254 227,388" fill="url(#screenGlow)" />
        <path d="M227 388 L339 388 C343 388 345 392 343 396 L231 396 C225 396 223 388 227 388 Z" fill="#161513" />
        <rect x="242" y="385" width="68" height="3" rx="1.5" fill="#6b665d" />
        <path d="M328 390 L375 279 C377 274 382 273 386 275 C390 277 391 281 389 286 L343 396 L328 396 Z" fill="#161513" />
        <path d="M338 388 L381 283" stroke="#6b665d" strokeWidth="2" strokeLinecap="round" />
        <circle cx="365" cy="334" r="4.2" fill="#f6f2ea" fillOpacity="0.85" />

        {/* Mug and notebook */}
        <rect x="36" y="388" width="66" height="8" rx="2.5" fill="#cfa3b0" stroke="#161513" strokeWidth="2" />
        <line x1="45" y1="392" x2="93" y2="392" stroke="#f6f2ea" strokeWidth="1.4" />
        <path d="M50 357 L83 357 L80 388 C80 391 77 392 73 392 L60 392 C56 392 53 391 53 388 Z" fill="#f6f2ea" stroke="#161513" strokeWidth="2.3" />
        <path d="M52 369 L81 369 L80 380 L53 380 Z" fill="#9a5b6f" />
        <path d="M51 364 C41 364 41 380 52 381" stroke="#161513" strokeWidth="2.3" strokeLinecap="round" />
        <g stroke="#6b665d" strokeWidth="1.7" strokeLinecap="round" opacity="0.7">
          <path d="M62 349 C59 342 65 337 62 330" />
          <path d="M72 347 C69 341 75 336 72 329" />
        </g>

        {/* Desk */}
        <line x1="18" y1="397" x2="402" y2="397" stroke="#161513" strokeWidth="2" />
      </svg>
    </figure>
  );
}

export default HeroIllustration;

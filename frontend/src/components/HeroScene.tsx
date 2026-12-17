
"use client";

import { motion } from "framer-motion";

function CharacterIllustration() {
  return (
    <svg
      viewBox="0 0 500 550"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="A professional character with split male and female hairstyles holding a CV"
    >
      <defs>
        <linearGradient id="suit" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#245454" />
          <stop offset="100%" stopColor="#102F30" />
        </linearGradient>

        <linearGradient id="skin" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#F8D1B5" />
          <stop offset="100%" stopColor="#E8AA87" />
        </linearGradient>

        <linearGradient id="paper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#EDF4F1" />
        </linearGradient>
      </defs>

      {/* Hair behind face */}
      <path
        d="M158 155 Q135 32 245 28 Q355 25 353 151
           L370 292 Q347 330 327 279 L320 170 Z"
        fill="#583B35"
      />

      {/* Female long hair */}
      <path
        d="M310 93 Q385 115 354 218 Q353 275 326 300
           Q309 307 304 282 L310 170 Z"
        fill="#583B35"
      />

      <path
        d="M328 126 Q365 170 336 254"
        stroke="#795248"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
      />

      {/* Male short hairstyle */}
      <path
        d="M158 154 Q125 89 169 48 Q185 29 211 35
           Q224 6 266 26 Q296 35 312 67
           Q280 54 260 72 Q229 89 199 75
           Q187 119 158 154 Z"
        fill="#243B39"
      />

      {/* Neck */}
      <path
        d="M211 224 L211 278 L289 278 L289 224 Z"
        fill="#E8AA87"
      />

      {/* Suit body */}
      <path
        d="M210 264 Q169 266 139 294
           Q105 324 88 520
           L412 520 Q395 324 361 294
           Q331 266 290 264 Z"
        fill="url(#suit)"
      />

      {/* White shirt */}
      <path
        d="M210 265 L250 316 L290 265
           L310 290 L285 375 L215 375 L190 290 Z"
        fill="#F4F7EF"
      />

      {/* Suit lapels */}
      <path
        d="M190 278 L250 337 L222 376 L165 292 Z"
        fill="#2E6460"
      />

      <path
        d="M310 278 L250 337 L278 376 L335 292 Z"
        fill="#2E6460"
      />

      {/* Tie */}
      <path
        d="M238 305 L262 305 L270 333 L250 355 L230 333 Z"
        fill="#FF9B54"
      />

      {/* Face */}
      <ellipse
        cx="250"
        cy="151"
        rx="91"
        ry="105"
        fill="url(#skin)"
      />

      {/* Face details */}
      <g>
        <ellipse cx="216" cy="151" rx="10" ry="13" fill="#FFFFFF" />
        <ellipse cx="218" cy="152" rx="5" ry="8" fill="#243B39" />

        <ellipse cx="284" cy="151" rx="10" ry="13" fill="#FFFFFF" />
        <ellipse cx="282" cy="152" rx="5" ry="8" fill="#243B39" />

        <path
          d="M199 132 Q216 120 232 132"
          stroke="#49332F"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M268 132 Q284 120 301 132"
          stroke="#583B35"
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M250 158 Q243 177 250 180"
          stroke="#D99477"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />

        <path
          d="M229 195 Q250 216 271 195"
          stroke="#A94E49"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />

        <ellipse cx="194" cy="181" rx="13" ry="7" fill="#E99588" opacity="0.35" />
        <ellipse cx="306" cy="181" rx="13" ry="7" fill="#E99588" opacity="0.35" />
      </g>

      {/* Male hair fringe */}
      <path
        d="M159 147 Q153 87 201 63
           Q212 56 225 61 Q206 94 193 116
           Q179 137 159 147 Z"
        fill="#243B39"
      />

      {/* Female side-parted hair */}
      <path
        d="M269 47 Q329 41 345 108
           Q344 126 326 145
           Q322 96 290 82 Z"
        fill="#583B35"
      />

      {/* CV paper */}
      <rect
        x="166"
        y="335"
        width="168"
        height="178"
        rx="5"
        fill="url(#paper)"
        stroke="#D5E2DC"
        strokeWidth="2"
      />

      <text
        x="250"
        y="363"
        textAnchor="middle"
        fontSize="17"
        fontWeight="bold"
        fill="#153C3C"
      >
        MY CV
      </text>

      <circle cx="199" cy="397" r="15" fill="#B9D7D0" />
      <circle cx="199" cy="392" r="6" fill="#377D7B" />
      <path d="M188 406 Q199 393 210 406" fill="#377D7B" />

      {/* CV lines */}
      <g stroke="#C8D8D2" strokeWidth="5" strokeLinecap="round">
        <path d="M225 390 H306" />
        <path d="M225 403 H296" />
        <path d="M183 432 H315" />
        <path d="M183 449 H300" />
        <path d="M183 466 H310" />
        <path d="M183 483 H276" />
      </g>

      <path
        d="M184 498 H225"
        stroke="#FF9B54"
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* Hands */}
      <path
        d="M165 440 Q143 428 132 445
           Q125 456 140 466 L167 473
           Q177 469 177 458 Z"
        fill="#E8AA87"
        stroke="#D99477"
        strokeWidth="2"
      />

      <path
        d="M335 440 Q357 428 368 445
           Q375 456 360 466 L333 473
           Q323 469 323 458 Z"
        fill="#E8AA87"
        stroke="#D99477"
        strokeWidth="2"
      />

      {/* Sleeves */}
      <path
        d="M137 303 Q105 328 112 414
           L155 427 L177 380 L164 325 Z"
        fill="#153C3C"
      />

      <path
        d="M363 303 Q395 328 388 414
           L345 427 L323 380 L336 325 Z"
        fill="#153C3C"
      />

      {/* Cuffs */}
      <path d="M145 407 L171 416 L163 438 L138 427 Z" fill="#F4F7EF" />
      <path d="M355 407 L329 416 L337 438 L362 427 Z" fill="#F4F7EF" />

      <circle cx="250" cy="493" r="5" fill="#42736D" />
    </svg>
  );
}

function JobCard({
  title,
  company,
  score,
  className,
  delay,
}: {
  title: string;
  company: string;
  score: string;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      className={`absolute z-10 w-40 rounded-2xl border border-[#8ED6C5]/30 bg-[#245454] p-3 shadow-xl sm:w-44 sm:p-4 ${className}`}
      animate={{ y: [0, -10, 0] }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="mb-2 flex items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#8ED6C5]/20 text-lg text-[#8ED6C5]">
          ✦
        </div>

        <div>
          <p className="text-sm font-bold text-[#F4F7EF]">{title}</p>
          <p className="text-xs text-[#B4D0C9]">{company}</p>
        </div>
      </div>

      <div className="text-base font-bold text-[#FF9B54]">
        {score} Match
      </div>
    </motion.div>
  );
}

export default function HeroScene() {
  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[650px] sm:h-[540px]">

      {/* Character */}
      <motion.div
        className="absolute inset-x-[12%] bottom-0 top-0"
        animate={{ y: [0, -5, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <CharacterIllustration />
      </motion.div>

      {/* UI Designer card - upper left */}
      <JobCard
        title="UI Designer"
        company="Creative Studio"
        score="92%"
        className="left-0 top-[5%] -rotate-3"
        delay={0}
      />

      {/* Frontend Developer card - lower right */}
      <JobCard
        title="Frontend Developer"
        company="Tech Company"
        score="89%"
        className="right-0 top-[78%] rotate-3"
        delay={1}
      />

      {/* Decorative accents */}
      <motion.div
        className="absolute right-[15%] top-[12%] h-4 w-4 rounded-full bg-[#8ED6C5]"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <motion.div
        className="absolute bottom-[22%] left-[8%] h-3 w-3 rounded-full bg-[#FF9B54]"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      />
    </div>
  );
}

interface WhyChooseUsIllustrationProps {
  className?: string;
  label: string;
}

/**
 * Editorial SVG illustration depicting a traditional Vedic astrologer seated
 * on a carved wooden choki with a brass armillary sphere, lit diya, tied
 * manuscripts, and an open Kundli/Panchang granth.
 */
export function WhyChooseUsIllustration({
  className,
  label,
}: WhyChooseUsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 440 410"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id="wcu-halo" cx="50%" cy="44%" r="46%">
          <stop offset="0%" stopColor="#F9A03F" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#F9A03F" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#F9A03F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wcu-brass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4D58D" />
          <stop offset="50%" stopColor="#C9963B" />
          <stop offset="100%" stopColor="#8C5E1A" />
        </linearGradient>
        <linearGradient id="wcu-carrot" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFB15C" />
          <stop offset="60%" stopColor="#F9A03F" />
          <stop offset="100%" stopColor="#C96F18" />
        </linearGradient>
        <linearGradient id="wcu-robe" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FAF6F0" />
          <stop offset="100%" stopColor="#DFD5C8" />
        </linearGradient>
        <linearGradient id="wcu-wood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8A4B24" />
          <stop offset="100%" stopColor="#4A2410" />
        </linearGradient>
        <radialGradient id="wcu-flame" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="45%" stopColor="#FFD5A2" />
          <stop offset="100%" stopColor="#F9A03F" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle celestial halo & astrolabe orbit behind astrologer */}
      <circle cx="225" cy="175" r="168" fill="url(#wcu-halo)" />
      <circle
        cx="225"
        cy="170"
        r="134"
        stroke="#F9A03F"
        strokeOpacity="0.22"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <circle
        cx="225"
        cy="170"
        r="112"
        stroke="#FFE5C7"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
      {/* Subtle constellation stars */}
      <g fill="#FFE5C7" fillOpacity="0.55">
        <path d="M118 76 L120 82 L126 84 L120 86 L118 92 L116 86 L110 84 L116 82 Z" />
        <path d="M334 86 L335.5 90.5 L340 92 L335.5 93.5 L334 98 L332.5 93.5 L328 92 L332.5 90.5 Z" />
        <circle cx="148" cy="54" r="1.6" />
        <circle cx="302" cy="58" r="1.6" />
        <circle cx="95" cy="138" r="1.4" />
        <circle cx="352" cy="136" r="1.4" />
      </g>

      {/* Carved Wooden Choki / Platform */}
      <g>
        {/* Legs */}
        <rect x="66" y="294" width="18" height="30" rx="5" fill="#3B1B0B" />
        <ellipse cx="75" cy="324" rx="11" ry="4" fill="#2A1207" />
        <rect x="356" y="294" width="18" height="30" rx="5" fill="#3B1B0B" />
        <ellipse cx="365" cy="324" rx="11" ry="4" fill="#2A1207" />

        {/* Platform top surface (perspective trapezoid) */}
        <polygon
          points="72,226 368,226 402,272 38,272"
          fill="#6E3919"
          stroke="#C9963B"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <polygon
          points="84,232 356,232 384,266 56,266"
          fill="#592C12"
          stroke="#C9963B"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Front apron */}
        <rect
          x="38"
          y="272"
          width="364"
          height="24"
          rx="3"
          fill="url(#wcu-wood)"
          stroke="#C9963B"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        {/* Decorative celestial motifs along apron */}
        <g stroke="#E8BE67" strokeOpacity="0.55" strokeWidth="1.1" fill="none">
          <circle cx="96" cy="284" r="4.5" />
          <path d="M138 279 A5 5 0 1 0 138 289 A3.5 3.5 0 1 1 138 279 Z" />
          <path d="M180 278 L182 282.5 L186.5 284 L182 285.5 L180 290 L178 285.5 L173.5 284 L178 282.5 Z" />
          <circle cx="220" cy="284" r="4.5" />
          <path d="M260 278 L262 282.5 L266.5 284 L262 285.5 L260 290 L258 285.5 L253.5 284 L258 282.5 Z" />
          <path d="M302 279 A5 5 0 1 1 302 289 A3.5 3.5 0 1 0 302 279 Z" />
          <circle cx="344" cy="284" r="4.5" />
        </g>

        {/* Maroon & gold meditation cushion (asan) */}
        <polygon
          points="142,235 304,235 322,258 124,258"
          fill="#6E0505"
          stroke="#E8BE67"
          strokeWidth="1.4"
        />
        <polygon
          points="150,238 296,238 310,254 136,254"
          fill="#951010"
        />
      </g>

      {/* Seated Astrologer */}
      <g>
        {/* Cross-legged lower body / dhoti */}
        <path
          d="M144 242 C136 226 154 212 184 212 L262 212 C292 212 310 226 302 242 C296 254 274 256 223 256 C172 256 150 254 144 242 Z"
          fill="url(#wcu-robe)"
          stroke="#C8BCB0"
          strokeWidth="1.2"
        />
        {/* Dhoti folds */}
        <path
          d="M158 232 Q194 244 224 236 Q256 244 288 232"
          stroke="#C4B6A6"
          strokeWidth="1.5"
          fill="none"
        />
        <path
          d="M172 246 Q223 252 274 246"
          stroke="#C4B6A6"
          strokeWidth="1.4"
          fill="none"
        />

        {/* Torso / Kurta */}
        <path
          d="M176 144 C176 130 194 122 223 122 C252 122 270 130 270 144 L278 214 C278 222 260 226 223 226 C186 226 168 222 168 214 Z"
          fill="url(#wcu-robe)"
          stroke="#C8BCB0"
          strokeWidth="1.2"
        />
        {/* Arms */}
        <path
          d="M176 142 C156 160 152 192 166 212 C176 224 198 226 216 224"
          fill="url(#wcu-robe)"
          stroke="#C8BCB0"
          strokeWidth="1.2"
        />
        <path
          d="M270 142 C290 160 294 192 280 212 C270 224 248 226 230 224"
          fill="url(#wcu-robe)"
          stroke="#C8BCB0"
          strokeWidth="1.2"
        />

        {/* Carrot-orange Angavastram Sash over left (viewer's right) shoulder */}
        <path
          d="M242 123 C258 126 270 134 272 146 L278 212 C278 224 264 234 242 238 L236 224 C248 214 252 184 246 146 Z"
          fill="url(#wcu-carrot)"
          stroke="#B55D0D"
          strokeWidth="1"
        />
        <path
          d="M249 144 Q260 176 254 216"
          stroke="#FFE5C7"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          fill="none"
        />

        {/* V-neck drape */}
        <path
          d="M202 124 L223 158 L244 124"
          stroke="#B8AA9B"
          strokeWidth="1.5"
          fill="none"
        />

        {/* Rudraksha Mala Beads */}
        <g fill="#4E2A17" stroke="#2D160A" strokeWidth="0.6">
          <circle cx="204" cy="134" r="2.6" />
          <circle cx="208" cy="143" r="2.6" />
          <circle cx="213" cy="151" r="2.6" />
          <circle cx="220" cy="156" r="2.6" />
          <circle cx="227" cy="156" r="2.6" />
          <circle cx="234" cy="151" r="2.6" />
          <circle cx="239" cy="143" r="2.6" />
          <circle cx="243" cy="134" r="2.6" />
          <circle cx="210" cy="158" r="2.4" />
          <circle cx="217" cy="165" r="2.4" />
          <circle cx="223" cy="168" r="2.6" />
          <circle cx="230" cy="165" r="2.4" />
          <circle cx="237" cy="158" r="2.4" />
        </g>

        {/* Clasped hands */}
        <ellipse
          cx="223"
          cy="223"
          rx="20"
          ry="9"
          fill="#E2A97E"
          stroke="#B67B52"
          strokeWidth="1"
        />
        <path
          d="M212 221 Q223 226 234 221"
          stroke="#B67B52"
          strokeWidth="1"
          fill="none"
        />

        {/* Neck & Head */}
        <rect x="213" y="108" width="20" height="18" rx="6" fill="#D99B70" />
        {/* Hair behind ears */}
        <path
          d="M196 86 C194 64 206 54 223 54 C240 54 252 64 250 86 L252 108 C248 112 244 110 242 104 L204 104 C202 110 198 112 194 108 Z"
          fill="#3E4246"
        />
        {/* Face */}
        <path
          d="M203 78 C203 64 212 58 223 58 C234 58 243 64 243 78 L242 96 C242 108 232 115 223 115 C214 115 204 108 204 96 Z"
          fill="#E5AA80"
          stroke="#BE825A"
          strokeWidth="1"
        />
        {/* Silver hair top */}
        <path
          d="M202 78 C202 62 212 56 223 56 C234 56 244 62 244 78 C238 69 231 66 223 66 C215 66 208 69 202 78 Z"
          fill="#6E7378"
        />
        {/* Gold earrings */}
        <circle cx="201" cy="94" r="3.2" stroke="#E8BE67" strokeWidth="1.5" fill="none" />
        <circle cx="245" cy="94" r="3.2" stroke="#E8BE67" strokeWidth="1.5" fill="none" />

        {/* Tilak (triple horizontal + red vertical) */}
        <line x1="213" y1="71" x2="233" y2="71" stroke="#FFFDF9" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="214" y1="74.5" x2="232" y2="74.5" stroke="#FFFDF9" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M223 67 L223 77" stroke="#B92727" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="223" cy="78" r="1.5" fill="#F9A03F" />

        {/* Eyes & Brows */}
        <path d="M210 83 Q215 80 219 83" stroke="#3D2B22" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <path d="M227 83 Q231 80 236 83" stroke="#3D2B22" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        <circle cx="215" cy="86" r="1.5" fill="#2A1B14" />
        <circle cx="231" cy="86" r="1.5" fill="#2A1B14" />

        {/* White mustache & beard */}
        <path
          d="M204 97 C206 110 214 116 223 116 C232 116 240 110 242 97 C236 104 230 106 223 106 C216 106 210 104 204 97 Z"
          fill="#E5E7E9"
        />
        <path
          d="M213 98 Q218 94 223 97 Q228 94 233 98 Q228 101 223 99 Q218 101 213 98 Z"
          fill="#FFFFFF"
        />
      </g>

      {/* Brass Armillary Sphere (Left side of choki) */}
      <g>
        {/* Base */}
        <ellipse cx="76" cy="252" rx="22" ry="6" fill="url(#wcu-brass)" />
        <path d="M64 250 L70 228 L82 228 L88 250 Z" fill="url(#wcu-brass)" />
        <rect x="73" y="218" width="6" height="12" fill="#B6842D" />
        {/* Outer meridian ring */}
        <circle
          cx="76"
          cy="176"
          r="42"
          stroke="url(#wcu-brass)"
          strokeWidth="4.5"
          fill="none"
        />
        <circle
          cx="76"
          cy="176"
          r="33"
          stroke="#E8BE67"
          strokeWidth="2.5"
          fill="none"
        />
        {/* Tilted ecliptic ellipses */}
        <ellipse
          cx="76"
          cy="176"
          rx="32"
          ry="13"
          transform="rotate(-28 76 176)"
          stroke="#C9963B"
          strokeWidth="2.2"
          fill="none"
        />
        <ellipse
          cx="76"
          cy="176"
          rx="32"
          ry="13"
          transform="rotate(28 76 176)"
          stroke="#F4D58D"
          strokeWidth="2"
          fill="none"
        />
        {/* Axis rod & central sphere */}
        <line
          x1="50"
          y1="202"
          x2="104"
          y2="148"
          stroke="#F4D58D"
          strokeWidth="2"
        />
        <polygon points="104,148 97,150 102,155" fill="#F4D58D" />
        <circle cx="76" cy="176" r="7" fill="url(#wcu-brass)" />
        {/* Trident finial */}
        <path
          d="M76 134 L76 118 M70 124 C70 130 82 130 82 124"
          stroke="#E8BE67"
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Brass Offering Bowls on Choki */}
      <g>
        <path d="M196 254 L201 264 L225 264 L230 254 Z" fill="url(#wcu-brass)" />
        <ellipse cx="213" cy="254" rx="17" ry="4" fill="#FBF6EC" stroke="#C9963B" strokeWidth="1" />
        <path d="M292 252 L296 261 L316 261 L320 252 Z" fill="url(#wcu-brass)" />
        <ellipse cx="306" cy="252" rx="14" ry="3.5" fill="#FBF6EC" stroke="#C9963B" strokeWidth="1" />
      </g>

      {/* Brass Standing Diya / Lamp (Right side of choki) */}
      <g>
        <ellipse cx="364" cy="252" rx="16" ry="4.5" fill="url(#wcu-brass)" />
        <rect x="361" y="200" width="6" height="52" rx="2" fill="url(#wcu-brass)" />
        <ellipse cx="364" cy="200" rx="18" ry="5.5" fill="#C9963B" stroke="#F4D58D" strokeWidth="1" />
        <path d="M348 199 Q364 208 380 199" fill="#8C5E1A" />
        {/* Glowing flame */}
        <circle cx="364" cy="184" r="18" fill="url(#wcu-flame)" />
        <path
          d="M364 170 C369 179 370 189 364 194 C358 189 359 179 364 170 Z"
          fill="#F9A03F"
        />
        <path
          d="M364 176 C367 182 367 189 364 192 C361 189 361 182 364 176 Z"
          fill="#FFFDF5"
        />
      </g>

      {/* Tied Parchment Manuscripts Stack (Bottom-left) */}
      <g>
        <polygon points="22,340 88,320 132,344 66,366" fill="#C7B28E" />
        <polygon points="22,334 88,314 132,338 66,360" fill="#D9C6A3" />
        <polygon points="22,328 88,308 132,332 66,354" fill="#E8D8B9" />
        <polygon
          points="22,322 88,302 132,326 66,348"
          fill="#F5E9CE"
          stroke="#B59B72"
          strokeWidth="1"
        />
        {/* Red sacred cord & knot */}
        <line x1="54" y1="312" x2="99" y2="337" stroke="#B92727" strokeWidth="2.2" />
        <line x1="44" y1="335" x2="110" y2="314" stroke="#B92727" strokeWidth="2.2" />
        <circle cx="77" cy="325" r="3.5" fill="#951010" />
      </g>

      {/* Open Kundli / Panchang Granth (Bottom-center/right) */}
      <g>
        {/* Book cover */}
        <polygon
          points="146,316 254,316 266,386 124,386"
          fill="#490303"
          stroke="#C9963B"
          strokeWidth="1.2"
        />
        <polygon
          points="254,316 362,316 384,386 242,386"
          fill="#490303"
          stroke="#C9963B"
          strokeWidth="1.2"
        />
        {/* Left page */}
        <polygon
          points="152,318 252,321 250,380 132,380"
          fill="#FBF6EC"
          stroke="#D6C6AA"
          strokeWidth="1"
        />
        {/* Right page */}
        <polygon
          points="256,321 356,318 376,380 258,380"
          fill="#F7EFE0"
          stroke="#D6C6AA"
          strokeWidth="1"
        />
        {/* Spine crease */}
        <line x1="254" y1="320" x2="254" y2="383" stroke="#8C5E1A" strokeWidth="2" />

        {/* North Indian Kundli Chart on Left Page */}
        <g transform="translate(168 330)" stroke="#6E0505" strokeWidth="1" fill="none">
          <rect x="0" y="0" width="60" height="40" />
          <line x1="0" y1="0" x2="60" y2="40" />
          <line x1="60" y1="0" x2="0" y2="40" />
          <polygon points="30,0 60,20 30,40 0,20" />
        </g>

        {/* Circular Planetary Chakra on Right Page */}
        <g transform="translate(310 350)" stroke="#245B8F" strokeWidth="1" fill="none">
          <circle cx="0" cy="0" r="22" />
          <circle cx="0" cy="0" r="14" stroke="#C9963B" />
          <line x1="-22" y1="0" x2="22" y2="0" />
          <line x1="0" y1="-22" x2="0" y2="22" />
          <line x1="-15" y1="-15" x2="15" y2="15" />
          <line x1="15" y1="-15" x2="-15" y2="15" />
          <circle cx="0" cy="0" r="3" fill="#F9A03F" stroke="none" />
        </g>
      </g>
    </svg>
  );
}

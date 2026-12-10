export function AvatarThumbnail({ size = 'md', className = '' }) {
  const sizeClasses =
    size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8';

  return (
    <div
      className={`${sizeClasses} overflow-hidden rounded-full bg-[#EBD5C1] ring-1 ring-[#231A14]/15 ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect width="120" height="120" fill="#EBD5C1" />
        <circle cx="60" cy="48" r="24" fill="#F2D7C4" />
        {/* Shoulders / Crewneck */}
        <path
          d="M18 122C22 92 38 80 60 80C82 80 98 92 102 122H18Z"
          fill="#231A14"
        />
        {/* Neck */}
        <rect x="51" y="67" width="18" height="18" rx="8" fill="#C98E6B" />
        {/* Face */}
        <ellipse cx="60" cy="49" rx="20" ry="23" fill="#D99E7B" />
        {/* Hair */}
        <path
          d="M39 45C39 28 49 20 61 20C74 20 82 29 81 45C78 36 72 32 61 32C49 32 43 36 39 45Z"
          fill="#231A14"
        />
        {/* Subtle beard & smile */}
        <path
          d="M44 55C46 66 53 71 60 71C67 71 74 66 76 55C73 61 67 64 60 64C53 64 47 61 44 55Z"
          fill="#231A14"
          fillOpacity="0.85"
        />
        <circle cx="52.5" cy="47" r="2" fill="#231A14" />
        <circle cx="67.5" cy="47" r="2" fill="#231A14" />
        <path
          d="M54 57C56.5 59.5 63.5 59.5 66 57"
          stroke="#FAF7F2"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function PortraitCutout({ variant = 'hero' }) {
  const isAbout = variant === 'about';

  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <div className="relative mx-auto aspect-[4/4.6] w-[260px] overflow-hidden rounded-t-full rounded-b-[2rem] border border-[#231A14]/10 bg-[#EBD5C1] shadow-inner sm:w-[285px]">
        {/* Warm studio light halo */}
        <div
          aria-hidden="true"
          className="absolute inset-x-6 top-8 h-48 rounded-full bg-[#FAF7F2]/35 blur-2xl"
        />

        {/* Editorial Developer Portrait Vector */}
        <svg
          viewBox="0 0 320 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Chandan Kumar portrait illustration"
          className="relative z-10 h-full w-full"
        >
          {/* Subtle terracotta studio rim accent */}
          <circle cx="160" cy="145" r="98" fill="#B84A27" fillOpacity="0.08" />

          {/* Torso / Minimalist Espresso Crewneck */}
          <path
            d="M46 380C52 292 94 256 160 256C226 256 268 292 274 380H46Z"
            fill="#231A14"
          />
          {/* Subtle Terracotta collar detail / studio fold */}
          <path
            d="M126 260C138 276 182 276 194 260"
            stroke="#3C2D23"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {isAbout && (
            <path
              d="M98 318L128 380M222 318L192 380"
              stroke="#34261D"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}

          {/* Neck & Shadow */}
          <rect x="137" y="210" width="46" height="58" rx="22" fill="#C78C68" />
          <path
            d="M137 224C146 236 174 236 183 224V212H137V224Z"
            fill="#AD724F"
            fillOpacity="0.55"
          />

          {/* Ears */}
          <ellipse cx="105" cy="166" rx="9" ry="15" fill="#C98E6B" />
          <ellipse cx="215" cy="166" rx="9" ry="15" fill="#C98E6B" />

          {/* Head */}
          <path
            d="M107 148C107 104 128 84 160 84C192 84 213 104 213 148C213 196 189 224 160 224C131 224 107 196 107 148Z"
            fill="#D89B77"
          />

          {/* Warm cheek highlight */}
          <ellipse cx="132" cy="175" rx="12" ry="7" fill="#E3AD8C" fillOpacity="0.6" />
          <ellipse cx="188" cy="175" rx="12" ry="7" fill="#E3AD8C" fillOpacity="0.6" />

          {/* Hair */}
          <path
            d="M104 148C101 102 124 72 162 72C202 72 220 100 216 146C212 124 198 112 178 110C152 108 138 116 124 114C112 112 107 126 104 148Z"
            fill="#231A14"
          />
          <path
            d="M126 88C144 77 174 78 192 90"
            stroke="#3B2C23"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Eyebrows */}
          <path
            d="M127 142C133 138 142 138 148 141"
            stroke="#231A14"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M172 141C178 138 187 138 193 142"
            stroke="#231A14"
            strokeWidth="3.8"
            strokeLinecap="round"
          />

          {/* Glasses (clean editorial thin espresso frame) */}
          <rect
            x="122"
            y="147"
            width="31"
            height="21"
            rx="7"
            stroke="#231A14"
            strokeWidth="2.8"
            fill="#FAF7F2"
            fillOpacity="0.16"
          />
          <rect
            x="167"
            y="147"
            width="31"
            height="21"
            rx="7"
            stroke="#231A14"
            strokeWidth="2.8"
            fill="#FAF7F2"
            fillOpacity="0.16"
          />
          <path d="M153 156H167" stroke="#231A14" strokeWidth="2.6" />

          {/* Eyes */}
          <circle cx="137.5" cy="157.5" r="3.4" fill="#231A14" />
          <circle cx="182.5" cy="157.5" r="3.4" fill="#231A14" />
          <circle cx="138.8" cy="156.2" r="1" fill="#FAF7F2" />
          <circle cx="183.8" cy="156.2" r="1" fill="#FAF7F2" />

          {/* Nose */}
          <path
            d="M160 155V176C160 179 164 180 166 179"
            stroke="#A86D4A"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Groomed Beard & Warm Smile */}
          <path
            d="M111 174C115 206 135 225 160 225C185 225 205 206 209 174C202 189 185 200 160 200C135 200 118 189 111 174Z"
            fill="#231A14"
            fillOpacity="0.9"
          />
          <path
            d="M144 189C150 197 170 197 176 189"
            stroke="#FAF7F2"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

import { cn } from "@/lib/cn";

export function Hero3DFallback({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center rounded-xl border border-hairline/80 bg-surface/80 p-6 backdrop-blur-sm",
        className
      )}
    >
      <svg
        viewBox="0 0 360 320"
        role="img"
        aria-label="Modular distributed systems isometric architecture diagram showing Client, API Gateway, Compute Services, and Data Layer"
        className="h-auto w-full max-w-[320px]"
      >
        <title>Modular Software Architecture Sculpture</title>
        {/* Vertical signal conduits */}
        <g stroke="#2446C8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.55">
          <line x1="180" y1="62" x2="180" y2="255" />
          <line x1="126" y1="138" x2="126" y2="232" />
          <line x1="234" y1="138" x2="234" y2="232" />
        </g>

        {/* Base: Data Layer */}
        <g>
          <polygon points="180,214 294,252 180,290 66,252" fill="#161C24" stroke="#38424F" strokeWidth="1.4" />
          <ellipse cx="144" cy="248" rx="22" ry="11" fill="#168252" opacity="0.88" />
          <ellipse cx="216" cy="248" rx="20" ry="10" fill="#E8871C" opacity="0.88" />
        </g>

        {/* Mid-Lower: Compute Services */}
        <g>
          <polygon points="180,152 284,186 180,220 76,186" fill="#EEF1FB" stroke="#2446C8" strokeWidth="1.4" />
          <polygon points="130,174 166,186 130,198 94,186" fill="#E8871C" />
          <polygon points="180,166 218,179 180,192 142,179" fill="#2446C8" />
          <polygon points="230,174 266,186 230,198 194,186" fill="#168252" />
        </g>

        {/* Mid-Upper: API Gateway */}
        <g>
          <polygon points="180,96 274,128 180,160 86,128" fill="#FFFFFF" stroke="#C7C9C2" strokeWidth="1.4" />
          <ellipse cx="180" cy="128" rx="34" ry="15" fill="none" stroke="#2446C8" strokeWidth="2" />
        </g>

        {/* Top: Client Edge */}
        <g>
          <polygon points="180,36 268,66 180,96 92,66" fill="#FAFAF7" stroke="#2446C8" strokeWidth="1.6" />
          <circle cx="180" cy="66" r="5" fill="#2446C8" />
        </g>
      </svg>
    </div>
  );
}

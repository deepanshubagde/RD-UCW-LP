interface DharmaOrnamentProps {
  tone?: 'gold' | 'dark';
  className?: string;
}

export function DharmaChakraIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="16.5" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="24" cy="24" r="12.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
      <circle cx="24" cy="24" r="4.5" stroke="currentColor" strokeWidth="2" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 24 + Math.cos(rad) * 4.5;
        const y1 = 24 + Math.sin(rad) * 4.5;
        const x2 = 24 + Math.cos(rad) * 16.5;
        const y2 = 24 + Math.sin(rad) * 16.5;
        const tipX = 24 + Math.cos(rad) * 20.5;
        const tipY = 24 + Math.sin(rad) * 20.5;
        return (
          <g key={angle}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx={tipX} cy={tipY} r="1.5" fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}

export function DharmaDivider({ tone = 'gold', className = '' }: DharmaOrnamentProps) {
  const lineClass = tone === 'gold' ? 'from-transparent via-[#EFBD59]/60 to-[#EFBD59]/20' : 'from-transparent via-[#9A6B13]/45 to-[#9A6B13]/15';
  const lineClassRight = tone === 'gold' ? 'from-[#EFBD59]/20 via-[#EFBD59]/60 to-transparent' : 'from-[#9A6B13]/15 via-[#9A6B13]/45 to-transparent';
  const iconColor = tone === 'gold' ? 'text-[#EFBD59]' : 'text-[#9A6B13]';

  return (
    <div
      className={`flex items-center justify-center gap-4 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px flex-1 bg-gradient-to-r ${lineClass}`} />
      <DharmaChakraIcon className={`w-6 h-6 shrink-0 ${iconColor}`} />
      <span className={`h-px flex-1 bg-gradient-to-r ${lineClassRight}`} />
    </div>
  );
}

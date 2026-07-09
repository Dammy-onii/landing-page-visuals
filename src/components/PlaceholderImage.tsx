interface PlaceholderImageProps {
  className?: string;
  aspectRatio?: string;
  label?: string;
}

export default function PlaceholderImage({ className = '', aspectRatio = '4/3', label }: PlaceholderImageProps) {
  return (
    <div
      className={`img-placeholder w-full overflow-hidden ${className}`}
      style={{ aspectRatio }}
      aria-label={label ?? 'Image placeholder'}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-30">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        {label && <span className="text-xs tracking-widest uppercase">{label}</span>}
      </div>
    </div>
  );
}

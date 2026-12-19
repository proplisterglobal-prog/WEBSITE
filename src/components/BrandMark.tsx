interface BrandMarkProps {
  variant?: 'navbar' | 'full';
  className?: string;
}

export function BrandMark({ variant = 'navbar', className = '' }: BrandMarkProps) {
  if (variant === 'full') {
    return (
      <img
        src="/images/proplister-logo-full-dark.png"
        alt="Proplister Global — Unlock Your Dreams with Us"
        className={`h-16 w-auto object-contain sm:h-20 ${className}`}
      />
    );
  }

  return (
    <img
      src="/images/proplister-logo-horizontal.png"
      alt="Proplister Global"
      className={`h-10 w-auto object-contain sm:h-11 ${className}`}
    />
  );
}

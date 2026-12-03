interface CountryFlagProps {
  countryCode: string | null | undefined;
  countryName?: string;
  className?: string;
}

export function CountryFlag({ countryCode, countryName, className }: CountryFlagProps) {
  const code = countryCode?.toUpperCase();
  if (!code || !/^[A-Z]{2}$/.test(code)) return null;

  const flag = String.fromCodePoint(
    ...[...code].map(character => 0x1f1e6 + character.charCodeAt(0) - 65),
  );

  return (
    <span
      className={`country-flag${className ? ` ${className}` : ""}`}
      role="img"
      aria-label={countryName ? `Flag of ${countryName}` : `Flag of ${code}`}
    >
      {flag}
    </span>
  );
}

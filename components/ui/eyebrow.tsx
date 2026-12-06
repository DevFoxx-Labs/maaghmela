type EyebrowProps = {
  children: React.ReactNode;
  /** Adds the short saffron rule after the text, as in "EXPLORE MAGH MELA ——". */
  rule?: boolean;
  className?: string;
};

export function Eyebrow({ children, rule = false, className = "text-saffron-text" }: EyebrowProps) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span>{children}</span>
      {rule && <span aria-hidden="true" className="mm-rule h-px w-10 bg-current" />}
    </p>
  );
}

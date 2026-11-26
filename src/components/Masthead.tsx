interface MastheadProps {
  title: string;
  subtitle?: string;
}

export function Masthead({ title, subtitle }: MastheadProps) {
  return (
    <div className="masthead">
      <div className="masthead-contents">
        <div className="w-full">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

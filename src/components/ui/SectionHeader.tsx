'use client';

interface SectionHeaderProps {
  label?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'steel' | 'teal';
}

export function SectionHeader({
  label,
  title,
  titleHighlight,
  description,
  align = 'center',
  theme = 'steel',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const themeColors = {
    steel: {
      label: 'text-steel-400',
      highlight: 'text-steel-400',
    },
    teal: {
      label: 'text-teal-400',
      highlight: 'text-teal-400',
    },
  };

  return (
    <div className={`max-w-2xl ${alignClass} mb-16 md:mb-24`}>
      {label && (
        <span
          className={`${themeColors[theme].label} text-sm uppercase tracking-widest mb-4 block`}
        >
          {label}
        </span>
      )}
      <h2 className="text-responsive-2xl font-display font-bold mb-6">
        <span className="text-white">{title} </span>
        {titleHighlight && (
          <span className={themeColors[theme].highlight}>{titleHighlight}</span>
        )}
      </h2>
      {description && (
        <p className="text-responsive-base text-steel-300">{description}</p>
      )}
    </div>
  );
}

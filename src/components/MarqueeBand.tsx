interface MarqueeItem {
  readonly label: string;
  readonly accent: boolean;
}

interface MarqueeBandProps {
  items: readonly MarqueeItem[];
  direction?: 'left' | 'right';
  dark?: boolean;
}

export function MarqueeBand({
  items,
  direction = 'left',
  dark = false,
}: MarqueeBandProps) {
  return (
    <div
      className={`marquee-band${dark ? ' marquee-band--dark' : ''}`}
      aria-hidden="true"
    >
      <div className="marquee-track" data-marquee-dir={direction}>
        {[0, 1, 2].map((groupIdx) => (
          <div className="marquee-group" key={groupIdx}>
            {items.map((item) => (
              <span
                key={`${groupIdx}-${item.label}`}
                className={`marquee-item${
                  item.accent ? ' marquee-item--accent' : ''
                }`}
              >
                {item.label} <span className="marquee-dot" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

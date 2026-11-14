// Hand-drawn line illustrations for the inn's highlights, styled like pencil sketches.
const highlights = [
  {
    label: "Restful AC Rooms",
    art: <>
      <rect x="52" y="14" width="56" height="16" rx="3" /><path d="M56 25h48M58 30v3M70 30v4M82 30v3M94 30v4M102 30v3" />
      <path d="M30 96V62c0-4 3-7 7-7h86c4 0 7 3 7 7v34M30 80h100M30 96v6M130 96v6" />
      <path d="M38 70c0-6 4-9 10-9h18c6 0 9 3 9 9M84 70c0-6 3-9 9-9h18c6 0 10 3 10 9" />
      <path d="M38 80c8-4 20-6 40-6s36 2 52 6" />
    </>,
  },
  {
    label: "Hot Water, Always",
    art: <>
      <path d="M40 104V20c0-6 4-10 10-10h30c6 0 10 4 10 10v10" />
      <path d="M78 30h24c3 0 4 2 4 4v2H74v-2c0-2 2-4 4-4Z" />
      <path d="M78 44l-4 10M86 44l-1 12M94 44l2 11M102 44l5 9M82 62l-2 8M92 62l1 10M100 60l4 8" />
      <path d="M118 56c-4-6 4-8 0-14M126 60c-4-6 4-8 0-14" />
      <path d="M28 104h104" />
    </>,
  },
  {
    label: "Wi-Fi for Guests",
    art: <>
      <path d="M50 88V58c0-3 2-5 5-5h50c3 0 5 2 5 5v30" /><path d="M58 60h44v24H58z" />
      <path d="M38 88h84l-6 8H44Z" /><path d="M74 92h12" />
      <path d="M62 34c11-10 25-10 36 0M68 41c7-6 17-6 24 0M74 48c3-3 9-3 12 0" />
      <circle cx="80" cy="52" r="1.6" />
    </>,
  },
  {
    label: "Parking on Site",
    art: <>
      <path d="M26 82v-12c0-4 3-6 6-7l14-4 12-14c3-3 6-4 10-4h28c4 0 7 2 9 5l10 13 14 3c4 1 7 4 7 8v12" />
      <path d="M26 82h12M60 82h40M122 82h12" /><circle cx="49" cy="83" r="10" /><circle cx="111" cy="83" r="10" />
      <circle cx="49" cy="83" r="3" /><circle cx="111" cy="83" r="3" />
      <path d="M62 58l8-11h14v11ZM90 47h8l8 11H90Z" /><path d="M20 98h120" />
      <rect x="120" y="14" width="22" height="22" rx="3" /><path d="M127 31V19h5c3 0 5 2 5 4s-2 4-5 4h-5M131 36v14" />
    </>,
  },
  {
    label: "Heritage at the Doorstep",
    art: <>
      <path d="M36 100V52l10-10 10 10v48M46 42V18M42 24h8M46 14v4" />
      <path d="M40 60h12M40 72h12M43 100V86c0-2 1-3 3-3s3 1 3 3v14" />
      <path d="M56 70h18v30" />
      <path d="M96 100V80h40v20M100 80l3-12h26l3 12M104 68l3-12h18l3 12M108 56l3-12h10l3 12M112 44l2-10h4l2 10M116 34v-6" />
      <path d="M110 100V90c0-3 3-5 6-5s6 2 6 5v10" /><path d="M100 74h32M104 62h24M108 50h16" />
      <path d="M24 100h124" />
    </>,
  },
  {
    label: "Close to the Coast",
    art: <>
      <path d="M58 92c2-24 0-46-8-62" />
      <path d="M50 30c-8-6-20-6-28 2M50 30c-4-10-14-14-24-12M50 30c8-8 20-8 28-2M50 30c6-8 16-10 24-6M50 30c0 8-4 14-10 18M50 30c6 6 8 12 6 18" />
      <path d="M92 70h46l-6 10H98Z" /><path d="M114 70V40l18 26h-18M114 46l-14 20h14" />
      <path d="M20 94c8-4 14-4 22 0s14 4 22 0 14-4 22 0 14 4 22 0 14-4 22 0 12-4 18-2" />
      <path d="M30 102c8-3 14-3 22 0s14 3 22 0 14-3 22 0 14 3 22 0 12-3 20-1" />
    </>,
  },
  {
    label: "A Warm Tamil Welcome",
    art: <>
      <path d="M44 100h56l4-14H40Z" /><path d="M40 86c0-4 14-6 32-6s32 2 32 6" />
      <path d="M58 80l-4-44h36l-4 44" /><path d="M54 36c0-3 8-5 18-5s18 2 18 5" />
      <path d="M57 50h30" />
      <path d="M66 24c-4-5 4-8 0-13M76 24c-4-5 4-8 0-13M86 24c-4-5 4-8 0-13" />
      <path d="M112 100c4-10 14-12 20-6M118 88c6-6 14-4 16 2" />
    </>,
  },
];

export default function InnHighlights() {
  return <section className="inn-highlights" aria-label="Why guests love Faddey Inn" data-reveal>
    <ul>
      {highlights.map(item => <li key={item.label}>
        <svg viewBox="0 0 160 110" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{item.art}</svg>
        <span>{item.label}</span>
      </li>)}
    </ul>
  </section>;
}

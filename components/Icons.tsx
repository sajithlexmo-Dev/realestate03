export function Logo() {
  return (
    <span className="logo">
      <svg viewBox="0 0 24 26" aria-hidden="true">
        <path d="M12 0 24 9.5V26H0V9.5z" fill="currentColor" />
        <path d="M6.5 14.5a5.5 5.5 0 0 0 11 0" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      Homely
    </span>
  );
}

export function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="arrow">
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const ArrowBadge = () => <span className="badge"><Arrow /></span>;

// Placeholder destinations: swap in your own profile addresses.
const site = (name: string) => `https://www.${name.toLowerCase()}.com`;

const social: [string, string][] = [
  ["Facebook", "M13.5 8H16V5h-2.500C11.600 5 10.500 6.300 10.500 8v2H8.500v3h2v6.500h3V13h2.200l.5-3h-2.700V8.500c0-.3.2-.5.5-.5z"],
  ["Instagram", "M8.500 5h7A3.500 3.500 0 0 1 19 8.500v7a3.500 3.500 0 0 1-3.500 3.500h-7A3.500 3.500 0 0 1 5 15.500v-7A3.500 3.500 0 0 1 8.500 5zm0 1.600a1.900 1.900 0 0 0-1.900 1.900v7c0 1 .9 1.900 1.900 1.900h7c1 0 1.900-.9 1.900-1.900v-7c0-1-.9-1.900-1.900-1.900zM12 8.800a3.200 3.200 0 1 1 0 6.400 3.200 3.200 0 0 1 0-6.400zm0 1.600a1.600 1.600 0 1 0 0 3.200 1.600 1.600 0 0 0 0-3.200z"],
  ["X", "M5.500 5.500h3.700l3.300 4.600 4-4.600h1.700l-4.900 5.700 5.300 7.300h-3.700l-3.600-5-4.300 5H5.300l5.200-6.100zm2.400 1.300 7.600 10.400h.7L8.600 6.800z"],
  ["LinkedIn", "M6 9.500h2.600V18H6zM7.300 5.500a1.500 1.500 0 1 1 0 3 1.500 1.500 0 0 1 0-3zM10.300 9.500h2.500v1.200c.4-.8 1.300-1.400 2.600-1.400 2.500 0 3 1.600 3 3.800V18h-2.600v-4.400c0-1.100 0-2.200-1.400-2.200s-1.500 1-1.500 2.100V18h-2.600z"],
  ["YouTube", "M18.700 8.300c-.2-.7-.7-1.200-1.400-1.400C16 6.500 12 6.500 12 6.500s-4 0-5.300.4c-.7.2-1.200.7-1.400 1.400C5 9.500 5 12 5 12s0 2.500.3 3.700c.2.7.7 1.200 1.400 1.400 1.300.4 5.300.4 5.300.4s4 0 5.300-.4c.7-.2 1.200-.7 1.400-1.400.3-1.200.3-3.700.3-3.700s0-2.500-.3-3.700zM10.600 14.200V9.800l3.700 2.200z"],
];

export function Social() {
  return (
    <ul className="social">
      {social.map(([name, d]) => (
        <li key={name}>
          <a href={site(name)} aria-label={name}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="currentColor" fillRule="evenodd" /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

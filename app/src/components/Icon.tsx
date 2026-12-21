interface IconProps {
  name: string
  size?: number
  className?: string
}

/**
 * A tiny inline icon set — no icon-font dependency, no extra network request.
 * Every path is drawn on a 24x24 grid with a 1.7 stroke.
 */
const paths: Record<string, JSX.Element> = {
  mail: (
    <>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <path d="m3 7 8.15 5.6a1.5 1.5 0 0 0 1.7 0L21 7" />
    </>
  ),
  phone: (
    <path d="M6.6 3.5h-2A1.6 1.6 0 0 0 3 5.2C3 13.4 10.6 21 18.8 21a1.6 1.6 0 0 0 1.7-1.6v-2a1.2 1.2 0 0 0-.9-1.2l-3-.8a1.2 1.2 0 0 0-1.2.4l-1 1.2a13.5 13.5 0 0 1-5.4-5.4l1.2-1a1.2 1.2 0 0 0 .4-1.2l-.8-3a1.2 1.2 0 0 0-1.2-.9Z" />
  ),
  pin: (
    <>
      <path d="M12 21.5s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11Z" />
      <circle cx="12" cy="10.3" r="2.6" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 10.4 12 3.5l8.5 6.9" />
      <path d="M5.5 9.6v9.4a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5V9.6" />
    </>
  ),
  cake: (
    <>
      <path d="M4 20.5h16" />
      <path d="M4.5 20.5v-6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v6" />
      <path d="M8 12.5V9M12 12.5V9M16 12.5V9" />
      <path d="M8 6.2c0-1 .8-1.4.8-2.4M12 6.2c0-1 .8-1.4.8-2.4M16 6.2c0-1 .8-1.4.8-2.4" />
    </>
  ),
  cap: (
    <>
      <path d="M2.5 8.9 12 4.5l9.5 4.4L12 13.3 2.5 8.9Z" />
      <path d="M6.5 11v4.6c0 1.7 2.5 3 5.5 3s5.5-1.3 5.5-3V11" />
      <path d="M21.5 8.9v5.4" />
    </>
  ),
  spark: (
    <path d="M12 2.8 14 9l6.2 2-6.2 2-2 6.2-2-6.2L3.8 11 10 9l2-6.2Z" />
  ),
  eye: (
    <>
      <path d="M2.2 12S5.8 5.8 12 5.8 21.8 12 21.8 12 18.2 18.2 12 18.2 2.2 12 2.2 12Z" />
      <circle cx="12" cy="12" r="3.1" />
    </>
  ),
  infinity: (
    <path d="M6.5 8.4c2 0 3 1.6 4.2 3s2.2 3 4.2 3a3.6 3.6 0 1 0 0-7.2c-2 0-3 1.6-4.2 3s-2.2 3-4.2 3a3.6 3.6 0 1 1 0-7.2Z" />
  ),
  chart: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="M7 20.5V13M12 20.5V6.5M17 20.5v-5.6" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4.5 12h15" />
      <path d="m13.5 6 6 6-6 6" />
    </>
  ),
  arrowUp: (
    <>
      <path d="M12 19.5v-15" />
      <path d="m6 10.5 6-6 6 6" />
    </>
  ),
  arrowDown: (
    <>
      <path d="M12 4.5v15" />
      <path d="m6 13.5 6 6 6-6" />
    </>
  ),
  chevronLeft: <path d="m14.5 5.5-7 6.5 7 6.5" />,
  chevronRight: <path d="m9.5 5.5 7 6.5-7 6.5" />,
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  zoom: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4 4" />
      <path d="M8.4 10.8h4.8M10.8 8.4v4.8" />
    </>
  ),
  download: (
    <>
      <path d="M12 3.5v11" />
      <path d="m7.5 10.5 4.5 4 4.5-4" />
      <path d="M4.5 18.5v1a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-1" />
    </>
  ),
  facebook: (
    <path d="M13.6 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5H16.8V3.6a21 21 0 0 0-2.4-.12c-2.4 0-4 1.45-4 4.12V9.9H7.7V13h2.7v8Z" />
  ),
  send: (
    <>
      <path d="M21 3 10.2 13.8" />
      <path d="M21 3 14.4 21l-4.2-7.2L3 9.6z" />
    </>
  ),
  mouse: (
    <>
      <rect x="6.5" y="3" width="11" height="18" rx="5.5" />
      <path d="M12 7v3" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3.6 20.4l1.25-4.1a8.6 8.6 0 1 1 3.05 3.05z" />
      <path d="M9.2 8.4c-.2 3.2 3.2 6.6 6.4 6.4l.9-1.5-2-1-.9.8a5 5 0 0 1-2.6-2.6l.8-.9-1-2z" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  code: (
    <>
      <path d="m8.5 8.5-4 3.5 4 3.5" />
      <path d="m15.5 8.5 4 3.5-4 3.5" />
      <path d="m13.5 4.5-3 15" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.2 8.5 4.4L12 12 3.5 7.6 12 3.2Z" />
      <path d="m3.5 12.4 8.5 4.4 8.5-4.4" />
      <path d="m3.5 16.8 8.5 4.4 8.5-4.4" />
    </>
  ),
  file: (
    <>
      <path d="M13.5 3.5H7a1.8 1.8 0 0 0-1.8 1.8v13.4A1.8 1.8 0 0 0 7 20.5h10a1.8 1.8 0 0 0 1.8-1.8V8.8Z" />
      <path d="M13.4 3.6v5.2h5.2" />
    </>
  ),
  folder: (
    <path d="M3.6 18.4V6.4a1.4 1.4 0 0 1 1.4-1.4h3.7l2 2.4h7.7a1.4 1.4 0 0 1 1.4 1.4v9.6a1.4 1.4 0 0 1-1.4 1.4H5a1.4 1.4 0 0 1-1.4-1.4Z" />
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <path d="m8.5 12.2 2.4 2.4 4.6-4.9" />
    </>
  ),
  terminal: (
    <>
      <rect x="2.8" y="4.4" width="18.4" height="15.2" rx="2.2" />
      <path d="m7 9.5 3 2.6-3 2.6" />
      <path d="M12.6 15.2h4.2" />
    </>
  ),
  badge: (
    <>
      <circle cx="12" cy="9.3" r="5.8" />
      <path d="m8.4 14.2-1.2 6.3 4.8-2.4 4.8 2.4-1.2-6.3" />
    </>
  ),
  play: <path d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.4L9.2 4.5A.8.8 0 0 0 8 5.2Z" />,
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.2" />
      <path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7" />
      <path d="M3 12.5h18" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="3.5" width="7" height="5" rx="1.4" />
      <rect x="14" y="15.5" width="7" height="5" rx="1.4" />
      <rect x="14" y="3.5" width="7" height="5" rx="1.4" />
      <path d="M10 6h4M17.5 8.5v7M6.5 8.5v6.5a1.5 1.5 0 0 0 1.5 1.5h6" />
    </>
  ),
  megaphone: (
    <>
      <path d="M4 10v4a1 1 0 0 0 1 1h2l8 4.5V4.5L7 9H5a1 1 0 0 0-1 1Z" />
      <path d="M7 15v4.5M18.5 9.5a3.5 3.5 0 0 1 0 5" />
    </>
  ),
  pen: (
    <>
      <path d="M15.5 4.5 19.5 8.5 9 19H5v-4Z" />
      <path d="m13 7 4 4" />
    </>
  ),
  film: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.2" />
      <path d="M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21" />
    </>
  ),
  table: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.2" />
      <path d="M3 9.5h18M3 14.8h18M9.5 9.5V20" />
    </>
  ),
  external: (
    <>
      <path d="M14 4h6v6M20 4l-9 9" />
      <path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
    </>
  ),
}

/** Icons drawn as filled shapes rather than strokes. */
const solid = new Set(['facebook', 'spark', 'play'])

export function Icon({ name, size = 18, className }: IconProps) {
  const path = paths[name]
  if (!path) return null

  const isSolid = solid.has(name)

  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isSolid ? 'currentColor' : 'none'}
      stroke={isSolid ? 'none' : 'currentColor'}
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {path}
    </svg>
  )
}

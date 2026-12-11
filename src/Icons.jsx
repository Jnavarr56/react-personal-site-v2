const paths = {
  terminal: <path d="m4 6 6 6-6 6m9 0h7" />,
  upRight: <path d="M5 19 19 5M6 5h13v13" />,
  down: <path d="M12 3v17m-7-7 7 7 7-7" />,
  right: <path d="M4 12h16m-7-7 7 7-7 7" />,
  location: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  layers: <><path d="m2 8 10-5 10 5-10 5-10-5Zm0 5 10 5 10-5M2 18l10 5 10-5" /></>,
  github: <path fill="currentColor" stroke="none" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.07c-3.09.67-3.74-1.31-3.74-1.31-.51-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.24.92.1-.72.39-1.21.71-1.49-2.47-.28-5.07-1.24-5.07-5.49 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.5 10.5 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.6 1.54.23 2.68.11 2.96.72.78 1.15 1.77 1.15 2.99 0 4.26-2.6 5.2-5.08 5.48.4.34.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />,
  menu: <path d="M3 7h18M3 12h18M3 17h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  plus: <path d="M4 12h16m-8-8v16" />,
}

export function Icon({ name, size = 18 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

const tools = [
  ['Azure', <path fill="currentColor" d="M10 3h7l6 18h-9l-5-5h7l-4-11-6 16H1l7-18Z" />],
  ['Kubernetes', <g fill="none" stroke="currentColor" strokeWidth="1.45"><path d="m12 1.6 8.4 4.2 2.1 9.1-5.8 7.1H7.3l-5.8-7.1 2.1-9.1Z" /><circle cx="12" cy="12" r="4.7" />{Array.from({length: 7}, (_, i) => <path key={i} transform={`rotate(${i * 360 / 7} 12 12)`} d="M12 12V4" />)}</g>],
  ['Terraform', <path fill="currentColor" d="m2 1 6.1 3.5v7L2 8Zm7.1 4.1 6.1 3.5v7l-6.1-3.5Zm7.1 3.5 6.1-3.5v7l-6.1 3.5Zm-7.1 4.8 6.1 3.5v7l-6.1-3.5Z" />],
  ['Python', <path fill="currentColor" d="M11.8 1.3c-5.6 0-5.4 2.4-5.4 2.4v2.5h5.5v.8H4.2S1 6.6 1 12.1c0 5.2 2.8 5.1 2.8 5.1h1.9v-2.8s-.1-3.4 3.4-3.4h5.5s3 .1 3-2.9V4.2s.4-2.9-5.8-2.9Zm-3.1 1.9a1 1 0 1 1 0 2 1 1 0 0 1 0-2Zm9.7 3.6v2.7s.1 3.4-3.4 3.4H9.5s-3-.1-3 3v3.7s-.4 3 5.8 3c5.6 0 5.4-2.4 5.4-2.4v-2.5h-5.5V17H20s3.1.3 3.1-5.2c0-5.1-2.8-5-2.8-5Zm-3.2 12a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" />],
  ['TypeScript', <><rect x="1" y="1" width="22" height="22" fill="currentColor" rx="1" /><text x="4" y="19" fill="var(--tool-bg)" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold">TS</text></>],
]

export function Toolkit({ label }) {
  return <div className="tool-strip"><div className="wrap tool-inner">
    <span className="tool-label mono">{label}</span>
    <ul>{tools.map(([name, mark]) => <li key={name}>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">{mark}</svg>{name}
    </li>)}</ul>
  </div></div>
}

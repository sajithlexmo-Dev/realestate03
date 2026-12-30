/** Headline split into lines that rise out of a mask. Use inside a Reveal. */
export default function Lines({ lines }: { lines: string[] }) {
  return lines.map((line) => <span key={line}><span>{line} </span></span>);
}

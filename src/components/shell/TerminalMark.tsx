/** A 16-cell terminal tile. Keep every edge aligned to the favicon grid. */
export function TerminalMark({ size = 40 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" fill="none">
      <path fill="#1f2040" d="M1 1H15V2H16V14H15V15H1V14H0V2H1Z" />
      <path fill="#5fbf4f" d="M1 2H15V5H1ZM1 12H15V14H1Z" />
      <path fill="#a6ed71" d="M1 2H14V3H1ZM1 12H14V13H1Z" />
      <path fill="#28783d" d="M14 2H15V5H14ZM1 13H15V14H1Z" />
      <path fill="#1f2040" d="M2 3H3V4H2ZM4 3H5V4H4ZM11 3H14V4H11Z" />
      <path fill="#a6ed71" d="M1 6H2V7H3V8H4V9H3V10H2V11H1V10H2V9H3V8H2V7H1Z" />
      <path fill="#fffbf0" d={size===16?"M6 6H9V7H6V10H9V11H6V10H5V7H6ZM11 6H14V7H11V10H14V11H11V10H10V7H11Z":"M6 6H9V7.5H6.5V9.5H9V11H6V10H5V7H6ZM11.5 6H14.5V7.5H12V9.5H14.5V11H11.5V10H10.5V7H11.5Z"} />
      <path fill="#ffce47" d="M12 12H14V13H12Z" />
    </svg>
  );
}

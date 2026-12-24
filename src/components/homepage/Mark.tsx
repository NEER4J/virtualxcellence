/** The Virtual Xcellence mark, traced from the logo file. */
export const shapes = {
  navy: "30,52 197,52 312,295 225,480",
  plum: "248,52 426,52 337,242",
  crimson: "360,292 449,480 270,480",
  red: "472,52 666,480 500,480 385,240",
  bright: "524,52 701,52 612,242",
};

const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="30 52 671 428" aria-hidden="true" focusable="false">
    <polygon points={shapes.navy} fill="#22265e" />
    <polygon points={shapes.plum} fill="#88384f" />
    <polygon points={shapes.crimson} fill="#bb3444" />
    <polygon points={shapes.red} fill="#e0313b" />
    <polygon points={shapes.bright} fill="#ee343c" />
  </svg>
);

export default Mark;

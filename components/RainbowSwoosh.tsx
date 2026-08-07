const stripes = [
  ["#f3b01c", "30"],
  ["#de5d33", "88"],
  ["#ee342f", "146"],
  ["#8d2676", "204"],
  ["#5a25b0", "262"],
] as const;

export default function RainbowSwoosh() {
  return (
    <svg
      className="pointer-events-none absolute inset-x-[-4%] bottom-0 z-0 h-[30%] w-[108%]"
      viewBox="0 0 1600 360"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {stripes.map(([color, y]) => (
        <path
          key={color}
          d={`M1600 ${y} C1400 ${y} 1260 ${+y + 35} 1120 ${+y + 100} C940 ${+y + 180} 760 330 0 330`}
          fill="none"
          stroke={color}
          strokeWidth="56"
        />
      ))}
    </svg>
  );
}

const STRIPE_WIDTH = 58;
const COLORS = ["#f3b01c", "#de5d33", "#ee342f", "#8d2676", "#5a25b0"];

export default function RainbowSwoosh() {
  return (
    <svg
      className="pointer-events-none absolute bottom-0 left-0 z-0 h-[46%] w-full"
      viewBox="0 0 1600 480"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {COLORS.map((color, i) => {
        const flatY = 480 - STRIPE_WIDTH / 2 - (COLORS.length - 1 - i) * STRIPE_WIDTH;
        return (
          <path
            key={color}
            d={`M-60 ${flatY} H780 C1060 ${flatY} 1160 ${flatY - 130} 1330 ${flatY - 250} L1660 ${flatY - 480}`}
            fill="none"
            stroke={color}
            strokeWidth={STRIPE_WIDTH}
          />
        );
      })}
    </svg>
  );
}

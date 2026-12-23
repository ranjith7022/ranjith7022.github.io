const icons = {
  testing: [
    "........",
    ".......#",
    "......##",
    "#....##.",
    "##..##..",
    ".####...",
    "..##....",
    "........",
  ],
  governance: [
    "########",
    "#......#",
    "#..##..#",
    "#..##..#",
    "#......#",
    ".#....#.",
    "..#..#..",
    "...##...",
  ],
  prompts: [
    "#.......",
    "##......",
    ".##.....",
    "..##....",
    ".##.....",
    "##......",
    "#...####",
    "....####",
  ],
  analytics: [
    "......##",
    "......##",
    "...##.##",
    "...##.##",
    "...##.##",
    "##.##.##",
    "##.##.##",
    "##.##.##",
  ],
};

export type PixelIconName = keyof typeof icons;

export function PixelIcon({ name }: { name: PixelIconName }) {
  const path = icons[name]
    .flatMap((row, y) => row.split("").map((cell, x) => (cell === "#" ? `M${x} ${y}h1v1h-1z` : "")))
    .join("");
  return (
    <svg
      className="pixel-icon"
      viewBox="0 0 8 8"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

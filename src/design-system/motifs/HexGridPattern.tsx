import { cn } from "../utils/cn";

export interface HexGridPatternProps {
  columns?: number;
  rows?: number;
  highlightedCells?: Array<[number, number]>;
  peerCells?: Array<[number, number]>;
  cpuCells?: Array<[number, number]>;
  className?: string;
}

/**
 * Hexagonal column grid inspired by the MoE expert routing visualization on basaltllm.com.
 */
export function HexGridPattern({
  columns = 12,
  rows = 5,
  highlightedCells = [
    [1, 2],
    [1, 5],
    [2, 7],
    [3, 4],
    [3, 9],
  ],
  peerCells = [
    [0, 3],
    [1, 8],
    [2, 2],
    [2, 10],
    [3, 1],
    [4, 6],
  ],
  cpuCells = [
    [0, 1],
    [0, 7],
    [0, 9],
    [1, 0],
    [1, 10],
    [2, 4],
    [3, 6],
    [4, 2],
    [4, 9],
  ],
  className,
}: HexGridPatternProps) {
  const r = 11;
  const dx = Math.sqrt(3) * r + 3;
  const dy = 1.5 * r + 4;
  const pad = 16;

  const isIn = (list: Array<[number, number]>, row: number, col: number) =>
    list.some(([lr, lc]) => lr === row && lc === col);

  const hexPoints = (cx: number, cy: number, radius: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 180) * (60 * i - 30);
      pts.push(
        `${(cx + radius * Math.cos(angle)).toFixed(1)},${(cy + radius * Math.sin(angle)).toFixed(1)}`
      );
    }
    return pts.join(" ");
  };

  const width = pad * 2 + columns * dx + dx * 0.5;
  const height = pad * 2 + (rows - 1) * dy + r * 2;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("block w-full h-auto", className)}
      role="img"
      aria-label="Basalt hexagonal column grid"
    >
      {Array.from({ length: rows }).map((_, row) =>
        Array.from({ length: columns }).map((__, col) => {
          const offset = row % 2 === 1 ? dx * 0.5 : 0;
          const cx = pad + r + col * dx + offset;
          const cy = pad + r + row * dy;

          const active = isIn(highlightedCells, row, col);
          const peer = isIn(peerCells, row, col);
          const cpu = isIn(cpuCells, row, col);

          let fill = "#2C353E";
          let stroke = "transparent";
          let strokeWidth = 1.25;

          if (peer) {
            fill = "#44505B";
          } else if (cpu) {
            fill = "#1F262C";
            stroke = "#28313A";
          }

          if (active) {
            fill = "rgba(255, 122, 61, 0.85)";
            stroke = "#FF7A3D";
            strokeWidth = 1.4;
          }

          return (
            <polygon
              key={`${row}-${col}`}
              points={hexPoints(cx, cy, r)}
              fill={fill}
              stroke={stroke}
              strokeWidth={strokeWidth}
              className="transition-colors duration-200"
            />
          );
        })
      )}
    </svg>
  );
}

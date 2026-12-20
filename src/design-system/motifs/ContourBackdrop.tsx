import { cn } from "../utils/cn";

export interface ContourBackdropProps {
  intensity?: "subtle" | "default" | "vivid";
  className?: string;
}

const intensityOpacity: Record<NonNullable<ContourBackdropProps["intensity"]>, number> = {
  subtle: 0.45,
  default: 0.85,
  vivid: 1,
};

/**
 * Lightweight topographical contour lines motif inspired by basaltllm.com/img/contours.svg.
 * Transitions from mineral slate contours through thermal ember lines to warm crest highlights.
 */
export function ContourBackdrop({
  intensity = "default",
  className,
}: ContourBackdropProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1200 600"
      preserveAspectRatio="xMaxYMax slice"
      fill="none"
      strokeLinecap="round"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      style={{ opacity: intensityOpacity[intensity] }}
    >
      {/* Cool mineral outer ridges */}
      <g stroke="#28313A" strokeWidth="1.2">
        <path d="M260 620C320 480 430 390 560 350C690 310 790 220 890 120C960 50 1070 10 1220 20" strokeOpacity="0.45" />
        <path d="M310 620C370 500 470 415 600 375C725 337 825 250 920 155C985 90 1090 55 1220 65" strokeOpacity="0.55" />
        <path d="M365 620C425 515 515 438 640 400C760 364 855 280 950 192C1015 130 1105 98 1220 108" strokeOpacity="0.65" />
        <path d="M425 620C480 530 565 460 682 426C795 393 885 314 978 232C1040 176 1122 145 1220 152" strokeOpacity="0.72" />
        <path d="M120 210C180 155 260 150 320 195C375 236 375 305 315 340C250 378 165 365 118 320C78 282 78 248 120 210Z" strokeOpacity="0.42" />
        <path d="M158 230C198 194 252 192 288 220C324 248 322 292 282 314C240 338 186 330 155 300C128 274 130 255 158 230Z" strokeOpacity="0.55" />
      </g>

      {/* Deep thermal transition */}
      <g stroke="#5A2A1E" strokeWidth="1.25">
        <path d="M490 620C542 545 620 482 728 452C832 423 916 350 1004 274C1064 222 1140 192 1220 198" strokeOpacity="0.85" />
        <path d="M555 620C605 558 678 505 775 478C868 452 945 385 1030 315C1086 269 1152 242 1220 246" strokeOpacity="0.9" />
      </g>

      {/* Ember ridges */}
      <g stroke="#B8401A" strokeWidth="1.35">
        <path d="M622 620C668 570 732 526 822 503C908 481 976 422 1054 358C1106 316 1164 292 1220 294" strokeOpacity="0.88" />
        <path d="M690 620C732 580 790 546 870 526C946 508 1008 458 1080 400C1126 364 1175 342 1220 342" strokeOpacity="0.9" />
      </g>

      <g stroke="#F2662B" strokeWidth="1.45">
        <path d="M760 620C798 588 848 564 918 548C984 532 1038 492 1102 442C1142 411 1184 392 1220 390" strokeOpacity="0.85" />
        <path d="M830 620C864 596 908 578 966 566C1022 554 1068 522 1124 480C1158 455 1192 438 1220 436" strokeOpacity="0.82" />
      </g>

      {/* Glowing volcanic crest */}
      <g stroke="#FFC566" strokeWidth="1.55">
        <path d="M902 620C932 602 970 590 1016 582C1062 574 1100 548 1146 516C1174 496 1200 484 1220 480" strokeOpacity="0.72" />
        <path d="M976 620C1002 608 1032 600 1070 594C1104 588 1134 568 1168 544C1188 530 1206 520 1220 518" strokeOpacity="0.68" />
      </g>

      {/* Peak highlight */}
      <path
        d="M1052 620C1074 612 1098 606 1124 602C1150 598 1172 584 1192 568C1204 558 1212 552 1220 550"
        stroke="#E8DCC4"
        strokeOpacity="0.7"
        strokeWidth="1.65"
      />
      <ellipse
        cx="1115"
        cy="515"
        rx="34"
        ry="15"
        transform="rotate(-24 1115 515)"
        stroke="#FF7A3D"
        strokeOpacity="0.32"
        strokeWidth="1.2"
      />
    </svg>
  );
}

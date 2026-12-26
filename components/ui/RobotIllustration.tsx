"use client";

import { useId } from "react";
import type { ProductId } from "@/lib/products";

const descriptions: Record<ProductId, string> = {
  h1: "Humanoïde professionnel H1, silhouette blanche et grise avec accents jaune signal.",
  r1: "Robot roulant R1, base basse à quatre roues, capteur RGB et plateforme de chariot.",
  air: "Drone Air, structure quadricoptère compacte avec caméra et repères jaune signal.",
};

export function RobotIllustration({
  variant,
  className = "",
  decorative = false,
}: {
  variant: ProductId;
  className?: string;
  decorative?: boolean;
}) {
  const id = useId();
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;
  const label = variant === "h1" ? "Robostral H1" : variant === "r1" ? "Robostral R1" : "Robostral Air";

  return (
    <svg
      viewBox="0 0 320 360"
      fill="none"
      className={className}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative}
      aria-labelledby={decorative ? undefined : `${titleId} ${descriptionId}`}
    >
      {!decorative ? <title id={titleId}>{label}</title> : null}
      {!decorative ? <desc id={descriptionId}>{descriptions[variant]}</desc> : null}
      <ellipse cx="160" cy="325" rx="105" ry="14" fill="#111210" opacity="0.12" />
      {variant === "h1" ? (
        <g stroke="#111210" strokeWidth="2" strokeLinejoin="round">
          <path d="M125 74 160 54l35 20v45l-35 20-35-20V74Z" fill="#F3F1E9" />
          <path d="M137 87h46v30h-46z" fill="#111210" />
          <path d="M145 96h12v12h-12zM165 96h12v12h-12z" fill="#FFD800" stroke="none" />
          <path d="M160 54V38M150 38h20" strokeLinecap="square" />
          <path d="m112 145 48-25 48 25-12 92h-72l-12-92Z" fill="#D8D8D0" />
          <path d="m160 120 48 25-12 92h-36V120Z" fill="#F3F1E9" />
          <path d="M145 151h30v42h-30z" fill="#111210" />
          <path d="M151 158h18v5h-18zM151 169h12v5h-12z" fill="#FFD800" stroke="none" />
          <path d="m112 145-28 22-12 78 28 6 22-72M208 145l28 22 12 78-28 6-22-72" fill="#F3F1E9" />
          <path d="m72 245-8 34c-2 12 18 16 24 5l12-31M248 245l8 34c2 12-18 16-24 5l-12-31" fill="#FFD800" />
          <path d="m130 237-8 74-20 12c-8 6-2 18 8 18h38l8-104M190 237l8 74 20 12c8 6 2 18-8 18h-38l-8-104" fill="#D8D8D0" />
          <path d="M122 311h36M198 311h-36" />
          <path d="M102 178h-12M230 178h-12M140 132h40" opacity="0.45" />
          <circle cx="160" cy="213" r="5" fill="#FFD800" />
        </g>
      ) : null}
      {variant === "r1" ? (
        <g stroke="#111210" strokeWidth="2" strokeLinejoin="round">
          <path d="M65 205h190l25 45-20 45H60l-20-45 25-45Z" fill="#D8D8D0" />
          <path d="M65 205h190l25 45H40l25-45Z" fill="#F3F1E9" />
          <path d="M85 225h150v45H85z" fill="#111210" />
          <path d="M99 237h54v8H99zM99 253h32v6H99z" fill="#FFD800" stroke="none" />
          <path d="M180 232h40v28h-40z" fill="#F3F1E9" />
          <circle cx="200" cy="246" r="8" fill="#FFD800" />
          <path d="M45 250H25v45h35M275 250h20v45h-35" fill="#F3F1E9" />
          <path d="M55 295v20c0 18 50 18 50 0v-20M215 295v20c0 18 50 18 50 0v-20" fill="#111210" />
          <path d="M70 308h20M230 308h20" stroke="#F3F1E9" strokeWidth="5" />
          <path d="M95 205v-55h130v55M80 150h160" fill="#F3F1E9" />
          <path d="M110 150v-35h100v35" fill="#D8D8D0" />
          <path d="M145 115V85h30v30" fill="#F3F1E9" />
          <path d="M151 85V70h18v15" fill="#111210" />
          <circle cx="160" cy="69" r="12" fill="#FFD800" />
          <circle cx="160" cy="69" r="4" fill="#111210" />
          <path d="M120 185h80" strokeDasharray="5 5" />
        </g>
      ) : null}
      {variant === "air" ? (
        <g stroke="#111210" strokeWidth="2" strokeLinejoin="round">
          <path d="m160 135 45 35-20 75h-50l-20-75 45-35Z" fill="#F3F1E9" />
          <path d="m160 135 45 35-45 22-45-22 45-35Z" fill="#D8D8D0" />
          <path d="m115 170-70-45-20 15 65 75M205 170l70-45 20 15-65 75M140 245l-45 55-25-10 35-80M180 245l45 55 25-10-35-80" fill="#D8D8D0" />
          <path d="M25 105h70M225 105h70M70 300h70M180 300h70" strokeWidth="6" strokeLinecap="square" />
          <path d="M25 105 5 85M25 105 5 125M95 105l20-20M95 105l20 20M225 105l-20-20M225 105l-20 20M295 105l20-20M295 105l20 20M70 300l-20-15M70 300l-20 15M140 300l20-15M140 300l20 15M180 300l-20-15M180 300l-20 15M250 300l20-15M250 300l20 15" opacity="0.45" />
          <circle cx="60" cy="105" r="12" fill="#FFD800" />
          <circle cx="260" cy="105" r="12" fill="#FFD800" />
          <circle cx="105" cy="300" r="12" fill="#FFD800" />
          <circle cx="215" cy="300" r="12" fill="#FFD800" />
          <path d="M140 175h40v45h-40z" fill="#111210" />
          <circle cx="160" cy="197" r="13" fill="#FFD800" />
          <circle cx="160" cy="197" r="5" fill="#111210" />
          <path d="M145 245v25h30v-25M150 270v18M170 270v18" fill="#F3F1E9" />
          <path d="M160 135V95" strokeDasharray="4 5" />
          <circle cx="160" cy="88" r="7" fill="#FFD800" />
        </g>
      ) : null}
    </svg>
  );
}

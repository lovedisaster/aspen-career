"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import styled, { css } from "styled-components";
import { asset } from "@/lib/asset";

/* ---------- Layout ---------- */

export const Container = styled.div`
  max-width: ${({ theme }) => theme.maxWidth};
  margin: 0 auto;
  padding-left: 24px;
  padding-right: 24px;
  ${({ theme }) => theme.mobile} {
    padding-left: 20px;
    padding-right: 20px;
  }
`;

export const RoundedPanel = styled.div`
  padding: clamp(16px, 2.4vw, 32px);
  background: ${({ theme }) => theme.colors.warmParchment};
  border: 1px solid ${({ theme }) => theme.colors.lineSoft};
  border-radius: 20px;
`;

export const Stack = styled.div<{ $gap?: number }>`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap = 12 }) => $gap}px;
`;

/* ---------- Type ---------- */

export const H1 = styled.h1<{ $max?: number }>`
  margin: 0;
  font-size: clamp(34px, 5vw, ${({ $max = 60 }) => $max}px);
  line-height: 1.08;
  letter-spacing: -0.03em;
  font-weight: 600;
`;

export const H2 = styled.h2`
  margin: 0;
  font-size: 40px;
  letter-spacing: -0.02em;
  font-weight: 600;
  ${({ theme }) => theme.mobile} {
    font-size: 28px;
  }
`;

export const Lead = styled.p<{ $max?: number }>`
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.muted};
  ${({ $max }) => $max && `max-width: ${$max}px;`}
  ${({ theme }) => theme.mobile} {
    font-size: 16px;
  }
`;

const EyebrowWrap = styled.span<{ $color?: string; $center?: boolean }>`
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme, $color }) => $color ?? theme.colors.brown};
  ${({ $center }) => $center && "justify-content: center; text-align: center;"}
  ${({ theme }) => theme.mobile} {
    font-size: 11px;
  }
`;

const Rule = styled.span<{ $color?: string }>`
  width: 32px;
  height: 1px;
  flex: 0 0 32px;
  background: ${({ theme, $color }) => $color ?? theme.colors.tan};
`;

/** Small uppercase label with a leading rule (and a trailing one when centred). */
export function Eyebrow({
  children,
  color,
  center,
}: {
  children: ReactNode;
  color?: string;
  center?: boolean;
}) {
  return (
    <EyebrowWrap $color={color} $center={center}>
      <Rule aria-hidden="true" $color={color} />
      {children}
      {center && <Rule aria-hidden="true" $color={color} />}
    </EyebrowWrap>
  );
}

export const Label = styled.span`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: ${({ theme }) => theme.colors.brown};
`;

/* ---------- Buttons ---------- */

type Variant = "primary" | "outline" | "light" | "outlineLight";

/** Light glints used by `shine`: bright on dark buttons, warm tan on light ones. */
export const SHINE_ON_DARK = "rgba(255, 246, 236, 0.32)";
export const SHINE_ON_LIGHT = "rgba(149, 109, 89, 0.2)";

/**
 * Hover effect for buttons: a band of light sweeps left → right.
 * Set `--shine` on the element to change the glint colour.
 * The sweep only animates on the way in; it resets instantly (off-screen) on leave.
 */
export const shine = css`
  position: relative;
  overflow: hidden;
  isolation: isolate;
  &::after {
    content: "";
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 60%;
    background: linear-gradient(100deg, transparent 0%, var(--shine, ${SHINE_ON_DARK}) 50%, transparent 100%);
    transform: translateX(-140%) skewX(-20deg);
    pointer-events: none;
  }
  @media (hover: hover) {
    &:hover::after,
    &:focus-visible::after {
      transform: translateX(270%) skewX(-20deg);
      transition: transform 800ms cubic-bezier(0.22, 1, 0.36, 1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    &::after { display: none; }
  }
`;

const buttonStyles = css<{ $variant?: Variant; $block?: boolean }>`
  ${shine}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 15px 26px;
  border-radius: ${({ theme }) => theme.radius.sm};
  border: 1px solid transparent;
  font: inherit;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none;
  text-align: center;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
  ${({ $block }) => $block && "width: 100%;"}

  ${({ theme, $variant = "primary" }) => {
    const c = theme.colors;
    switch ($variant) {
      case "primary":
        return css`
          background: ${c.accent};
          border-color: ${c.accent};
          --shine: ${SHINE_ON_DARK};
          color: ${c.onAccent};
          &:hover { background: ${c.accentHover}; color: ${c.onAccent}; }
        `;
      case "outline":
        return css`
          background: ${c.paper};
          border-color: ${c.accent};
          --shine: ${SHINE_ON_LIGHT};
          color: ${c.accent};
          &:hover { background: ${c.parchment}; color: ${c.accent}; }
        `;
      case "light":
        return css`
          background: ${c.page};
          border-color: ${c.page};
          --shine: ${SHINE_ON_LIGHT};
          color: ${c.accent};
          &:hover { background: ${c.parchment}; color: ${c.accent}; }
        `;
      case "outlineLight":
        return css`
          background: transparent;
          border-color: ${c.line};
          --shine: ${SHINE_ON_DARK};
          color: ${c.onAccent};
          &:hover { background: rgba(255, 255, 255, 0.06); color: ${c.onAccent}; }
        `;
    }
  }}
`;

export const ButtonLink = styled(Link)<{ $variant?: Variant; $block?: boolean }>`
  ${buttonStyles}
`;

export const Button = styled.button<{ $variant?: Variant; $block?: boolean }>`
  ${buttonStyles}
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  ${({ theme }) => theme.mobile} {
    flex-direction: column;
    & > * { width: 100%; }
  }
`;

export const TextLink = styled(Link)<{ $light?: boolean }>`
  font-weight: 700;
  ${({ $light, theme }) => $light && `color: ${theme.colors.onAccent}; &:hover { color: ${theme.colors.onAccentMuted}; }`}
`;

/* ---------- Decoration ---------- */

const DividerWrap = styled.div`
  display: flex;
  align-items: center;
  gap: 18px;
  span.line { flex: 1; height: 1px; background: ${({ theme }) => theme.colors.line}; }
  span.diamond {
    width: 7px;
    height: 7px;
    flex: 0 0 7px;
    transform: rotate(45deg);
    border: 1px solid ${({ theme }) => theme.colors.tan};
  }
`;

/** Thin rule with a centred diamond, used between sections. */
export function Divider({ className }: { className?: string }) {
  return (
    <DividerWrap aria-hidden="true" className={className}>
      <span className="line" />
      <span className="diamond" />
      <span className="line" />
    </DividerWrap>
  );
}

export const SectionDivider = styled(Divider)`
  max-width: 1152px;
  margin: 56px auto 0;
  ${({ theme }) => theme.mobile} {
    margin: 16px 20px 0;
  }
`;

/** Image placeholder — swap for <img> once real photos are available. */
export const Placeholder = styled.div.attrs<{ label?: string }>(({ label }) => ({
  role: "img",
  "aria-label": label,
}))<{ label?: string; $inset?: number; $height?: string; $ratio?: string }>`
  background: ${({ theme }) => theme.colors.placeholder};
  border-radius: ${({ theme }) => theme.radius.md};
  outline: 1px solid rgba(121, 84, 67, 0.45);
  outline-offset: -${({ $inset = 10 }) => $inset}px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 16px;
  color: ${({ theme }) => theme.colors.inkSoft};
  font-size: 13px;
  ${({ $height }) => $height && `height: ${$height};`}
  ${({ $ratio }) => $ratio && `aspect-ratio: ${$ratio};`}
`;

/** A photo from public/, cropped to fill its box. Paths are base-path aware. */
const PhotoImg = styled.img<{ $ratio?: string; $focus?: string }>`
  display: block;
  width: 100%;
  object-fit: cover;
  object-position: ${({ $focus = "50% 30%" }) => $focus};
  background: ${({ theme }) => theme.colors.placeholder};
  border-radius: ${({ theme }) => theme.radius.md};
  ${({ $ratio }) => $ratio && `aspect-ratio: ${$ratio};`}
`;

export function Photo({
  src,
  alt,
  ratio,
  focus,
  className,
  eager,
}: {
  src: string;
  alt: string;
  ratio?: string;
  focus?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, images are pre-sized
    <PhotoImg
      src={asset(src)}
      alt={alt}
      $ratio={ratio}
      $focus={focus}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

/* ---------- Lists ---------- */

export function Tick({ size = 12 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" aria-hidden="true" style={{ flex: `0 0 ${size}px` }}>
      <path d="M2 6.5 5 9l5-6" fill="none" stroke="#956D59" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CheckUl = styled.ul`
  list-style: none;
  margin: 0;
  padding: 14px 0 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  color: ${({ theme }) => theme.colors.muted};
  li {
    display: flex;
    gap: 12px;
    align-items: baseline;
    padding: 11px 0;
    border-bottom: 1px solid ${({ theme }) => theme.colors.lineSoft};
    line-height: 1.5;
  }
`;

export function CheckList({ items }: { items: string[] }) {
  return (
    <CheckUl>
      {items.map((item) => (
        <li key={item}>
          <Tick />
          <span>{item}</span>
        </li>
      ))}
    </CheckUl>
  );
}

/* ---------- Stats ---------- */

const StatsGrid = styled.div<{ $cols: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $cols }) => $cols}, minmax(0, 1fr));
  border-top: 1px solid ${({ theme }) => theme.colors.line};
  > div {
    padding: 20px 16px 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    border-left: 1px solid ${({ theme }) => theme.colors.line};
  }
  > div:first-child { padding-left: 0; border-left: 0; }
  > div:last-child { padding-right: 0; }
  strong {
    font-size: 40px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: ${({ theme }) => theme.colors.accent};
  }
  span { font-size: 13px; color: ${({ theme }) => theme.colors.muted}; }
  ${({ theme }) => theme.mobile} {
    strong { font-size: 30px; }
  }
`;

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <StatsGrid $cols={items.length}>
      {items.map((s) => (
        <div key={s.label}>
          <strong>{s.value}</strong>
          <span>{s.label}</span>
        </div>
      ))}
    </StatsGrid>
  );
}

"use client";

import Link from "next/link";
import styled from "styled-components";
import { routes } from "@/content/site";
import { useI18n } from "@/i18n/I18nProvider";

const Wrap = styled(Link)<{ $small?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${({ theme }) => theme.colors.ink};
  svg { flex-shrink: 0; }
  span {
    font-weight: 600;
    font-size: ${({ $small }) => ($small ? 18 : 20)}px;
    letter-spacing: -0.01em;
    text-wrap: balance;
  }
  &:hover { color: ${({ theme }) => theme.colors.ink}; }
  ${({ theme }) => theme.mobile} {
    span { font-size: 18px; }
  }
`;

export function Logo({ small }: { small?: boolean }) {
  const { t, href } = useI18n();
  const size = small ? 28 : 32;
  return (
    <Wrap href={href(routes.home)} $small={small}>
      <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
        <path d="M16 3c5 6 8 11 8 16a8 8 0 0 1-16 0c0-5 3-10 8-16Z" fill="#482524" />
        <path d="M16 12v17" stroke="#F5F0E8" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <span>{t.meta.siteName}</span>
    </Wrap>
  );
}

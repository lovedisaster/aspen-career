"use client";

import styled from "styled-components";
import { useI18n } from "@/i18n/I18nProvider";
import { asset } from "@/lib/asset";
import { H2 } from "./ui";

const LogoBand = styled.section`
  grid-column: 1 / -1;
  padding: clamp(16px, 2.4vw, 26px);
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.softSand};
`;

const LogoTitle = styled(H2)`
  color: ${({ theme }) => theme.colors.accent};
  font-size: clamp(19px, 2.2vw, 25px);
  text-align: center;
  text-wrap: balance;
  scroll-margin-top: 88px;
`;

const LogoGrid = styled.ul`
  list-style: none;
  margin: 20px 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;

  li {
    display: grid;
    grid-template-rows: 52px auto;
    justify-items: center;
    align-items: center;
    gap: 8px;
    padding: 10px 8px;
    border-radius: 6px;
    background: ${({ theme }) => theme.colors.paper};
    text-align: center;
    font-size: 12px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.inkSoft};
    line-height: 1.35;
    overflow-wrap: anywhere;
  }

  img {
    display: block;
    max-width: min(126px, 100%);
    max-height: 100%;
    object-fit: contain;
  }

  li[data-name-only] {
    grid-template-rows: 1fr;
    font-size: 14px;
  }

  @media (max-width: 1000px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  ${({ theme }) => theme.mobile} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    li { grid-template-rows: 40px auto; }
  }
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export function EmployerLogoBand({ headingId }: { headingId: string }) {
  const { t } = useI18n();
  const { title, items } = t.home.logos;

  return (
    <LogoBand aria-labelledby={headingId}>
      <LogoTitle id={headingId}>{title}</LogoTitle>
      <LogoGrid role="list">
        {items.map((employer) => (
          <li key={employer.short} data-name-only={employer.logo ? undefined : ""}>
            {employer.logo && (
              // eslint-disable-next-line @next/next/no-img-element -- static export
              <img src={asset(employer.logo)} alt="" loading="lazy" decoding="async" />
            )}
            <span>{employer.name}</span>
          </li>
        ))}
      </LogoGrid>
    </LogoBand>
  );
}

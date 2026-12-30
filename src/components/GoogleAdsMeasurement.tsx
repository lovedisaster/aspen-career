"use client";

import { useEffect, useState } from "react";
import { getMeasurementPreference, setMeasurementPreference, type MeasurementPreference } from "@/lib/googleAds";

/** Optional, reversible advertising measurement consent, with equal access to decline. */
export default function GoogleAdsMeasurement({ locale }: { locale: "en" | "zh" }) {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const saved = getMeasurementPreference();
    if (saved === "granted") setMeasurementPreference(saved);
    setOpen(!saved);
    setReady(true);
  }, []);
  function choose(value: MeasurementPreference) {
    setMeasurementPreference(value);
    setOpen(false);
  }
  if (!ready) return null;
  const zh = locale === "zh";
  const buttonStyle = { border: "1px solid #64748b", borderRadius: 6, background: "white", color: "#172b3a", padding: "8px 13px", cursor: "pointer", font: "inherit", whiteSpace: "nowrap" as const };
  return open ? (
    <aside aria-label={zh ? "广告效果衡量设置" : "Advertising measurement preferences"} style={{ position: "fixed", inset: "auto 12px 12px", zIndex: 1000, maxWidth: 720, margin: "auto", padding: 14, borderRadius: 10, background: "white", color: "#172b3a", border: "1px solid #d4dce0", boxShadow: "0 4px 18px #0002", fontSize: 14, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
      <span style={{ flex: "1 1 280px" }}>{zh ? "我们使用可选的 Google Ads 效果衡量，帮助了解广告是否带来咨询。不会将您填写的咨询资料发送给 Google Ads。" : "We use optional Google Ads measurement to understand which ads lead to enquiries. We do not send your enquiry form details to Google Ads."}</span>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" style={buttonStyle} onClick={() => choose("denied")}>{zh ? "拒绝" : "Decline"}</button>
        <button type="button" style={buttonStyle} onClick={() => choose("granted")}>{zh ? "允许" : "Allow"}</button>
      </div>
    </aside>
  ) : <button type="button" onClick={() => setOpen(true)} style={{ ...buttonStyle, display: "block", margin: "10px auto", fontSize: 12 }}>{zh ? "广告衡量设置" : "Advertising measurement settings"}</button>;
}

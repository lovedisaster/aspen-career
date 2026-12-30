/** Google Ads measurement only; never put enquiry data into the dataLayer. */
const googleAdsId = "AW-18665537136";
const inquiryConversion = `${googleAdsId}/9mjvCKuZq9gdEPD8tcRF`;
const preferenceKey = "aspen-ads-measurement-v1";

export type MeasurementPreference = "granted" | "denied";

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function getMeasurementPreference(): MeasurementPreference | null {
  try {
    const value = window.localStorage.getItem(preferenceKey);
    return value === "granted" || value === "denied" ? value : null;
  } catch { return null; }
}

export function setMeasurementPreference(value: MeasurementPreference) {
  try { window.localStorage.setItem(preferenceKey, value); } catch { /* storage may be blocked */ }
  if (value === "granted") startGoogleAdsMeasurement();
  else (window as TrackingWindow).gtag?.("consent", "update", {
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied",
  });
}

function startGoogleAdsMeasurement() {
  const w = window as TrackingWindow;
  if (!w.gtag) {
    w.dataLayer = w.dataLayer || [];
    w.gtag = function () { w.dataLayer!.push(arguments); };
    w.gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied" });
    w.gtag("js", new Date());
    w.gtag("set", "allow_ad_personalization_signals", false);
    w.gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied", analytics_storage: "denied" });
    w.gtag("config", googleAdsId, { allow_ad_personalization_signals: false });
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`;
    document.head.appendChild(script);
  } else {
    w.gtag("consent", "update", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied", analytics_storage: "denied" });
  }
}

/** Called only after a real successful server response, never after an email draft. */
export function recordSuccessfulInquiry(inquiryId: string) {
  if (getMeasurementPreference() !== "granted") return;
  startGoogleAdsMeasurement();
  (window as TrackingWindow).gtag?.("event", "conversion", { send_to: inquiryConversion, transaction_id: inquiryId });
}

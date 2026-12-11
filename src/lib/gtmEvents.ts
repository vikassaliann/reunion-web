/** GTM / GA4 dataLayer events — AEO & GEO Measurement tab (enquiry + click tracking). */

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function pushDataLayer(event: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

export function pageLocation(): string {
  if (typeof window === "undefined") return "";
  return window.location.href;
}

export function trackWhatsAppClick(opts?: { page_location?: string; property?: string }) {
  pushDataLayer("whatsapp_click", {
    page_location: opts?.page_location ?? pageLocation(),
    property: opts?.property ?? "",
  });
}

export function trackPhoneClick(opts?: { page_location?: string }) {
  pushDataLayer("phone_click", {
    page_location: opts?.page_location ?? pageLocation(),
  });
}

export function trackEmailClick(opts?: { page_location?: string }) {
  pushDataLayer("email_click", {
    page_location: opts?.page_location ?? pageLocation(),
  });
}

export function trackGenerateLead(fields?: {
  page_location?: string;
  property?: string;
  enquiry_type?: string;
  referralSource?: string;
}) {
  pushDataLayer("generate_lead", {
    form_name: "reunion_inquiry",
    page_location: fields?.page_location ?? pageLocation(),
    property: fields?.property ?? "",
    enquiry_type: fields?.enquiry_type ?? "",
    referralSource: fields?.referralSource ?? "",
  });
}
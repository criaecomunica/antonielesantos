declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Helper centralizado para disparar eventos de conversão para Google Analytics 4 e Meta Pixel
 * sempre que os IDs estiverem configurados nas variáveis de ambiente.
 */
export function trackConversion(
  eventName: "schedule_studio" | "course_inquiry" | "gallery_view" | "social_click",
  params?: Record<string, string>
) {
  if (typeof window === "undefined") return;

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
  }

  if (typeof window.fbq === "function") {
    const metaEvent =
      eventName === "schedule_studio" || eventName === "course_inquiry"
        ? "Lead"
        : "ViewContent";
    window.fbq("track", metaEvent, {
      content_name: eventName,
      ...params,
    });
  }
}

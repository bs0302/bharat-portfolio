/**
 * Centralized observability and analytics configuration.
 * Prepare the application for Vercel Web Analytics, Sentry, or Datadog.
 */
type EventName =
  | "resume_download"
  | "github_click"
  | "linkedin_click"
  | "project_view"
  | "contact_email_click";

type EventProperties = Record<string, string | number | boolean | undefined>;

/**
 * Tracks meaningful conversion and navigation events.
 * Currently logs to development console, ready to be wired to production analytics (e.g. Vercel Analytics, PostHog).
 */
export function trackEvent(eventName: EventName, properties?: EventProperties) {
  if (import.meta.env.DEV) {
    console.debug(`[Analytics Event] ${eventName}`, properties || "");
  }
}

/**
 * Centralized error reporting.
 * Captures unhandled exceptions and promise rejections for Sentry or Datadog.
 */
export function reportError(error: Error, context?: Record<string, unknown>) {
  if (import.meta.env.DEV) {
    console.error(`[Error Tracking]`, error, context || "");
  }
}

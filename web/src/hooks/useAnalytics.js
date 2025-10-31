import { useCallback } from "react";

/**
 * Custom React hook for Personal Analytics event tracking
 *
 * @returns {Object} Object containing the trackEvent function
 *
 * @example
 * const MyComponent = () => {
 *   const { trackEvent } = useAnalytics();
 *
 *   const handleClick = () => {
 *     trackEvent('button_click', {
 *       button_id: 'signup',
 *       button_location: 'header'
 *     });
 *   };
 *
 *   return <button onClick={handleClick}>Sign Up</button>;
 * };
 */
export const useAnalytics = () => {
  /**
   * Track a custom event with optional metadata
   *
   * @param {string} eventName - Name of the event to track
   * @param {Object} metadata - Optional object with additional event data
   */
  const trackEvent = useCallback((eventName, metadata = {}) => {
    if (typeof window !== "undefined" && window.trackEvent) {
      window.trackEvent(eventName, metadata);
    } else if (process.env.NODE_ENV === "development") {
      console.warn(
        `Analytics trackEvent called but window.trackEvent is not available. Event: "${eventName}"`,
        metadata,
      );
    }
  }, []);

  return { trackEvent };
};

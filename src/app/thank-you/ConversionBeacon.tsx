"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Fires the lead conversion once the visitor actually lands here.
 *
 * Every website form navigates to /thank-you on success, so this is the one
 * place that counts a real submission — not a button click that might still
 * fail server-side. The ref guards against React's double-invoked effect in
 * development so a single conversion is never reported twice.
 */
export default function ConversionBeacon({ formKind }: { formKind: string }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    trackEvent("generate_lead", { form_kind: formKind });
  }, [formKind]);

  return null;
}

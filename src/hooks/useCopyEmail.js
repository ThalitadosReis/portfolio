import { useCallback, useEffect, useRef, useState } from "react";
import { siteData } from "../data/siteData.js";

// Copies the contact email to the clipboard and reports `copied` for a moment.
// If the clipboard is blocked it falls back to opening the mail app.
export function useCopyEmail(resetAfter = 2000) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(siteData.email);
    } catch {
      window.location.href = `mailto:${siteData.email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), resetAfter);
  }, [resetAfter]);

  return { copied, copy };
}

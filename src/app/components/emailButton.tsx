"use client";

import { useState } from "react";

// The address is assembled in the browser so it never appears in the page source,
// which keeps it away from simple email scrapers.
const parts = ["francisco.moralespuente2022", "gmail", "com"];

export default function EmailButton({ className }: { className: string }) {
  const [address, setAddress] = useState<string | null>(null);

  function reveal() {
    const a = `${parts[0]}@${parts[1]}.${parts[2]}`;
    setAddress(a);
    window.location.href = `mailto:${a}`;
  }

  return (
    <button type="button" onClick={reveal} className={className}>
      {address ?? "Email"}
    </button>
  );
}

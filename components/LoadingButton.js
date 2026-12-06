"use client";
/* "Load more" button preview: shows the spinner state (paging is wired up with the CMS) */
import { useState } from "react";

export default function LoadingButton({ children, reset }) {
  const [loading, setLoading] = useState(false);
  return (
    <button className={`btn btn--outline${loading ? " is-loading" : ""}`} onClick={() => { setLoading(true); if (reset) setTimeout(() => setLoading(false), reset); }}>
      {children} <span className="spinner"></span>
    </button>
  );
}

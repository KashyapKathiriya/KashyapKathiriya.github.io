"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it");
    }
  }
  return (
    <>
      <button type="button" className="button" onClick={copy}>
        Copy address
      </button>
      <span className="status" role="status">{status}</span>
    </>
  );
}

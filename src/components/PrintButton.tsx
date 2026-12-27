"use client";

export function PrintButton() {
  return (
    <button type="button" className="button primary" onClick={() => print()}>
      Print or save as PDF
    </button>
  );
}

"use client";
import Icon from "../Icon";
import { openBooking } from "./bus";

export default function BBookButton({ label = "Check availability", className = "b-btn b-btn--ink" }: { label?: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={openBooking}>
      {label} <Icon name="arrow" size={16} />
    </button>
  );
}

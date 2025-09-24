import React from "react";
export default function InfoCard({ label, value }) {
  return (
    <div className="p-3 rounded-lg bg-white/3">
      <div className="text-xs text-slate-300">{label}</div>
      <div className="font-semibold">{value}</div>
    </div>
  );
}

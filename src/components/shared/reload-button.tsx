
"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

export default function ReloadButton() {
  const [loading, setLoading] = useState(false);

  const handleReload = () => {
    setLoading(true);
    window.location.reload();
  };

  return (
    <button
      onClick={handleReload}
      disabled={loading}
      className="group inline-flex items-center gap-3 rounded-full
      bg-gradient-to-r from-cyan-500 to-teal-500
      px-7 py-3.5 text-sm font-semibold text-white
      shadow-lg shadow-cyan-500/20
      transition-all duration-300
      motion-safe:hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/30
      motion-safe:active:scale-95 disabled:cursor-wait disabled:opacity-70"
    >
      <RefreshCw
        size={18}
        className={loading ? "animate-spin" : "transition-transform motion-safe:group-hover:rotate-180"}
      />
      {loading ? "Reloading..." : "Try Again"}
    </button>
  );
}

import { useEffect, useState } from "react";

export default function IntroCapsule({ onFinish }) {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    // Disable scrolling during intro
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      setHide(true);

      // mark first visit completed
      localStorage.setItem("medconnect_visited", "true");

      setTimeout(() => {
        document.body.style.overflow = "auto";
        onFinish();
      }, 700);
    }, 2800);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, [onFinish]);

  return (
    <div
      // ✅ Double-click anywhere to replay animation
      onDoubleClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        localStorage.removeItem("medconnect_visited");
        window.location.reload();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center
      select-none cursor-pointer
      bg-gradient-to-br from-blue-50 via-white to-blue-100
      transition-opacity duration-700 ${
        hide ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-8">

        {/* Glow Effect */}
        <div className="absolute w-44 h-44 bg-blue-300 opacity-20 blur-3xl rounded-full animate-pulse"></div>

        {/* Capsule */}
        <div className="relative flex items-center justify-center">
          {/* Blue half */}
          <div className="w-28 h-14 rounded-full bg-blue-600 shadow-2xl"></div>

          {/* Sliding white half */}
          <div className="absolute w-14 h-14 right-0 rounded-r-full bg-white animate-slide shadow-inner"></div>
        </div>

        {/* Logo */}
        <h1 className="text-4xl font-bold text-blue-600 tracking-wide animate-fade">
          MedConnect
        </h1>

        {/* Subtitle */}
        <p className="text-sm text-slate-500 animate-fade">
          Connecting Care. Anytime. Anywhere.
        </p>
      </div>
    </div>
  );
}
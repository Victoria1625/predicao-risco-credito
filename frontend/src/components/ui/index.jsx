import React from "react";
import { cn } from "../../utils";

export const Card = ({ children, className }) => (
  <div className={cn("bg-white/[0.04] border border-white/[0.08] rounded-2xl overflow-hidden", className)}>
    {children}
  </div>
);

export const Button = ({ children, variant = "primary", className, ...props }) => {
  const baseStyled =
    "inline-flex items-center justify-center rounded-xl font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:ring-offset-2 focus:ring-offset-transparent disabled:opacity-40 disabled:pointer-events-none px-4 py-2 active:scale-[0.98]";
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 shadow-sm border border-white/10",
    secondary: "bg-white/8 text-white hover:bg-white/12 border border-white/10",
    outline: "border border-white/15 bg-transparent text-slate-200 hover:bg-white/8",
    ghost: "bg-transparent text-slate-400 hover:text-white hover:bg-white/8",
    danger: "bg-red-600 text-white hover:bg-red-500 shadow-sm",
  };
  return (
    <button className={cn(baseStyled, variants[variant], className)} {...props}>
      {children}
    </button>
  );
};

export const Input = React.forwardRef(({ label, error, className, dark = true, ...props }, ref) => (
  <div className="flex flex-col gap-1.5 w-full">
    {label && (
      <label className={cn("text-xs font-semibold uppercase tracking-wider", dark ? "text-slate-500" : "text-slate-600")}>
        {label}
      </label>
    )}
    <input
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-xl border px-3 py-2 text-sm focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
        dark
          ? "border-white/10 bg-white/[0.05] text-white placeholder:text-slate-700 focus:ring-indigo-500/25 focus:border-indigo-400/50"
          : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:ring-indigo-500/10 focus:border-indigo-500",
        error && "border-red-500/60 focus:ring-red-500/20 focus:border-red-400/60",
        className
      )}
      {...props}
    />
    {error && <span className="text-xs text-red-400 font-medium">{error}</span>}
  </div>
));
Input.displayName = "Input";

export const Badge = ({ children, className }) => (
  <span
    className={cn(
      "inline-flex items-center justify-center rounded-full px-3 py-1 text-xs font-black tracking-wide uppercase",
      className
    )}
  >
    {children}
  </span>
);

export const StatBox = ({ label, value, description, trend, icon: Icon }) => (
  <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-5 flex flex-col justify-between h-full hover:bg-white/[0.07] transition-all">
    <div className="flex items-center justify-between mb-2">
      <div className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{label}</div>
      {Icon && <Icon className="w-4 h-4 text-slate-700" />}
    </div>
    <div className="mt-1 flex items-baseline gap-2">
      <div className="text-4xl font-black tracking-tighter text-white">{value}</div>
      {trend && (
        <span className={cn("text-sm font-medium", trend > 0 ? "text-emerald-500" : "text-red-500")}>
          {trend > 0 ? "+" : ""}{trend}%
        </span>
      )}
    </div>
    {description && <div className="mt-1 text-xs text-slate-600 font-medium">{description}</div>}
  </div>
);

export const Spinner = ({ size = "md", className }) => {
  const sizes = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-8 w-8" };
  return (
    <svg
      className={cn("animate-spin text-slate-600", sizes[size], className)}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      ></path>
    </svg>
  );
};

import LoadingSpinner from "./LoadingSpinner";

const variants = {
  primary:
    "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-rose-400 text-white shadow-glow hover:brightness-110 focus-visible:ring-fuchsia-400",
  secondary:
    "bg-white/10 text-white ring-1 ring-white/10 hover:bg-white/15 focus-visible:ring-white/30",
  ghost:
    "bg-transparent text-violet-100 hover:bg-white/10 focus-visible:ring-white/30",
};

const sizes = {
  sm: "px-3 py-2 text-xs",
  md: "px-4 py-3 text-sm",
};

function Button({
  children,
  type = "button",
  variant = "primary",
  disabled = false,
  loading = false,
  onClick,
  className = "",
  fullWidth = false,
  icon: Icon,
  size = "md",
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition duration-200",
    "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#140b28]",
    "disabled:cursor-not-allowed disabled:opacity-60",
    fullWidth ? "w-full" : "",
    sizes[size] ?? sizes.md,
    variants[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} disabled={disabled || loading} onClick={onClick} type={type}>
      {loading ? <LoadingSpinner className="h-4 w-4" /> : Icon ? <Icon className="h-4 w-4" /> : null}
      <span>{children}</span>
    </button>
  );
}

export default Button;

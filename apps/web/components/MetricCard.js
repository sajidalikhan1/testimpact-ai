export default function MetricCard({
  title,
  value,
  description,
  color = "white",
  icon,
}) {
  const colorClasses = {
    white: "text-white",
    green: "text-emerald-400",
    amber: "text-amber-400",
    red: "text-red-400",
    violet: "text-violet-400",
  };

  return (
    <div className="group rounded-2xl border border-white/10 bg-[#111a2e] p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-500/30">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">{title}</p>

        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.04] text-lg text-gray-400">
          {icon}
        </span>
      </div>

      <p
        className={`mt-5 text-3xl font-bold tracking-tight ${
          colorClasses[color] || colorClasses.white
        }`}
      >
        {value}
      </p>

      <p className="mt-2 text-xs text-gray-500">
        {description}
      </p>
    </div>
  );
}
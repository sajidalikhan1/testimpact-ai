export default function FileInputPanel({
  title,
  subtitle,
  value,
  onChange,
  placeholder,
  icon,
}) {
  const fileCount = value
    .split("\n")
    .map((file) => file.trim())
    .filter(Boolean).length;

  return (
    <section className="rounded-2xl border border-white/10 bg-[#111a2e] p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-lg text-violet-300">
            {icon}
          </div>

          <div>
            <h3 className="font-semibold text-white">{title}</h3>

            <p className="mt-1 text-xs text-gray-500">
              {subtitle}
            </p>
          </div>
        </div>

        <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-gray-400">
          {fileCount} files
        </span>
      </div>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        spellCheck="false"
        className="h-48 w-full resize-y rounded-xl border border-white/10 bg-[#0b1020] p-4 font-mono text-xs leading-7 text-gray-200 outline-none transition placeholder:text-gray-600 focus:border-violet-500/60 focus:ring-2 focus:ring-violet-500/10"
      />

      <p className="mt-3 text-[11px] text-gray-500">
        Enter one file path per line.
      </p>
    </section>
  );
}
export default function Header({ apiStatus, onRefresh }) {
  const isConnected = apiStatus === "connected";

  return (
    <header className="mb-8 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-500">
          <span>Workspace</span>
          <span>/</span>
          <span className="text-violet-300">Overview</span>
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Analysis Dashboard
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Understand code changes. Prioritise the right tests.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
          <span
            className={`h-2 w-2 rounded-full ${
              isConnected ? "bg-emerald-400" : "bg-red-400"
            }`}
          />

          <span className="text-xs text-gray-300">
            API {isConnected ? "Connected" : "Unavailable"}
          </span>
        </div>

        <button
          onClick={onRefresh}
          className="rounded-xl border border-white/10 px-4 py-2.5 text-xs font-medium text-gray-300 transition hover:bg-white/5"
        >
          Check connection
        </button>
      </div>
    </header>
  );
}
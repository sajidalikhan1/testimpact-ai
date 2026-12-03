import MetricCard from "./MetricCard";

export default function AnalysisResults({ analysis }) {
  if (!analysis) {
    return null;
  }

  const { summary, metrics, testResults, explanation } = analysis;

  const riskColor =
    summary.riskLevel === "High"
      ? "red"
      : summary.riskLevel === "Medium"
      ? "amber"
      : "green";

  const riskBarColor =
    riskColor === "red"
      ? "bg-red-500"
      : riskColor === "amber"
      ? "bg-amber-400"
      : "bg-emerald-400";

  const affectedTests = testResults.filter(
    (test) => test.isAffected
  );

  return (
    <section className="space-y-6">
      {/* RESULTS HEADER */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-violet-300">
            Analysis complete
          </p>

          <h3 className="mt-2 text-xl font-bold text-white">
            Analysis Results
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {summary.message}
          </p>
        </div>

        <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-400">
          Successfully analysed
        </span>
      </div>

      {/* METRIC CARDS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Risk Score"
          value={`${summary.riskScore}/100`}
          description={`${summary.riskLevel} regression risk`}
          color={riskColor}
          icon="◉"
        />

        <MetricCard
          title="Changed Files"
          value={metrics.totalChangedFiles}
          description="Source files submitted"
          icon="⌘"
        />

        <MetricCard
          title="Affected Tests"
          value={metrics.affectedTestCount}
          description="Potentially related tests"
          color="green"
          icon="✓"
        />

        <MetricCard
          title="Unmatched Files"
          value={metrics.unmatchedFileCount}
          description="Files without a mapped test"
          color={metrics.unmatchedFileCount > 0 ? "amber" : "green"}
          icon="!"
        />
      </div>

      {/* RISK PANEL */}
      <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-semibold text-white">
              Regression Risk Assessment
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Based on the current rule-based scoring model
            </p>
          </div>

          <span
            className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${
              riskColor === "red"
                ? "bg-red-500/10 text-red-400"
                : riskColor === "amber"
                ? "bg-amber-500/10 text-amber-400"
                : "bg-emerald-500/10 text-emerald-400"
            }`}
          >
            {summary.riskLevel} Risk
          </span>
        </div>

        <div className="mt-6 flex items-baseline gap-2">
          <span className="text-5xl font-bold text-white">
            {summary.riskScore}
          </span>

          <span className="text-sm text-gray-500">/100</span>
        </div>

        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all duration-700 ${riskBarColor}`}
            style={{
              width: `${Math.max(
                0,
                Math.min(100, summary.riskScore)
              )}%`,
            }}
          />
        </div>

        <p className="mt-3 text-xs text-gray-500">
          Risk score is a prioritisation heuristic, not a probability
          of failure.
        </p>
      </div>

      {/* TEST RECOMMENDATIONS */}
      <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
        <div className="mb-5">
          <h3 className="font-semibold text-white">
            Recommended Tests
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            Test files identified as potentially related to your changes.
          </p>
        </div>

        {affectedTests.length > 0 ? (
          <div className="space-y-3">
            {affectedTests.map((test) => (
              <div
                key={test.testFile}
                className="rounded-xl border border-emerald-500/15 bg-emerald-500/[0.035] p-4"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <code className="break-all text-xs text-gray-200">
                    {test.testFile}
                  </code>

                  <span className="w-fit rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] text-emerald-400">
                    Affected
                  </span>
                </div>

                <div className="mt-3">
                  <p className="mb-2 text-[10px] uppercase tracking-wider text-gray-500">
                    Matched source files
                  </p>

                  {test.matchedFiles.map((file) => (
                    <code
                      key={file}
                      className="mb-1 block break-all text-xs text-violet-300"
                    >
                      {file}
                    </code>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-amber-500/10 p-4 text-sm text-amber-300">
            No potentially related tests were identified. Review
            test coverage manually.
          </p>
        )}
      </div>

      {/* EXPLANATIONS */}
      <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
        <h3 className="font-semibold text-white">
          Why this risk score?
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          Analysis explanations returned by the backend.
        </p>

        <div className="mt-5 space-y-3">
          {explanation.explanations.map((message, index) => (
            <div
              key={index}
              className="flex gap-3 rounded-lg bg-white/[0.025] p-3"
            >
              <span className="text-violet-400">✦</span>

              <p className="text-sm leading-6 text-gray-300">
                {message}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ALL TEST FILES */}
      <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
        <h3 className="font-semibold text-white">
          All Analysed Test Files
        </h3>

        <p className="mt-1 text-xs text-gray-500">
          Complete mapping results from the analysis.
        </p>

        <div className="mt-5 space-y-2">
          {testResults.map((test) => (
            <div
              key={test.testFile}
              className="flex flex-col justify-between gap-2 rounded-xl border border-white/5 bg-white/[0.02] p-3 sm:flex-row sm:items-center"
            >
              <code className="break-all text-xs text-gray-300">
                {test.testFile}
              </code>

              <span
                className={`w-fit text-[11px] ${
                  test.isAffected
                    ? "text-emerald-400"
                    : "text-gray-500"
                }`}
              >
                {test.isAffected ? "● Affected" : "○ Not matched"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
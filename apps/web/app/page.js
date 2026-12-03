"use client";

import { useState } from "react";
import { runAnalysis } from "../lib/api";

export default function Home() {
  const [changedFiles, setChangedFiles] = useState(
    "src/auth/login.js\nsrc/payment/checkout.js"
  );

  const [testFiles, setTestFiles] = useState(
    "tests/auth/login.test.js\ntests/auth/register.test.js\ntests/payment/checkout.test.js\ntests/user/profile.test.js"
  );

  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function convertTextToArray(text) {
    return text
      .split("\n")
      .map((file) => file.trim())
      .filter(Boolean);
  }

  async function handleAnalysis() {
    setError("");
    setAnalysis(null);

    const changedFileList = convertTextToArray(changedFiles);
    const testFileList = convertTextToArray(testFiles);

    if (changedFileList.length === 0) {
      setError("Please enter at least one changed file.");
      return;
    }

    if (testFileList.length === 0) {
      setError("Please enter your test files.");
      return;
    }

    setLoading(true);

    try {
      const result = await runAnalysis({
        changedFiles: changedFileList,
        testFiles: testFileList,
      });

      setAnalysis(result);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const riskScore = analysis?.summary?.riskScore ?? 0;
  const riskLevel = analysis?.summary?.riskLevel ?? "Unknown";

  const riskColor =
    riskLevel === "High"
      ? "text-red-400"
      : riskLevel === "Medium"
      ? "text-amber-400"
      : "text-emerald-400";

  const affectedTests =
    analysis?.testResults?.filter((test) => test.isAffected) || [];

  return (
    <main className="min-h-screen bg-[#0b1020] text-white">
      <div className="flex min-h-screen">

        {/* SIDEBAR */}
        <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0e1527] p-6 lg:flex lg:flex-col">
          <div className="mb-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-lg font-bold">
                T
              </div>

              <div>
                <h1 className="font-bold">TestImpact AI</h1>
                <p className="text-xs text-gray-400">
                  Intelligent test analysis
                </p>
              </div>
            </div>
          </div>

          <nav className="space-y-2">
            <div className="rounded-lg bg-violet-600/15 px-4 py-3 text-violet-300">
              ◈ Overview
            </div>

            <div className="rounded-lg px-4 py-3 text-gray-400">
              ▣ Repositories
            </div>

            <div className="rounded-lg px-4 py-3 text-gray-400">
              ◉ Analysis History
            </div>

            <div className="rounded-lg px-4 py-3 text-gray-400">
              ⚙ Settings
            </div>
          </nav>

          <div className="mt-auto rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-sm font-medium">
              Developer Preview
            </p>

            <p className="mt-2 text-xs leading-5 text-gray-400">
              TestImpact AI is currently running locally
              using your development API.
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <section className="flex-1 p-5 md:p-8 lg:p-10">
          <div className="mx-auto max-w-6xl">

            {/* HEADER */}
            <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="mb-2 text-sm text-gray-400">
                  Workspace / Overview
                </p>

                <h2 className="text-3xl font-bold tracking-tight">
                  Test Analysis Dashboard
                </h2>

                <p className="mt-2 text-sm text-gray-400">
                  Analyse code changes and identify
                  tests that should be prioritised.
                </p>
              </div>

              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
                ● Local API integration
              </div>
            </header>

            {/* INPUT SECTION */}
            <div className="mb-8 grid gap-6 lg:grid-cols-2">

              {/* CHANGED FILES */}
              <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">
                    Changed source files
                  </h3>

                  <span className="text-xs text-gray-400">
                    One path per line
                  </span>
                </div>

                <textarea
                  value={changedFiles}
                  onChange={(event) =>
                    setChangedFiles(event.target.value)
                  }
                  placeholder="src/auth/login.js"
                  className="h-48 w-full resize-y rounded-xl border border-white/10 bg-[#0b1020] p-4 font-mono text-sm text-gray-200 outline-none transition focus:border-violet-500"
                />

                <p className="mt-3 text-xs text-gray-500">
                  Enter the source files modified in your change.
                </p>
              </div>

              {/* TEST FILES */}
              <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">
                    Available test files
                  </h3>

                  <span className="text-xs text-gray-400">
                    One path per line
                  </span>
                </div>

                <textarea
                  value={testFiles}
                  onChange={(event) =>
                    setTestFiles(event.target.value)
                  }
                  placeholder="tests/auth/login.test.js"
                  className="h-48 w-full resize-y rounded-xl border border-white/10 bg-[#0b1020] p-4 font-mono text-sm text-gray-200 outline-none transition focus:border-violet-500"
                />

                <p className="mt-3 text-xs text-gray-500">
                  Enter the test files available in your repository.
                </p>
              </div>
            </div>

            {/* RUN BUTTON */}
            <div className="mb-8">
              <button
                onClick={handleAnalysis}
                disabled={loading}
                className="rounded-xl bg-violet-600 px-6 py-3 font-semibold transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading
                  ? "Analysing code changes..."
                  : "▶ Run Test Impact Analysis"}
              </button>
            </div>

            {/* ERROR */}
            {error && (
              <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
                {error}
              </div>
            )}

            {/* RESULTS */}
            {analysis && (
              <div className="space-y-6">

                {/* SUMMARY CARDS */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

                  <MetricCard
                    title="Risk Score"
                    value={`${riskScore}/100`}
                    description={riskLevel}
                    valueColor={riskColor}
                  />

                  <MetricCard
                    title="Changed Files"
                    value={analysis.metrics.totalChangedFiles}
                    description="Source files submitted"
                  />

                  <MetricCard
                    title="Affected Tests"
                    value={analysis.metrics.affectedTestCount}
                    description="Potentially relevant tests"
                  />

                  <MetricCard
                    title="Unmatched Files"
                    value={analysis.metrics.unmatchedFileCount}
                    description="Files with no mapped test"
                  />
                </div>

                {/* RISK PANEL */}
                <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">
                        Regression Risk
                      </h3>

                      <p className="mt-1 text-sm text-gray-400">
                        Explainable rule-based assessment
                      </p>
                    </div>

                    <span className={`text-lg font-bold ${riskColor}`}>
                      {riskLevel}
                    </span>
                  </div>

                  <div className="mb-3 flex items-end gap-2">
                    <span className="text-4xl font-bold">
                      {riskScore}
                    </span>

                    <span className="pb-1 text-gray-400">
                      /100
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        riskLevel === "High"
                          ? "bg-red-500"
                          : riskLevel === "Medium"
                          ? "bg-amber-400"
                          : "bg-emerald-400"
                      }`}
                      style={{ width: `${riskScore}%` }}
                    />
                  </div>

                  <p className="mt-3 text-xs text-gray-500">
                    This is a heuristic priority score,
                    not a probability of failure.
                  </p>
                </div>

                {/* TEST RECOMMENDATIONS */}
                <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
                  <h3 className="mb-2 text-lg font-semibold">
                    Recommended Tests
                  </h3>

                  <p className="mb-5 text-sm text-gray-400">
                    Tests identified as potentially related
                    to your code changes.
                  </p>

                  {affectedTests.length > 0 ? (
                    <div className="space-y-3">
                      {affectedTests.map((test) => (
                        <div
                          key={test.testFile}
                          className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4"
                        >
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <code className="break-all text-sm text-gray-200">
                              {test.testFile}
                            </code>

                            <span className="shrink-0 rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
                              Affected
                            </span>
                          </div>

                          <p className="mt-3 text-xs text-gray-400">
                            Matched changed file(s):
                          </p>

                          {test.matchedFiles.map((file) => (
                            <code
                              key={file}
                              className="mt-1 block break-all text-xs text-violet-300"
                            >
                              {file}
                            </code>
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-amber-300">
                      No related tests were identified.
                    </p>
                  )}
                </div>

                {/* EXPLANATIONS */}
                <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
                  <h3 className="mb-4 text-lg font-semibold">
                    Analysis Explanation
                  </h3>

                  <div className="space-y-3">
                    {analysis.explanation.explanations.map(
                      (message, index) => (
                        <div
                          key={index}
                          className="flex gap-3 text-sm text-gray-300"
                        >
                          <span className="text-violet-400">
                            •
                          </span>

                          <p>{message}</p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* ALL TESTS */}
                <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-6">
                  <h3 className="mb-4 text-lg font-semibold">
                    All Test Files Analysed
                  </h3>

                  <div className="space-y-2">
                    {analysis.testResults.map((test) => (
                      <div
                        key={test.testFile}
                        className="flex flex-col gap-2 rounded-lg bg-white/[0.03] p-3 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <code className="break-all text-xs text-gray-300">
                          {test.testFile}
                        </code>

                        <span
                          className={
                            test.isAffected
                              ? "text-xs text-emerald-400"
                              : "text-xs text-gray-500"
                          }
                        >
                          {test.isAffected
                            ? "● Potentially affected"
                            : "○ Not matched"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* EMPTY STATE */}
            {!analysis && !loading && !error && (
              <div className="rounded-2xl border border-dashed border-white/10 p-10 text-center">
                <div className="mb-3 text-3xl">⌘</div>

                <h3 className="font-semibold">
                  Ready to analyse your code
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Enter your files above and run your first
                  analysis using the connected backend.
                </p>
              </div>
            )}

            {/* FOOTER */}
            <footer className="mt-10 border-t border-white/10 pt-5 text-xs text-gray-500">
              TestImpact AI · Day 3 Development ·
              Next.js + Express API
            </footer>
          </div>
        </section>
      </div>
    </main>
  );
}

function MetricCard({
  title,
  value,
  description,
  valueColor = "text-white",
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111a2e] p-5">
      <p className="text-sm text-gray-400">{title}</p>

      <p className={`mt-3 text-3xl font-bold ${valueColor}`}>
        {value}
      </p>

      <p className="mt-2 text-xs text-gray-500">
        {description}
      </p>
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import FileInputPanel from "../components/FileInputPanel";
import AnalysisResults from "../components/AnalysisResults";

import { runAnalysis, checkApiHealth } from "../lib/api";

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
  const [apiStatus, setApiStatus] = useState("checking");

  // CHECK BACKEND CONNECTION
  async function checkConnection() {
    setApiStatus("checking");

    try {
      await checkApiHealth();
      setApiStatus("connected");
    } catch (error) {
      setApiStatus("disconnected");
    }
  }

  // CHECK CONNECTION WHEN PAGE LOADS
  useEffect(() => {
    checkConnection();
  }, []);

  // CONVERT TEXTAREA CONTENT INTO ARRAY
  function convertTextToArray(text) {
    return text
      .split("\n")
      .map((file) => file.trim())
      .filter(Boolean);
  }

  // RUN ANALYSIS
  async function handleAnalysis() {
    setError("");
    setAnalysis(null);

    const changedFileList = convertTextToArray(changedFiles);
    const testFileList = convertTextToArray(testFiles);

    if (changedFileList.length === 0) {
      setError("Please enter at least one changed source file.");
      return;
    }

    if (testFileList.length === 0) {
      setError("Please enter at least one test file.");
      return;
    }

    setLoading(true);

    try {
      const result = await runAnalysis({
        changedFiles: changedFileList,
        testFiles: testFileList,
      });

      setAnalysis(result);
    } catch (error) {
      setError(
        error.message || "Unable to analyse your code changes."
      );

      checkConnection();
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0b1020] text-white">
      <div className="flex min-h-screen flex-col lg:flex-row">

        {/* SIDEBAR */}
        <Sidebar />

        {/* MAIN DASHBOARD */}
        <div className="min-w-0 flex-1 p-5 sm:p-7 lg:p-10">
          <div className="mx-auto max-w-7xl">

            {/* HEADER */}
            <Header
              apiStatus={apiStatus}
              onRefresh={checkConnection}
            />

            {/* WELCOME SECTION */}
            <section className="mb-8">
              <div className="relative overflow-hidden rounded-2xl border border-violet-500/15 bg-gradient-to-br from-violet-600/15 via-[#151b35] to-[#111a2e] p-6 sm:p-8">
                <div className="relative z-10 max-w-2xl">
                  <span className="rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                    Developer Productivity Platform
                  </span>

                  <h2 className="mt-5 text-2xl font-bold leading-tight sm:text-3xl">
                    Ship code with
                    <span className="text-violet-300">
                      {" "}confidence.
                    </span>
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                    Understand the impact of every code change.
                    Identify potentially affected tests and
                    prioritise regression testing.
                  </p>
                </div>

                <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl" />
              </div>
            </section>

            {/* ANALYSIS INPUT */}
            <section className="mb-10">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-violet-300">
                    New analysis
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    Analyse code changes
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Provide source files and available test files.
                  </p>
                </div>

                <span className="w-fit rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-400">
                  Manual input · MVP
                </span>
              </div>

              <div className="grid gap-5 xl:grid-cols-2">
                <FileInputPanel
                  title="Changed source files"
                  subtitle="Files modified in your code change"
                  value={changedFiles}
                  onChange={setChangedFiles}
                  placeholder={
                    "src/auth/login.js\nsrc/payment/checkout.js"
                  }
                  icon="⌘"
                />

                <FileInputPanel
                  title="Available test files"
                  subtitle="Tests available in your project"
                  value={testFiles}
                  onChange={setTestFiles}
                  placeholder={
                    "tests/auth/login.test.js\ntests/payment/checkout.test.js"
                  }
                  icon="✓"
                />
              </div>

              {/* ACTION */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  onClick={handleAnalysis}
                  disabled={loading}
                  className="rounded-xl bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading
                    ? "Analysing changes..."
                    : "▶  Run Test Impact Analysis"}
                </button>

                <p className="text-xs text-gray-500">
                  {loading
                    ? "Waiting for the analysis API..."
                    : "Your analysis runs through the connected backend."}
                </p>
              </div>

              {/* LOADING */}
              {loading && (
                <div className="mt-5 rounded-xl border border-violet-500/20 bg-violet-500/5 p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-violet-400 border-t-transparent" />

                    <p className="text-sm text-violet-300">
                      Processing changed files and mapping tests...
                    </p>
                  </div>
                </div>
              )}

              {/* ERROR */}
              {error && (
                <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                  <p className="text-sm font-medium text-red-300">
                    Analysis failed
                  </p>

                  <p className="mt-1 text-xs text-red-200/70">
                    {error}
                  </p>
                </div>
              )}
            </section>

            {/* RESULTS */}
            {analysis && (
              <AnalysisResults analysis={analysis} />
            )}

            {/* EMPTY STATE */}
            {!analysis && !loading && !error && (
              <section className="rounded-2xl border border-dashed border-white/10 bg-white/[0.015] px-6 py-12 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-500/20 bg-violet-500/10 text-2xl text-violet-300">
                  ◈
                </div>

                <h3 className="mt-5 font-semibold text-white">
                  Your analysis workspace is ready
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                  Enter your changed source files and available tests.
                  Run an analysis to see your regression risk and
                  test recommendations here.
                </p>
              </section>
            )}

            {/* FOOTER */}
            <footer className="mt-12 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-gray-600 sm:flex-row">
              <p>TestImpact AI · Developer Preview</p>

              <p>Built with Next.js, React and Node.js</p>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";
import {
  getRepositories,
  addRepository,
  editRepository,
  removeRepository,
} from "../../lib/repositories";

const emptyForm = {
  name: "",
  url: "",
  branch: "main",
  language: "JavaScript",
  description: "",
};

export default function RepositoriesPage() {
  const [repositories, setRepositories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadRepositories() {
    try {
      setError("");
      const result = await getRepositories();
      setRepositories(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRepositories();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      if (editingId) {
        await editRepository(editingId, form);
        setMessage("Repository updated successfully.");
      } else {
        await addRepository(form);
        setMessage("Repository added successfully.");
      }

      resetForm();
      await loadRepositories();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  function startEditing(repository) {
    setEditingId(repository.id);

    setForm({
      name: repository.name,
      url: repository.url,
      branch: repository.branch,
      language: repository.language,
      description: repository.description || "",
    });

    setMessage("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this repository?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await removeRepository(id);
      setRepositories((previous) =>
        previous.filter((repository) => repository.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }

      setMessage("Repository deleted successfully.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="min-h-screen bg-[#0b1020] px-5 py-8 text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <a
              href="/"
              className="mb-3 inline-block text-sm text-violet-400 hover:text-violet-300"
            >
              ← Back to Dashboard
            </a>

            <h1 className="text-3xl font-bold">
              Repository Management
            </h1>

            <p className="mt-2 text-sm text-slate-400">
              Register and manage the code repositories you want to analyze.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900 px-5 py-3">
            <p className="text-xs text-slate-400">Total repositories</p>
            <p className="text-2xl font-bold">{repositories.length}</p>
          </div>
        </div>

        {error && (
          <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {message && (
          <div className="mb-5 rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-300">
            {message}
          </div>
        )}

        <section className="mb-10 rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold">
              {editingId ? "Edit Repository" : "Add New Repository"}
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Enter the basic information about your project.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Repository Name *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="TestImpact AI"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  GitHub Repository URL *
                </label>
                <input
                  name="url"
                  type="url"
                  value={form.url}
                  onChange={handleChange}
                  required
                  placeholder="https://github.com/username/project"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Default Branch
                </label>
                <input
                  name="branch"
                  value={form.branch}
                  onChange={handleChange}
                  placeholder="main"
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Main Programming Language *
                </label>
                <select
                  name="language"
                  value={form.language}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-violet-500"
                >
                  <option>JavaScript</option>
                  <option>TypeScript</option>
                  <option>Java</option>
                  <option>Python</option>
                  <option>PHP</option>
                  <option>Go</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                placeholder="Briefly describe your project..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-violet-500"
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg bg-violet-600 px-6 py-3 font-medium hover:bg-violet-500 disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Repository"
                    : "Add Repository"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-slate-700 px-6 py-3 hover:bg-slate-800"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Your Repositories
            </h2>

            <button
              onClick={loadRepositories}
              className="text-sm text-violet-400 hover:text-violet-300"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <p className="text-slate-400">Loading repositories...</p>
          ) : repositories.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
              <h3 className="text-lg font-semibold">
                No repositories added yet
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Add your first repository using the form above.
              </p>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {repositories.map((repository) => (
                <article
                  key={repository.id}
                  className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6"
                >
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold">
                        {repository.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">
                        {repository.language} · {repository.branch}
                      </p>
                    </div>

                    <span className="rounded-full bg-violet-500/10 px-3 py-1 text-xs text-violet-300">
                      Registered
                    </span>
                  </div>

                  <p className="mb-4 min-h-10 text-sm text-slate-400">
                    {repository.description || "No description provided."}
                  </p>

                  <a
                    href={repository.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block break-all text-sm text-violet-400 hover:underline"
                  >
                    {repository.url}
                  </a>

                  <p className="mt-4 text-xs text-slate-500">
                    Added: {new Date(repository.createdAt).toLocaleDateString()}
                  </p>

                  <div className="mt-5 flex gap-3 border-t border-slate-800 pt-4">
                    <button
                      onClick={() => startEditing(repository)}
                      className="rounded-lg border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(repository.id)}
                      className="rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-300 hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <p className="mt-10 text-center text-xs text-slate-500">
          TestImpact AI · Repository Management
        </p>
      </div>
    </main>
  );
}

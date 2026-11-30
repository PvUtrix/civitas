import { useState } from "react";
import { societies } from "./model";

// Scores follow the society order in model.ts.
const catalogue = [
  ["Expression", 100, [100, 95, 94, 45]],
  ["Justice", 95, [99, 96, 85, 62]],
  ["Sustainability", 90, [98, 98, 85, 80]],
  ["Enterprise", 85, [95, 85, 100, 72]],
  ["Accessible healthcare", 0, [96, 99, 88, 87]],
  ["Public education", 0, [89, 97, 80, 83]],
  ["Privacy", 0, [97, 86, 93, 61]],
  ["Affordable housing", 0, [78, 95, 66, 86]],
  ["Low taxation", 0, [75, 55, 99, 64]],
  ["Scientific research", 0, [92, 89, 95, 78]],
  ["Community traditions", 0, [69, 73, 66, 97]],
  ["Public safety", 0, [84, 90, 77, 93]],
  ["Open government", 0, [99, 91, 85, 59]],
  ["Disability inclusion", 0, [90, 98, 79, 85]],
  ["Public transport", 0, [84, 97, 68, 88]],
  ["Arts and culture", 0, [94, 82, 88, 92]],
] as const;
const key = "civitas.values.v1";
const defaults = catalogue.map(([, weight]) => Number(weight));
export function loadValues(): number[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) || "null");
    if (
      Array.isArray(data) &&
      data.length === defaults.length &&
      data.every((v) => Number.isInteger(v) && v >= 0 && v <= 100) &&
      data.some((v) => v > 0)
    )
      return data;
  } catch {}
  return defaults;
}
export function rankedSocieties(weights: number[]) {
  const sum = weights.reduce((a, b) => a + b, 0);
  return societies
    .map((s, i) => ({
      ...s,
      match: Math.round(
        catalogue.reduce(
          (total, [, , scores], j) => total + scores[i] * weights[j],
          0,
        ) / sum,
      ),
    }))
    .sort((a, b) => b.match - a.match);
}
export function Values({
  weights,
  onSave,
}: {
  weights: number[];
  onSave: (w: number[]) => void;
}) {
  const [draft, setDraft] = useState(weights),
    [notice, setNotice] = useState("");
  const active = draft.some((v) => v > 0);
  function update(next: number[]) {
    setDraft(next);
    setNotice("");
  }
  return (
    <section className="panel">
      <h2>Personal values</h2>
      <p>
        Set each priority from 0 (exclude) to 100 (highest importance). Your
        match is the weighted average of a society’s illustrative scores.
        Fundamental rights apply at every setting.
      </p>
      <div className="priority-grid">
        {catalogue.map(([label], i) => (
          <label key={label}>
            {label} <output>{draft[i]}</output>
            <input
              aria-label={label}
              type="range"
              min="0"
              max="100"
              step="1"
              value={draft[i]}
              onChange={(e) =>
                update(
                  draft.map((n, j) => (i === j ? Number(e.target.value) : n)),
                )
              }
            />
          </label>
        ))}
      </div>
      {active ? (
        <p>
          <b>Match preview</b> ·{" "}
          {rankedSocieties(draft)
            .map((s) => s.name + " " + s.match + "%")
            .join(" · ")}
        </p>
      ) : (
        <p>Give at least one value a positive priority.</p>
      )}
      <details>
        <summary>Compare society scores by value</summary>
        <div className="tablewrap">
          <table>
            <thead>
              <tr>
                <th>Value</th>
                {societies.map((s) => (
                  <th key={s.name}>{s.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {catalogue.map(([label, , scores]) => (
                <tr key={label}>
                  <th>{label}</th>
                  {scores.map((score, i) => (
                    <td key={i}>{score}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
      <div className="votes">
        <button
          className="primary"
          disabled={!active}
          onClick={() => {
            try {
              localStorage.setItem(key, JSON.stringify(draft));
              onSave(draft);
              setNotice("Priorities saved. Society matches updated.");
            } catch {
              setNotice(
                "Browser storage is unavailable. Your changes could not be saved.",
              );
            }
          }}
        >
          Save priorities
        </button>
        <button className="secondary" onClick={() => update(defaults)}>
          Restore demo weights
        </button>
      </div>
      <p role="status">{notice}</p>
    </section>
  );
}

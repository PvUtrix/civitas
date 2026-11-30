import { useState } from "react";
import { money } from "./model";
type Proposal = {
  id: string;
  operator: string;
  plan: string;
  rights: string;
  ecology: string;
  budget: number;
};
type Round = {
  stage: "proposals" | "ballot" | "closed";
  offers: Proposal[];
  votes: Record<string, string>;
};
const districts = [
  {
    name: "Vale",
    area: "River valley",
    residents: 18400,
    cap: 4800000,
    focus: "Maintain drinking water and flood defences during the handover.",
  },
  {
    name: "Eastmere",
    area: "Lakeside district",
    residents: 12200,
    cap: 3200000,
    focus: "Keep the ferry and shoreline clinics operating year-round.",
  },
  {
    name: "Highfell",
    area: "Upland district",
    residents: 9100,
    cap: 2400000,
    focus: "Maintain rural roads and protect hillside habitats.",
  },
];
const delegates = ["Central ward", "Northern ward", "Southern ward"];
const abstain = "abstain";
function initial(d: (typeof districts)[number]): Round {
  return {
    stage: "proposals",
    votes: {},
    offers: [
      {
        id: "cooperative",
        operator: d.name + " Residents’ Cooperative",
        plan: d.focus + " Retain service staff through a phased transition.",
        rights: "Resident-elected board and independent appeals.",
        ecology: "Publish quarterly habitat and water-quality surveys.",
        budget: Math.round(d.cap * 0.92),
      },
      {
        id: "partnership",
        operator: "Green Basin Partnership",
        plan: "Keep existing service contracts during the first year and staff a round-the-clock response desk.",
        rights: "Public hearings and a resident complaints officer.",
        ecology: "Restore catchment habitats and audit emissions annually.",
        budget: Math.round(d.cap * 0.96),
      },
    ],
  };
}
const keyFor = (name: string) => "civitas.stewardship.v1." + name;
function load(d: (typeof districts)[number]): Round {
  try {
    const r = JSON.parse(localStorage.getItem(keyFor(d.name)) || "null");
    if (
      r &&
      ["proposals", "ballot", "closed"].includes(r.stage) &&
      Array.isArray(r.offers) &&
      r.offers.length >= 2 &&
      r.offers.every(
        (p: Proposal) =>
          p &&
          ["id", "operator", "plan", "rights", "ecology"].every(
            (k) => typeof p[k as keyof Proposal] === "string",
          ) &&
          Number.isFinite(p.budget) &&
          p.budget > 0 &&
          p.budget <= d.cap,
      ) &&
      r.votes &&
      typeof r.votes === "object" &&
      Object.entries(r.votes).every(
        ([ward, id]) =>
          delegates.includes(ward) &&
          (id === abstain || r.offers.some((p: Proposal) => p.id === id)),
      )
    )
      return r;
  } catch {}
  return initial(d);
}
function District({ district: d }: { district: (typeof districts)[number] }) {
  const [r, setRound] = useState(() => load(d)),
    [message, setMessage] = useState(""),
    [editing, setEditing] = useState(false);
  const [ward, setWard] = useState(delegates[0]),
    [choice, setChoice] = useState("");
  function save(next: Round, notice: string) {
    try {
      if (JSON.stringify(load(d)) !== JSON.stringify(r)) {
        setRound(load(d));
        setChoice("");
        setEditing(false);
        setMessage(
          "This round changed in another tab. Review the latest state.",
        );
        return false;
      }
      localStorage.setItem(keyFor(d.name), JSON.stringify(next));
      setRound(next);
      setMessage(notice);
      return true;
    } catch {
      setMessage(
        "Browser storage is unavailable. The change could not be saved.",
      );
      return false;
    }
  }
  const tally = (id: string) =>
    Object.values(r.votes).filter((v) => v === id).length;
  const winner = r.offers.find((p) => tally(p.id) >= 2);
  return (
    <>
      <section className="panel">
        <div className="micro eyebrow">
          {d.area.toUpperCase()} · {d.residents.toLocaleString("en-US")}{" "}
          RESIDENTS
        </div>
        <h2>{d.name} stewardship round</h2>
        <p>{d.focus}</p>
        <div className="fact">
          <b>Annual budget ceiling</b>
          <span>{money(d.cap)}</span>
        </div>
        <div className="fact">
          <b>Round status</b>
          <span>
            {
              {
                proposals: "Accepting proposals",
                ballot: "Resident ballot open",
                closed: "Round closed",
              }[r.stage]
            }
          </span>
        </div>
      </section>
      <section className="panel">
        <h2>Compare stewardship proposals</h2>
        <div className="tablewrap">
          <table className="proposal-comparison">
            <thead>
              <tr>
                <th>Operator</th>
                <th>Annual cost</th>
                <th>Service continuity</th>
                <th>Residents’ rights</th>
                <th>Ecology</th>
              </tr>
            </thead>
            <tbody>
              {r.offers.map((p) => (
                <tr key={p.id}>
                  <th>{p.operator}</th>
                  <td>{money(p.budget)}</td>
                  <td>{p.plan}</td>
                  <td>{p.rights}</td>
                  <td>{p.ecology}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {r.stage === "proposals" && (
          <>
            <div className="votes">
              <button
                className="secondary"
                onClick={() => setEditing(!editing)}
              >
                {editing ? "Cancel proposal" : "Add proposal"}
              </button>
              <button
                className="primary"
                disabled={editing}
                onClick={() =>
                  save(
                    { ...r, stage: "ballot" },
                    "Proposals closed. Resident voting is open.",
                  )
                }
              >
                Open resident ballot
              </button>
            </div>
            {editing && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const form = new FormData(e.currentTarget);
                  const str = (k: string) => String(form.get(k) || "").trim();
                  const proposal = {
                    id: crypto.randomUUID(),
                    operator: str("operator"),
                    plan: str("plan"),
                    rights: str("rights"),
                    ecology: str("ecology"),
                    budget: Number(str("budget")),
                  };
                  if (
                    !proposal.operator ||
                    !proposal.plan ||
                    !proposal.rights ||
                    !proposal.ecology ||
                    r.offers.some(
                      (p) =>
                        p.operator.toLowerCase() ===
                        proposal.operator.toLowerCase(),
                    )
                  ) {
                    setMessage(
                      "Enter a distinct operator name and complete each plan.",
                    );
                    return;
                  }
                  if (
                    save(
                      { ...r, offers: [...r.offers, proposal] },
                      "Proposal added to the comparison.",
                    )
                  )
                    setEditing(false);
                }}
              >
                <p>
                  Use fictional organizations and plans for this browser-only
                  round.
                </p>
                {[
                  ["operator", "Operator name"],
                  ["plan", "Service continuity plan"],
                  ["rights", "Resident rights safeguards"],
                  ["ecology", "Ecological commitments"],
                ].map(([k, label]) => (
                  <label key={k}>
                    {label}
                    <input
                      name={k}
                      required
                      maxLength={k === "operator" ? 80 : 500}
                    />
                  </label>
                ))}
                <label>
                  Annual budget (USD)
                  <input
                    type="number"
                    name="budget"
                    required
                    min="1"
                    max={d.cap}
                    step="1"
                  />
                </label>
                <button className="primary">Submit proposal</button>
              </form>
            )}
          </>
        )}
      </section>
      <section className="panel">
        <h2>Resident consent</h2>
        <p>
          In this illustrative rule, you simulate one delegate for each of three
          wards. Each ward casts one ballot. An operator needs two votes to
          receive the stewardship mandate.
        </p>
        {r.stage === "ballot" && (
          <>
            <label>
              Ward delegate
              <select
                value={ward}
                onChange={(e) => {
                  setWard(e.target.value);
                  setChoice("");
                }}
              >
                {delegates.map((w) => (
                  <option key={w}>{w}</option>
                ))}
              </select>
            </label>
            <label>
              Ballot choice
              <select
                value={choice || r.votes[ward] || ""}
                onChange={(e) => setChoice(e.target.value)}
              >
                <option value="" disabled>
                  Select a proposal
                </option>
                {r.offers.map((p) => (
                  <option value={p.id} key={p.id}>
                    {p.operator}
                  </option>
                ))}
                <option value={abstain}>Withhold consent</option>
              </select>
            </label>
            <button
              className="secondary"
              disabled={!choice || choice === r.votes[ward]}
              onClick={() => {
                if (
                  save(
                    { ...r, votes: { ...r.votes, [ward]: choice } },
                    ward + " ballot recorded.",
                  )
                )
                  setChoice("");
              }}
            >
              Record ward ballot
            </button>
          </>
        )}
        {r.stage !== "proposals" && (
          <>
            <p>
              <b>{Object.keys(r.votes).length} of 3 ward ballots recorded</b>
            </p>
            {r.offers.map((p) => (
              <div className="fact" key={p.id}>
                <b>{p.operator}</b>
                <span>{tally(p.id)} votes</span>
              </div>
            ))}
            <div className="fact">
              <b>Consent withheld</b>
              <span>{tally(abstain)} votes</span>
            </div>
          </>
        )}
        {r.stage === "ballot" && (
          <button
            className="primary"
            disabled={Object.keys(r.votes).length !== 3}
            onClick={() =>
              save(
                { ...r, stage: "closed" },
                "The simulated round is complete.",
              )
            }
          >
            Finalize round
          </button>
        )}
        {r.stage === "closed" && (
          <>
            <h3>
              {winner
                ? "Stewardship awarded to " + winner.operator
                : "No mandate awarded"}
            </h3>
            <p>
              {winner
                ? "The selected service plan and rights safeguards form the simulated mandate."
                : "No proposal secured consent from two wards. Existing services continue."}
            </p>
            <button
              className="secondary"
              onClick={() => {
                if (save(initial(d), "A new demo round has opened."))
                  setChoice("");
              }}
            >
              Start a fresh demo round
            </button>
          </>
        )}
      </section>
      <p role="status">{message}</p>
      <p>
        Stewardship concerns local services. Property rights and political
        membership stay independent. Dispute resolution and enforcement remain
        open questions.
      </p>
    </>
  );
}
export function Territory() {
  const [index, setIndex] = useState(0);
  return (
    <>
      <p className="lead">
        Run a fictional local stewardship competition from proposals to resident
        consent. Each district’s round is saved in this browser.
      </p>
      <section className="panel">
        <label>
          Territory
          <select
            aria-label="Territory"
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {districts.map((d, i) => (
              <option value={i} key={d.name}>
                {d.name}
              </option>
            ))}
          </select>
        </label>
      </section>
      <District key={index} district={districts[index]} />
    </>
  );
}

import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  Landmark,
  LayoutDashboard,
  Compass,
  ScrollText,
  MapPin,
  ChartNoAxesColumnIncreasing,
  Map,
  GitBranch,
  Calculator,
  History,
  UserRound,
  ArrowRight,
  ChevronRight,
  Globe2,
  Menu,
  X,
  Layers,
  Radio,
  ShieldCheck,
  Scale,
  HeartPulse,
  Leaf,
  ChevronLeft,
  BookOpen,
  Github,
  CheckCircle2,
  Percent,
} from "lucide-react";
import { Passport } from "./Passport";
import {
  societies,
  loadHistory,
  key,
  modes,
  reasons,
  money,
  type Society,
  type Entry,
} from "./model";
import { Values, loadValues, rankedSocieties } from "./Values";
import { Budget } from "./Budget";
import { Territory } from "./Territory";
import { Dashboard } from "./Dashboard";
import { Research } from "./Research";
import "./style.css";

const groups = [
  {
    name: "WORKSPACE",
    items: [
      ["overview", "Overview", LayoutDashboard],
      ["market", "Society marketplace", Compass],
      ["contract", "My social contract", ScrollText],
      ["living", "Living anywhere", MapPin],
    ],
  },
  {
    name: "GOVERNANCE",
    items: [
      ["dashboard", "Governance dashboard", ChartNoAxesColumnIncreasing],
      ["territory", "Territory marketplace", Map],
      ["code", "Government as code", GitBranch],
    ],
  },
  {
    name: "PERSONAL",
    items: [
      ["tax", "Tax simulator", Calculator],
      ["history", "Membership history", History],
      ["profile", "Citizen profile", UserRound],
    ],
  },
] as const;
const routes = groups.flatMap((g) => [...g.items]);
function go(path: string) {
  location.hash = path;
}
const path = () => location.hash.slice(1) || "overview";
const button = (label: string, route: string) => (
  <button className="textbutton" onClick={() => go(route)}>
    {label}
    <ArrowRight size={16} />
  </button>
);
function Card({ s }: { s: Society }) {
  return (
    <button className="society" onClick={() => go("review/" + s.name)}>
      <div className={"landscape " + s.name.toLowerCase()}>
        {s.name !== "Solaria" && (
          <img
            src={
              import.meta.env.BASE_URL +
              "images/" +
              s.name.toLowerCase() +
              ".jpg"
            }
            alt=""
          />
        )}
        <span className="match">
          <span /> {s.match}% match
        </span>
      </div>
      <div className="socbody">
        <div className="socname">
          {s.name}
          <ArrowRight size={18} />
        </div>
        <p>{s.motto}</p>
        <div className="cardfoot">
          <Percent size={14} /> {s.rate}% income tax
        </div>
      </div>
    </button>
  );
}
function App() {
  const [route, setRoute] = useState(path),
    [open, setOpen] = useState(false),
    [entries, setEntries] = useState(loadHistory);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    const nav = () => {
      setRoute(path());
      setOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", nav);
    return () => window.removeEventListener("hashchange", nav);
  }, []);
  const [weights, setWeights] = useState(loadValues);
  const ranked = rankedSocieties(weights);
  const current = ranked.find(
    (s) => s.name === (entries.at(-1)?.to || "Solaria"),
  )!;
  const residence =
    entries.filter((e) => e.mode === modes[1]).at(-1)?.to || "Solaria";
  const [page, name] = route.split("/"),
    selected = ranked.find((s) => s.name === name);
  const alt = ranked.filter((s) => s !== current);
  const navPage = page === "review" ? "market" : page;
  const item = routes.find((r) => r[0] === navPage);
  const title =
    page === "review" && selected
      ? selected.name
      : item?.[1] || "Page unavailable";
  function confirm(s: Society, mode: string, reason: string) {
    const latest = loadHistory();
    const from = latest.at(-1)?.to || "Solaria";
    if (from !== current.name) {
      setEntries(latest);
      go("contract");
      return;
    }
    const next = [...latest, { from, to: s.name, mode, reason }];
    try {
      localStorage.setItem(key, JSON.stringify(next));
      setEntries(next);
      setStorageError(false);
      go("history");
    } catch {
      setStorageError(true);
    }
  }
  useEffect(() => {
    const sync = (e: StorageEvent) => {
      if (!e.key || e.key === key) setEntries(loadHistory());
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const profile = (
    <div className="identity">
      <span className="avatar">A</span>
      <span>
        <b>Alexander</b>
        <small>Registry member</small>
      </span>
    </div>
  );
  return (
    <div className="shell">
      {open && (
        <button
          className="scrim"
          aria-label="Close navigation"
          onClick={() => setOpen(false)}
        />
      )}
      <aside className={open ? "opened" : ""}>
        <a className="brand" href="#overview">
          <span>
            <Landmark size={25} />
          </span>
          Civitas
        </a>
        <div className="navscroll">
          <nav>
            {groups.map((g) => (
              <div className="navgroup" key={g.name}>
                <div className="micro">{g.name}</div>
                {g.items.map(([id, label, Icon]) => (
                  <a
                    key={id}
                    href={"#" + id}
                    aria-current={navPage === id ? "page" : undefined}
                  >
                    <Icon size={17} />
                    {label}
                  </a>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <a className="account" href="#profile">
          {profile}
          <ChevronRight size={15} />
        </a>
      </aside>
      <div className="main">
        <header>
          <div className="crumb">
            <button
              className="mobilemenu"
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation"
            >
              {open ? <X /> : <Menu />}
            </button>
            <Layers size={16} />
            <span>Registry</span>
            <ChevronRight size={13} />
            <b>{title}</b>
          </div>
          <div className="header-actions">
            <a className="repo-link" href="https://github.com/PvUtrix/civitas">
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
            <span className="sim"><i />2047 simulation</span>
          </div>
        </header>
        <main>
          {page === "overview" ? (
            <>
              <div className="micro eyebrow">
                <span />
                CITIZEN WORKSPACE
              </div>
              <h1>Registry overview</h1>
              <p className="lead">
                Welcome back, Alexander. Here’s where you stand in the registry.
              </p>
              <div className="overviewgrid">
                <Passport current={current} />
                <section className="notice">
                  <div className="micro">
                    <Radio size={16} /> POLICY BULLETIN
                  </div>
                  <div className="noticedate">Solaria · 30 November 2047</div>
                  <h2>Public expression law adopted</h2>
                  <p>
                    Solaria’s parliament has approved new limits on public
                    expression.
                  </p>
                  <a className="inline-link" href="#code/Solaria">Read Solaria’s policy history</a>
                  {button("Explore alternatives", "market")}
                </section>
              </div>
              <div className="metrics">
                {[
                  [
                    Compass,
                    "Available societies",
                    String(alt.length),
                    "demo offers",
                  ],
                  [
                    ShieldCheck,
                    "Current values match",
                    current.match + "%",
                    current.name,
                  ],
                  [
                    MapPin,
                    "Place of residence",
                    residence,
                    "physical residence",
                  ],
                ].map(([IconRaw, label, val, hint]) => {
                  const Icon = IconRaw as typeof Compass;
                  return (
                    <div className="metric" key={String(label)}>
                      <div className="metriclabel">
                        <Icon size={16} />
                        {String(label)}
                      </div>
                      <strong>{String(val)}</strong>
                      <small>{String(hint)}</small>
                    </div>
                  );
                })}
              </div>
              <div className="sectionline">
                <div>
                  <div className="micro eyebrow">
                    <span />
                    DISCOVERY
                  </div>
                  <h2>Societies for you</h2>
                </div>
                {button("View marketplace", "market")}
              </div>
              <div className="cards">
                {alt.map((s) => (
                  <Card key={s.name} s={s} />
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="micro eyebrow">
                <span />
                {page === "review"
                  ? "SOCIETY MARKETPLACE"
                  : groups.find((g) => g.items.some((i) => i[0] === page))
                      ?.name || "REGISTRY"}
              </div>
              <h1>{title}</h1>
              {page === "market" ? (
                <>
                  <p className="lead">
                    Compare fictional societies against your values and review
                    their terms.{" "}
                    <a className="inline-link" href="#profile">
                      Edit your value priorities
                    </a>
                  </p>
                  <div className="cards">
                    {alt.map((s) => (
                      <Card key={s.name} s={s} />
                    ))}
                  </div>
                  <section className="panel">
                    <h2>Compare offers</h2>
                    <div className="tablewrap">
                      <table>
                        <thead>
                          <tr>
                            {[
                              "Society",
                              "Values match",
                              "Income tax",
                              "Civil liberties",
                              "Healthcare",
                              "Environment",
                            ].map((c) => (
                              <th key={c}>{c}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {alt.map((s) => (
                            <tr key={s.name}>
                              <td>
                                <a href={"#review/" + s.name}>{s.name}</a>
                              </td>
                              <td>{s.match}%</td>
                              <td>{s.rate}%</td>
                              <td>{s.liberty}/100</td>
                              <td>{s.health}/100</td>
                              <td>{s.green}/100</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
                </>
              ) : page === "review" && selected ? (
                <Review
                  key={selected.name}
                  s={selected}
                  current={current}
                  error={storageError}
                  confirm={confirm}
                />
              ) : page === "tax" ? (
                <Tax key={route} initial={selected || current} />
              ) : page === "history" ? (
                <>
                  <p className="lead">
                    A record of your simulated membership changes on this
                    browser.
                  </p>
                  <div className="panel">
                    <h2>Membership record</h2>
                    {[...entries].reverse().map((e, i) => (
                      <div className="record" key={entries.length - i}>
                        <CheckCircle2 />
                        <div>
                          <strong>
                            {e.from} → {e.to}
                          </strong>
                          <p>
                            {e.mode} · {e.reason}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div className="record">
                      <History />
                      <div>
                        <strong>Joined Solaria</strong>
                        <p>Initial demo membership · 2047</p>
                      </div>
                    </div>
                  </div>
                </>
              ) : page === "living" ? (
                <>
                  <p className="lead">
                    Political membership and physical residence can be chosen
                    independently in this scenario.
                  </p>
                  <Fact
                    title="Your residence"
                    rows={[
                      ["Home territory", residence],
                      ["Political membership", current.name],
                      [
                        "Local services",
                        "Your city receives 40% of your simulated income tax.",
                      ],
                    ]}
                  />
                  {button("Explore your tax allocation", "tax")}
                </>
              ) : page === "profile" ? (
                <>
                  <p className="lead">
                    Alexander’s fictional registry profile and personal
                    priorities.
                  </p>
                  <Passport current={current} />
                  <Values weights={weights} onSave={setWeights} />
                </>
              ) : page === "contract" ? (
                <>
                  <p className="lead">
                    Your simulated agreement with {current.name}.
                  </p>
                  <Terms s={current} />
                  {button("Review membership history", "history")}
                </>
              ) : page === "dashboard" ? (
                <Dashboard initial={current.name} />
              ) : page === "territory" ? (
                <Territory />
              ) : page === "code" ? (
                <Research country={selected?.name ?? current.name} />
              ) : (
                <p>
                  Return to the <a href="#overview">registry overview</a>.
                </p>
              )}
            </>
          )}
          <footer>
            <Globe2 size={14} /> Fictional 2047 simulation · No legal or tax
            effect{" "}
            <a href="https://github.com/PvUtrix/civitas#readme">
              <BookOpen size={14} /> Project documents
            </a>
          </footer>
        </main>
      </div>
    </div>
  );
}
function Fact({ title, rows }: { title: string; rows: string[][] }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {rows.map(([k, v]) => (
        <div className="fact" key={k}>
          <b>{k}</b>
          <span>{v}</span>
        </div>
      ))}
    </section>
  );
}
function Terms({ s }: { s: Society }) {
  return (
    <Fact
      title="Social contract"
      rows={[
        [
          "Rights",
          "Expression, association, due process and access to appeal.",
        ],
        [
          "Duties",
          "Contribute " + s.rate + "% of income under this illustrative model.",
        ],
        ["Voting", "Members may propose changes and vote on society policy."],
        [
          "Rights baseline",
          "The common planetary rights baseline survives a change of membership.",
        ],
      ]}
    />
  );
}
function Review({
  s,
  current,
  confirm,
  error,
}: {
  s: Society;
  current: Society;
  confirm: (s: Society, m: string, r: string) => void;
  error: boolean;
}) {
  const [mode, setMode] = useState(modes[0]),
    [reason, setReason] = useState(""),
    [accepted, setAccepted] = useState(false);
  return (
    <>
      <p className="lead">
        {s.motto} · {s.match}% values match
      </p>
      <a className="back" href="#market">
        <ChevronLeft size={15} /> All societies
      </a>
      <div className="metrics">
        {[
          [Scale, "Civil liberties", s.liberty],
          [HeartPulse, "Healthcare", s.health],
          [Leaf, "Environment", s.green],
        ].map(([I, l, v]) => {
          const Icon = I as typeof Scale;
          return (
            <div className="metric" key={String(l)}>
              <div className="metriclabel">
                <Icon size={16} />
                {String(l)}
              </div>
              <strong>
                {String(v)}
                <small>/100</small>
              </strong>
            </div>
          );
        })}
      </div>
      <a className="inline-link" href={"#code/" + s.name}>Read {s.name}’s policy history</a>
      <Terms s={s} />
      {button("Model taxes in " + s.name, "tax/" + s.name)}
      {s !== current && (
        <form
          className="panel"
          onSubmit={(e) => {
            e.preventDefault();
            if (accepted && reason) confirm(s, mode, reason);
          }}
        >
          <h2>Confirm demo contract</h2>
          <p>
            Switch your simulated membership from {current.name} to {s.name}.
          </p>
          <label>
            Residence plan
            <select value={mode} onChange={(e) => setMode(e.target.value)}>
              {modes.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
          </label>
          <label>
            Reason for leaving
            <select
              required
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            >
              <option value="">Select a reason</option>
              {reasons.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />{" "}
            I accept this fictional social contract for the simulation.
          </label>
          {error && (
            <p role="alert">
              Browser storage is unavailable. Enable local storage to record
              this change.
            </p>
          )}
          <button className="primary" disabled={!accepted || !reason}>
            Confirm simulated membership
          </button>
        </form>
      )}
    </>
  );
}
function Tax({ initial }: { initial: Society }) {
  const [s, setS] = useState(initial),
    [income, setIncome] = useState(100000);
  const tax = (income * s.rate) / 100;
  return (
    <>
      <p className="lead">
        Explore illustrative income tax and how contributions follow membership
        and residence.
      </p>
      <section className="panel">
        <label>
          Society
          <select
            aria-label="Society"
            value={s.name}
            onChange={(e) =>
              setS(societies.find((x) => x.name === e.target.value)!)
            }
          >
            {societies.map((x) => (
              <option key={x.name}>{x.name}</option>
            ))}
          </select>
        </label>
        <label>
          Annual income · {money(income)}
          <input
            type="range"
            min="20000"
            max="500000"
            step="1000"
            value={income}
            onChange={(e) => setIncome(Number(e.target.value))}
          />
        </label>
        <div className="bounds">
          <span>$20,000</span>
          <span>$500,000</span>
        </div>
      </section>
      <Fact
        title="Annual breakdown"
        rows={[
          [s.name + " income tax (" + s.rate + "%)", money(tax)],
          ["City · 40%", money(tax * 0.4)],
          ["State · 50%", money(tax * 0.5)],
          ["Solidarity fund · 10%", money(tax * 0.1)],
          ["Net income", money(income - tax)],
        ]}
      />
      <Budget society={s.name} tax={tax} />
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

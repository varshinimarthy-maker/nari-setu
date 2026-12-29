
import React, { useState } from "react";

import {
  Home,
  Menu,
  Search,
  HeartHandshake,
  MessageCircle,
  Landmark,
  ClipboardCheck,
  MapPin,
  Send,
  ShieldCheck
} from "lucide-react";

import { api } from "./services/api";

const nav = [
  ["home", "Home", Home],
  ["assistant", "Rights Assistant", MessageCircle],
  ["schemes", "Scheme Matcher", Landmark],
  ["documents", "Document Checklist", ClipboardCheck],
  ["aid", "Find Legal Aid", MapPin]
];

const services = [
  {
    id: "assistant",
    title: "Rights Assistant",
    description: "Understand your rights and explore possible next steps.",
    Icon: MessageCircle,
    action: "Open Assistant"
  },
  {
    id: "schemes",
    title: "Government Scheme Matcher",
    description: "Discover government schemes that may suit your profile.",
    Icon: Landmark,
    action: "Match Schemes"
  },
  {
    id: "documents",
    title: "Document Navigator",
    description: "Check your required documents and identify missing items.",
    Icon: ClipboardCheck,
    action: "Check Documents"
  },
  {
    id: "aid",
    title: "Find Legal Aid",
    description: "Search for legal assistance in your district.",
    Icon: MapPin,
    action: "Find Centres"
  }
];

const steps = [
  ["1", "Tell SAHAYA what you need", "Ask a question or choose a support service."],
  ["2", "Review the information", "Explore relevant information and possible next steps."],
  ["3", "Find the right support", "Use official sources to verify information and seek assistance."]
];

export default function App() {
  const [page, setPage] = useState("home");

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [busy, setBusy] = useState(false);

  const [profile, setProfile] = useState({
    age: 22,
    state: "Telangana",
    occupation: "student",
    annual_income: 0
  });

  const [matches, setMatches] = useState(null);

  const [required, setRequired] = useState(
    "Identity proof, Residence proof, Education proof"
  );

  const [available, setAvailable] = useState("Identity proof");
  const [docResult, setDocResult] = useState(null);

  const [district, setDistrict] = useState("");
  const [centres, setCentres] = useState(null);

  const [error, setError] = useState("");

  function navigate(id) {
    setPage(id);
    setError("");
  }

  async function sendMessage(e) {
    e.preventDefault();

    if (!message.trim() || busy) return;

    const question = message.trim();

    setChat(old => [
      ...old,
      { role: "user", text: question }
    ]);

    setMessage("");
    setBusy(true);
    setError("");

    try {
      const data = await api.chat(question);

      setChat(old => [
        ...old,
        {
          role: "assistant",
          text: data.answer || "No response received.",
          sources: data.sources || [],
          next: data.next_steps || []
        }
      ]);
    } catch (err) {
      setError(
        `Could not reach backend: ${err.message}. Please check whether the backend is running.`
      );
    } finally {
      setBusy(false);
    }
  }

  async function findSchemes(e) {
    e.preventDefault();
    setError("");
    setMatches(null);

    try {
      const result = await api.matchSchemes({
        ...profile,
        annual_income: Number(profile.annual_income)
      });

      setMatches(result);
    } catch (err) {
      setError(`Scheme matching failed: ${err.message}`);
    }
  }

  async function checkDocs(e) {
    e.preventDefault();
    setError("");
    setDocResult(null);

    try {
      const result = await api.analyzeDocuments(
        required.split(",").map(x => x.trim()).filter(Boolean),
        available.split(",").map(x => x.trim()).filter(Boolean),
        "Selected scheme"
      );

      setDocResult(result);
    } catch (err) {
      setError(`Document analysis failed: ${err.message}`);
    }
  }

  async function findAid(e) {
    e.preventDefault();
    setError("");
    setCentres(null);

    try {
      const result = await api.legalAid(district);
      setCentres(result);
    } catch (err) {
      setError(`Legal aid search failed: ${err.message}`);
    }
  }

  const currentPage = nav.find(item => item[0] === page);

  return (
    <div className="app-shell">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">
            <HeartHandshake size={25} />
          </div>

          <div>
            <b>SAHAYA</b>
            <small>She deserves to know</small>
          </div>
        </div>

        <div className="nav-label">NAVIGATION</div>

        {nav.map(([id, label, Icon]) => (
          <button
            key={id}
            type="button"
            className={`nav-btn ${page === id ? "active" : ""}`}
            onClick={() => navigate(id)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}

        <div className="sidebar-note">
          <ShieldCheck size={18} />
          <span>
            Information-first support. Verify important decisions
            with official authorities.
          </span>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main">

        <header className="topbar">

          <div>
            <span className="eyebrow">
              INCLUSIVE CIVIC SERVICES
            </span>

            <h1>{currentPage?.[1] || "SAHAYA"}</h1>
          </div>

          <span className="status">
            <i />
            Demo workspace
          </span>

        </header>

        {error && (
          <div className="error">
            {error}
          </div>
        )}

        {/* HOME DASHBOARD */}

        {page === "home" && (
          <section className="panel home-panel">

            <div className="home-hero">

              <span className="eyebrow">
                START HERE
              </span>

              <h2>Welcome to SAHAYA 👋</h2>

              <p className="home-subtitle">
                Your Rights. Your Voice. Your Support.
              </p>

              <p>
                A trusted digital companion helping women
                understand their rights and access support services.
              </p>

            </div>

            <div className="service-grid">

              {services.map(service => {
                const Icon = service.Icon;

                return (
                  <article
                    className="service-card"
                    key={service.id}
                  >

                    <div className="service-icon">
                      <Icon size={23} />
                    </div>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <button
                      type="button"
                      className="primary"
                      onClick={() => navigate(service.id)}
                    >
                      {service.action}
                    </button>

                  </article>
                );
              })}

            </div>

            <div className="how-block">

              <h3>How SAHAYA works</h3>

              <div className="steps">

                {steps.map(([number, title, description]) => (
                  <article
                    className="step-card"
                    key={number}
                  >

                    <div className="step-num">
                      {number}
                    </div>

                    <b>{title}</b>

                    <p>{description}</p>

                  </article>
                ))}

              </div>

            </div>

          </section>
        )}

        {/* RIGHTS ASSISTANT */}

        {page === "assistant" && (
          <section className="panel">

            <div className="section-heading">

              <div>
                <span className="eyebrow">MODULE 01</span>

                <h2>Ask SAHAYA</h2>

                <p>
                  Describe your concern in simple words.
                  You can start in English or Telugu.
                </p>
              </div>

              <div className="round-icon">
                <MessageCircle />
              </div>

            </div>

            <div className="chat-window">

              {chat.length === 0 && (
                <div className="empty">

                  <div className="empty-icon">
                    <HeartHandshake size={28} />
                  </div>

                  <h3>
                    You don't have to figure it out alone.
                  </h3>

                  <p>
                    Ask about rights, support services or
                    what steps to consider next.
                  </p>

                  <div className="suggestions">

                    {[
                      "I have a workplace salary issue.",
                      "I need help understanding my rights.",
                      "How can I find legal support?"
                    ].map(question => (
                      <button
                        type="button"
                        key={question}
                        onClick={() => setMessage(question)}
                      >
                        {question}
                      </button>
                    ))}

                  </div>

                </div>
              )}

              {chat.map((item, index) => (
                <div
                  key={index}
                  className={`bubble ${item.role}`}
                >

                  <b>
                    {item.role === "user" ? "You" : "SAHAYA"}
                  </b>

                  <p>{item.text}</p>

                  {item.next?.length > 0 && (
                    <>
                      <b>Possible next steps</b>

                      <ul>
                        {item.next.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ul>
                    </>
                  )}

                  {item.sources?.length > 0 && (
                    <div className="source-links">

                      {item.sources.map((source, i) => (
                        <a
                          key={source.url || i}
                          href={source.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {source.name || "Source"}
                        </a>
                      ))}

                    </div>
                  )}

                </div>
              ))}

              {busy && (
                <div className="bubble assistant">
                  SAHAYA is preparing a response...
                </div>
              )}

            </div>

            <form
              className="chat-form"
              onSubmit={sendMessage}
            >

              <input
                value={message}
                onChange={e => setMessage(e.target.value)}
                placeholder="Describe what you need help with..."
              />

              <button
                type="submit"
                disabled={busy || !message.trim()}
              >
                <Send size={18} />
                Send
              </button>

            </form>

            <p className="disclaimer">
              General information only. Not legal advice
              or emergency assistance.
            </p>

          </section>
        )}

        {/* GOVERNMENT SCHEME MATCHER */}

        {page === "schemes" && (
          <section className="panel">

            <div className="section-heading">

              <div>
                <span className="eyebrow">MODULE 02</span>

                <h2>Find potentially relevant schemes</h2>

                <p>
                  Enter a few details to test the scheme matching engine.
                </p>
              </div>

              <div className="round-icon">
                <Landmark />
              </div>

            </div>

            <form
              className="form-grid"
              onSubmit={findSchemes}
            >

              <label>
                Age

                <input
                  type="number"
                  min="0"
                  max="120"
                  value={profile.age}
                  onChange={e =>
                    setProfile({
                      ...profile,
                      age: Number(e.target.value)
                    })
                  }
                />
              </label>

              <label>
                State

                <input
                  value={profile.state}
                  onChange={e =>
                    setProfile({
                      ...profile,
                      state: e.target.value
                    })
                  }
                />
              </label>

              <label>
                Occupation

                <select
                  value={profile.occupation}
                  onChange={e =>
                    setProfile({
                      ...profile,
                      occupation: e.target.value
                    })
                  }
                >
                  <option value="student">Student</option>
                  <option value="self-employed">Self-employed</option>
                  <option value="unemployed">Unemployed</option>
                  <option value="employed">Employed</option>
                </select>
              </label>

              <label>
                Annual income (₹)

                <input
                  type="number"
                  min="0"
                  value={profile.annual_income}
                  onChange={e =>
                    setProfile({
                      ...profile,
                      annual_income: Number(e.target.value)
                    })
                  }
                />
              </label>

              <button
                className="primary full"
                type="submit"
              >
                Check Scheme Matches
              </button>

            </form>

            {matches && (
              <div className="results">

                <h3>Matching Results</h3>

                <p className="notice">
                  {matches.notice}
                </p>

                {matches.matches?.length > 0 ? (
                  matches.matches.map((match, index) => (
                    <article
                      className="result-card"
                      key={match.id || index}
                    >

                      <b>{match.name}</b>

                      <p>{match.reason}</p>

                      <small>
                        Documents: {match.documents?.join(", ")}
                      </small>

                      <span className="tag">
                        DEMO ONLY
                      </span>

                    </article>
                  ))
                ) : (
                  <p>No matching demo records found.</p>
                )}

              </div>
            )}

          </section>
        )}

        {/* DOCUMENT CHECKLIST */}

        {page === "documents" && (
          <section className="panel">

            <div className="section-heading">

              <div>
                <span className="eyebrow">MODULE 03</span>

                <h2>Document Gap Analyzer</h2>

                <p>
                  Compare required documents with the documents
                  you already have.
                </p>
              </div>

              <div className="round-icon">
                <ClipboardCheck />
              </div>

            </div>

            <form
              className="stack-form"
              onSubmit={checkDocs}
            >

              <label>
                Required documents

                <textarea
                  value={required}
                  onChange={e => setRequired(e.target.value)}
                />

                <small>
                  Separate each item with a comma.
                </small>
              </label>

              <label>
                Documents you have

                <textarea
                  value={available}
                  onChange={e => setAvailable(e.target.value)}
                />

                <small>
                  Separate each item with a comma.
                </small>
              </label>

              <button
                type="submit"
                className="primary"
              >
                Analyze Document Gaps
              </button>

            </form>

            {docResult && (
              <div className="results">

                <h3>
                  Document Readiness: {docResult.completion_percent}%
                </h3>

                <div className="progress">
                  <span
                    style={{
                      width: `${docResult.completion_percent}%`
                    }}
                  />
                </div>

                <div className="two-col">

                  <div>
                    <b className="green">Available</b>

                    {docResult.available?.map((item, index) => (
                      <p key={index}>✓ {item}</p>
                    ))}
                  </div>

                  <div>
                    <b className="red">Missing</b>

                    {docResult.missing?.map((item, index) => (
                      <p key={index}>• {item}</p>
                    ))}
                  </div>

                </div>

                <p className="notice">
                  {docResult.notice}
                </p>

              </div>
            )}

          </section>
        )}

        {/* FIND LEGAL AID */}

        {page === "aid" && (
          <section className="panel">

            <div className="section-heading">

              <div>
                <span className="eyebrow">MODULE 04</span>

                <h2>Legal Aid Directory</h2>

                <p>
                  Search for legal assistance in your district.
                </p>
              </div>

              <div className="round-icon">
                <MapPin />
              </div>

            </div>

            <form
              className="inline-form"
              onSubmit={findAid}
            >

              <input
                value={district}
                onChange={e => setDistrict(e.target.value)}
                placeholder="Enter district, e.g. Hyderabad"
              />

              <button
                type="submit"
                className="primary"
              >
                Search Centres
              </button>

            </form>

            {centres && (
              <div className="results">

                <h3>
                  {centres.count ?? centres.centres?.length ?? 0}
                  {" "}Centre(s) Found
                </h3>

                <p className="notice">
                  {centres.notice}
                </p>

                {centres.centres?.length > 0 ? (
                  centres.centres.map((centre, index) => (
                    <article
                      className="result-card"
                      key={centre.name || index}
                    >

                      <b>{centre.name}</b>

                      <p>{centre.address}</p>

                      <p>{centre.phone}</p>

                      {centre.source_url && (
                        <a
                          href={centre.source_url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Official Source
                        </a>
                      )}

                    </article>
                  ))
                ) : (
                  <p>
                    No verified centre records are currently loaded.
                  </p>
                )}

              </div>
            )}

            <div className="map-placeholder">

              <MapPin size={28} />

              <b>Legal Aid Map</b>

              <span>
                Verified centre coordinates can be displayed
                here using Leaflet and OpenStreetMap.
              </span>

            </div>

          </section>
        )}

        <footer>
          SAHAYA · Hackathon MVP · Verify legal and scheme
          information with official sources.
        </footer>

      </main>

    </div>
  );
}

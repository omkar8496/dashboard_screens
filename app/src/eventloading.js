"use client";

import { useEffect, useState } from "react";
import EventCards from "./component/eventcards";
import Header from "./component/header";
import Sidebar from "./component/sidebar";

const statusFilters = [
  { label: "All", count: 6 },
  { label: "Past", count: 3 },
  { label: "Present", count: 2 },
  { label: "Upcomming", count: 1 },
];

const searchHints = ["Search by event ID", "Search by event name", "Try Sunburn Arena"];

export default function EventLoading() {
  const [activeStatus, setActiveStatus] = useState("All");
  const [query, setQuery] = useState("");
  const [hintIndex, setHintIndex] = useState(0);
  const [hintText, setHintText] = useState("");

  useEffect(() => {
    const fullHint = searchHints[hintIndex];
    let nextLength = 0;

    const typing = window.setInterval(() => {
      nextLength += 1;
      setHintText(fullHint.slice(0, nextLength));

      if (nextLength >= fullHint.length) {
        window.clearInterval(typing);
        window.setTimeout(() => {
          setHintIndex((current) => (current + 1) % searchHints.length);
        }, 1200);
      }
    }, 60);

    return () => window.clearInterval(typing);
  }, [hintIndex]);

  return (
    <main className="event-page">
      <style jsx global>{`
        @font-face {
          font-family: "AtomXPoppins";
          src: url("/text/Poppins/Poppins-Regular.ttf") format("truetype");
          font-weight: 400;
        }

        @font-face {
          font-family: "AtomXPoppins";
          src: url("/text/Poppins/Poppins-SemiBold.ttf") format("truetype");
          font-weight: 600;
        }

        :root {
          --header-height: 58px;
          --sidebar-width: 60px;
          --atom-orange: #e04420;
          --atom-black: #1c1c1c;
          --atom-blue: #341cd6;
          --atom-light-blue: #00a9f2;
          --atom-purple: #d5b7ff;
          --atom-white: #ebebeb;
        }

        body {
          margin: 0;
          background: var(--atom-white);
          color: var(--atom-black);
          font-family: "AtomXPoppins", Arial, sans-serif;
        }

        @media (max-width: 640px) {
          :root {
            --header-height: 52px;
            --sidebar-width: 52px;
          }
        }
      `}</style>

      <Header />
      <Sidebar />
      <section className="page-content" aria-label="Event list content">
        <div className="toolbar">
          <div className="status-filter" role="tablist" aria-label="Event status">
            {statusFilters.map((tab) => (
              <button
                aria-selected={activeStatus === tab.label}
                className={activeStatus === tab.label ? "active" : ""}
                key={tab.label}
                onClick={() => setActiveStatus(tab.label)}
                role="tab"
                type="button"
              >
                <span>{tab.label}</span>
                <strong>{tab.count}</strong>
              </button>
            ))}
          </div>

          <label className="search-box">
            <span className="search-row">
              <svg
                aria-hidden="true"
                fill="none"
                height="18"
                viewBox="0 0 24 24"
                width="18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              {!query && <span className="type-hint">{hintText}</span>}
              <input
                aria-label="Search events by ID or name"
                onChange={(event) => setQuery(event.target.value)}
                type="search"
                value={query}
              />
            </span>
          </label>
        </div>

        <EventCards activeStatus={activeStatus} query={query} />
      </section>

      <style jsx>{`
        .event-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .page-content {
          margin-left: var(--sidebar-width);
          padding: 22px 28px;
        }

        .toolbar {
          width: 100%;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(310px, 420px);
          gap: 18px;
          align-items: end;
          border-bottom: 1px solid rgba(28, 28, 28, 0.1);
        }

        .status-filter {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 24px;
          overflow-x: auto;
        }

        .status-filter button {
          min-width: max-content;
          min-height: 46px;
          border: 0;
          background: transparent;
          color: rgba(28, 28, 28, 0.56);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
          padding: 0 2px;
          position: relative;
          white-space: nowrap;
        }

        .status-filter button::after {
          content: "";
          position: absolute;
          right: 0;
          bottom: -1px;
          left: 0;
          height: 2px;
          background: transparent;
        }

        .status-filter span {
          font-size: 15px;
          font-weight: 600;
        }

        .status-filter strong {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 999px;
          background: #ffffff;
          color: rgba(28, 28, 28, 0.52);
          font-size: 11px;
          font-weight: 600;
          min-width: 26px;
          padding: 4px 7px;
        }

        .status-filter button.active {
          color: #1c1c1c;
        }

        .status-filter button.active::after {
          background: #e04420;
        }

        .status-filter button.active strong {
          background: #1c1c1c;
          border-color: #1c1c1c;
          color: #ffffff;
        }

        .search-box {
          min-height: 38px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.22);
          color: rgba(28, 28, 28, 0.5);
          display: flex;
          align-items: center;
          padding: 0 0 8px;
          position: relative;
        }

        .search-row {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 10px;
          position: relative;
        }

        .search-box input {
          width: 100%;
          min-width: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #1c1c1c;
          font: inherit;
          font-weight: 600;
          position: relative;
          z-index: 1;
        }

        .type-hint {
          position: absolute;
          left: 27px;
          color: rgba(28, 28, 28, 0.44);
          font-size: 13px;
          font-weight: 600;
          pointer-events: none;
        }

        .type-hint::after {
          content: "";
          display: inline-block;
          width: 1px;
          height: 14px;
          margin-left: 3px;
          background: #e04420;
          vertical-align: -2px;
          animation: blink 900ms steps(1) infinite;
        }

        @keyframes blink {
          50% {
            opacity: 0;
          }
        }

        @media (max-width: 640px) {
          .page-content {
            padding: 14px 12px;
          }

          .toolbar {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .status-filter {
            gap: 18px;
          }

          .status-filter button {
            min-width: 86px;
            min-height: 42px;
          }

          .status-filter span {
            font-size: 13px;
          }
        }
      `}</style>
    </main>
  );
}

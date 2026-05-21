"use client";

import { useMemo, useState } from "react";
import Header from "./component/header";
import Sidebar from "./component/sidebar";

const blockedCards = [
  { id: 1, cardId: "24", status: "Active" },
  { id: 2, cardId: "240060131", status: "Active" },
  { id: 3, cardId: "1111111", status: "Active" },
  { id: 4, cardId: "99889988", status: "Active" },
];

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function UnlockIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="10" rx="2" width="14" x="5" y="11" />
      <path d="M8 11V8a4 4 0 0 1 7.5-2" />
    </svg>
  );
}

function BlockIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="22" viewBox="0 0 24 24" width="22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="m5.7 5.7 12.6 12.6" />
    </svg>
  );
}

export default function Blocked() {
  const [query, setQuery] = useState("");

  const filteredCards = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return blockedCards;
    return blockedCards.filter((card) => [card.id, card.cardId, card.status].join(" ").toLowerCase().includes(normalizedQuery));
  }, [query]);

  return (
    <main className="blocked-page">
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
          --atom-purple: #d5b7ff;
          --atom-white: #ebebeb;
        }

        body {
          margin: 0;
          background: var(--atom-white);
          color: var(--atom-black);
          font-family: "AtomXPoppins", Arial, sans-serif;
        }
      `}</style>

      <Header pageTitle="Blocked" />
      <Sidebar activeLabel="Blocked" />

      <section className="blocked-content" aria-label="Blocked IDs">
        <div className="page-title">
          <div>
            <p>Blocked IDs</p>
            <strong>Search, review, and unblock IDs for the active event.</strong>
          </div>
          <div className="title-count">
            <span>{filteredCards.length}</span>
            <strong>listed</strong>
          </div>
        </div>

        <section className="blocked-panel">
          <div className="panel-head">
            <div className="panel-title">
              <span>{filteredCards.length}</span>
              <strong>Cards</strong>
            </div>
            <label className="search-field">
              <SearchIcon />
              <input
                aria-label="Search card"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search Card"
                type="search"
                value={query}
              />
            </label>
          </div>

          <div className="card-list">
            {filteredCards.map((card) => (
              <article className="blocked-row" key={card.id}>
                <div className="row-top">
                  <span className="row-index">#{card.id}</span>
                  <span className="status-pill">{card.status}</span>
                </div>
                <div className="card-id">
                  <small>Card ID</small>
                  <strong>{card.cardId}</strong>
                </div>
                <button className="unblock-button" type="button" title="Unblock card">
                  <UnlockIcon />
                  <span>Unblock</span>
                </button>
              </article>
            ))}
          </div>

          <div className="empty-state">
            <BlockIcon />
            <span>No more blocked IDs to show</span>
          </div>
        </section>
      </section>

      <style jsx>{`
        .blocked-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .blocked-content {
          margin-left: var(--sidebar-width);
          padding: 18px 22px 38px;
        }

        .page-title {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 18px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.12);
          margin-bottom: 14px;
          padding-bottom: 12px;
        }

        .page-title p {
          color: #10182b;
          font-size: clamp(22px, 2.4vw, 30px);
          font-weight: 600;
          line-height: 1.05;
          margin: 0 0 6px;
        }

        .page-title strong {
          color: rgba(28, 28, 28, 0.58);
          font-size: 13px;
          font-weight: 500;
        }

        .title-count {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          background: #ffffff;
          display: flex;
          align-items: baseline;
          gap: 7px;
          padding: 9px 12px;
        }

        .title-count span {
          color: #e04420;
          font-size: 20px;
          font-weight: 600;
        }

        .blocked-panel {
          border: 1px solid rgba(213, 183, 255, 0.5);
          border-left: 3px solid #e04420;
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 14px 32px rgba(28, 28, 28, 0.045);
          padding: 14px;
        }

        .panel-head {
          display: grid;
          grid-template-columns: minmax(120px, auto) minmax(260px, 520px);
          gap: 14px;
          align-items: center;
          border-bottom: 1px solid rgba(28, 28, 28, 0.09);
          padding-bottom: 10px;
        }

        .panel-title {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
        }

        .panel-title span {
          min-width: 28px;
          height: 28px;
          border-radius: 8px;
          background: linear-gradient(135deg, #e04420, #341cd6);
          color: #ffffff;
          display: grid;
          place-items: center;
          font-size: 13px;
          font-weight: 600;
        }

        .panel-title strong {
          color: #1c1c1c;
          font-size: 17px;
          font-weight: 600;
        }

        .search-field {
          min-width: 0;
          min-height: 34px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.2);
          color: rgba(52, 28, 214, 0.5);
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .search-field input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: #1c1c1c;
          font: inherit;
          font-size: 13px;
          font-weight: 600;
        }

        .search-field input::placeholder {
          color: rgba(82, 98, 125, 0.7);
          font-weight: 400;
        }

        .card-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(178px, 1fr));
          gap: 8px;
          padding-top: 9px;
        }

        .blocked-row {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          background:
            linear-gradient(#fbfbfb, #fbfbfb) padding-box,
            linear-gradient(135deg, rgba(224, 68, 32, 0.28), rgba(52, 28, 214, 0.22)) border-box;
          border-color: transparent;
          display: grid;
          gap: 8px;
          min-height: 94px;
          padding: 9px 10px;
        }

        .row-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }

        .row-index {
          color: #e04420;
          font-size: 12px;
          font-weight: 600;
        }

        .card-id {
          display: grid;
          gap: 3px;
        }

        .card-id small {
          color: rgba(28, 28, 28, 0.5);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .card-id strong {
          color: #1c1c1c;
          font-size: 18px;
          font-weight: 600;
          line-height: 1.05;
        }

        .status-pill {
          border-radius: 999px;
          background: rgba(0, 169, 242, 0.12);
          color: #0b7fae;
          font-size: 9px;
          font-weight: 600;
          padding: 4px 8px;
          text-transform: uppercase;
        }

        .unblock-button {
          width: 100%;
          height: 28px;
          border: 0;
          border-radius: 8px;
          background: #1c1c1c;
          color: #ffffff;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font: inherit;
          font-size: 11px;
          font-weight: 600;
        }

        .unblock-button svg {
          width: 15px;
          height: 15px;
        }

        .unblock-button span {
          line-height: 1;
        }

        .empty-state {
          color: rgba(82, 98, 125, 0.68);
          display: grid;
          justify-items: center;
          gap: 7px;
          padding: 28px 0 10px;
          font-size: 12px;
        }

        .empty-state svg {
          color: rgba(82, 98, 125, 0.52);
        }

        @media (max-width: 760px) {
          .blocked-content {
            padding: 18px 14px 34px;
          }

          .page-title {
            align-items: flex-start;
            flex-direction: column;
          }

          .panel-head {
            grid-template-columns: 1fr;
          }

          .blocked-row {
            min-height: 92px;
          }

          .unblock-button {
            grid-column: auto;
            grid-row: auto;
          }
        }
      `}</style>
    </main>
  );
}

"use client";

import { useState } from "react";
import Header from "./component/header";
import Sidebar from "./component/sidebar";

const selectFilters = [
  { label: "Type", placeholder: "Select Type", options: ["Sale", "Topup", "Refund", "Reversal"] },
  { label: "Status", placeholder: "Select Status", options: ["Success", "Pending", "Failed", "Reversed"] },
  { label: "Vendors", placeholder: "Select Vendor", options: ["AtomX", "Topup", "AccessX", "Sale"] },
  { label: "Stalls", placeholder: "Select Stall", options: ["TOPUP", "BEER", "DEMO SALE", "AccessX"] },
];

const textFilters = [
  { label: "Mobile", placeholder: "Card" },
  { label: "Card ID", placeholder: "Card" },
  { label: "TXN-ID", placeholder: "TXN-ID" },
  { label: "Receipt", placeholder: "Receipt" },
  { label: "Device", placeholder: "Device" },
];

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

function EventIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M12 2v20" />
      <path d="m17 5-5-3-5 3" />
      <path d="m17 19-5 3-5-3" />
      <path d="M2 12h20" />
      <path d="m5 7-3 5 3 5" />
      <path d="m19 7 3 5-3 5" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="18" rx="2" width="18" x="3" y="4" />
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <path d="M3 10h18" />
    </svg>
  );
}

function Toggle() {
  return (
    <label className="filter-toggle">
      <input type="checkbox" />
      <i aria-hidden="true" />
    </label>
  );
}

function SelectFilter({ filter }) {
  return (
    <div className="filter-row">
      <div className="filter-label">
        <Toggle />
        <span>{filter.label}</span>
      </div>
      <select defaultValue="">
        <option value="" disabled>
          {filter.placeholder}
        </option>
        {filter.options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

function TextFilter({ filter }) {
  return (
    <div className="filter-row">
      <div className="filter-label">
        <Toggle />
        <span>{filter.label}</span>
      </div>
      <input type="text" placeholder={filter.placeholder} />
    </div>
  );
}

export default function Transactions() {
  const [resultCount] = useState(0);

  return (
    <main className="transactions-page">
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

      <Header pageTitle="Transactions" />
      <Sidebar activeLabel="Transactions" />

      <section className="transactions-content" aria-label="Transaction filters">
        <div className="page-title">
          <div>
            <p>Transactions</p>
            <strong>Filter event transactions by date, type, vendor, stall, card, receipt, or device.</strong>
          </div>
          <button className="dump-button top" type="button">
            <DownloadIcon />
            Download Dump
          </button>
        </div>

        <section className="filter-panel">
          <div className="panel-head">
            <div className="panel-title">
              <span>01</span>
              <strong>Filter</strong>
            </div>
            <div className="event-chip">
              <EventIcon />
              <span>Event</span>
              <strong>ATOMX TEST</strong>
            </div>
          </div>

          <div className="filter-stack">
            <div className="filter-row date-row">
              <div className="filter-label">
                <Toggle />
                <span>Dates</span>
              </div>
              <div className="date-range">
                <CalendarIcon />
                <input aria-label="Start date" placeholder="Start" type="text" />
                <b>-</b>
                <input aria-label="End date" placeholder="End" type="text" />
              </div>
            </div>

            {selectFilters.map((filter) => (
              <SelectFilter filter={filter} key={filter.label} />
            ))}

            {textFilters.map((filter) => (
              <TextFilter filter={filter} key={filter.label} />
            ))}

            <button className="search-button" type="button">
              <SearchIcon />
              Search
            </button>
          </div>
        </section>

        <section className="results-panel">
          <div className="results-count">List ({resultCount})</div>
          <div className="empty-list">No transactions to show. Apply filters and search to load results.</div>
          <button className="dump-button" type="button">
            <DownloadIcon />
            Download Dump
          </button>
        </section>
      </section>

      <style jsx>{`
        .transactions-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .transactions-content {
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

        .filter-panel,
        .results-panel {
          border: 1px solid rgba(213, 183, 255, 0.5);
          border-left: 3px solid #e04420;
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 14px 32px rgba(28, 28, 28, 0.045);
        }

        .filter-panel {
          padding: 14px;
        }

        .panel-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.09);
          padding-bottom: 10px;
        }

        .panel-title {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .panel-title span {
          min-width: 30px;
          height: 30px;
          border-radius: 8px;
          background: linear-gradient(135deg, #e04420, #341cd6);
          color: #ffffff;
          display: grid;
          place-items: center;
          font-size: 12px;
          font-weight: 600;
        }

        .panel-title strong {
          color: #1c1c1c;
          font-size: 18px;
          font-weight: 600;
        }

        .event-chip {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 999px;
          background: #fbfbfb;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 34px;
          padding: 0 14px;
        }

        .event-chip svg,
        .event-chip span {
          color: #0b8394;
        }

        .event-chip span {
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .event-chip strong {
          color: #1c1c1c;
          font-size: 13px;
          font-weight: 600;
        }

        .filter-stack {
          max-width: none;
          margin: 14px 0 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(280px, 1fr));
          gap: 8px 10px;
        }

        :global(.filter-row) {
          display: grid;
          grid-template-columns: 112px minmax(0, 1fr);
          gap: 10px;
          align-items: center;
          min-height: 44px;
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          background: linear-gradient(180deg, #ffffff, #fbfbfb);
          padding: 7px 9px;
        }

        :global(.date-row) {
          grid-column: 1 / -1;
        }

        :global(.filter-label) {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 8px;
          color: #0b8394;
          min-width: 0;
        }

        :global(.filter-label span) {
          font-size: 11px;
          font-weight: 600;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          text-transform: uppercase;
        }

        :global(.filter-toggle) {
          position: relative;
          width: 18px;
          height: 18px;
          flex: 0 0 auto;
        }

        :global(.filter-toggle input) {
          opacity: 0;
          position: absolute;
        }

        :global(.filter-toggle i) {
          inset: 0;
          border: 1px solid rgba(28, 28, 28, 0.16);
          border-radius: 5px;
          background: #ffffff;
          box-shadow: 0 3px 8px rgba(28, 28, 28, 0.06);
          position: absolute;
        }

        :global(.filter-toggle i::before) {
          content: "";
          width: 8px;
          height: 4px;
          border-bottom: 2px solid #ffffff;
          border-left: 2px solid #ffffff;
          opacity: 0;
          left: 4px;
          position: absolute;
          top: 5px;
          transform: rotate(-45deg);
          transition: opacity 160ms ease;
        }

        :global(.filter-toggle input:checked + i) {
          border-color: transparent;
          background: linear-gradient(135deg, #e04420, #341cd6);
        }

        :global(.filter-toggle input:checked + i::before) {
          opacity: 1;
        }

        :global(.filter-row select),
        :global(.filter-row > input) {
          width: 100%;
          min-height: 32px;
          border: 0;
          border-left: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 0;
          background: transparent;
          box-sizing: border-box;
          color: #1c1c1c;
          font: inherit;
          font-size: 12px;
          font-weight: 600;
          outline: none;
          padding: 0 28px 0 12px;
        }

        :global(.filter-row > input::placeholder) {
          color: rgba(82, 98, 125, 0.5);
          font-weight: 500;
        }

        :global(.filter-row select) {
          appearance: none;
          background:
            linear-gradient(45deg, transparent 50%, #1c1c1c 50%) calc(100% - 14px) 13px / 6px 6px no-repeat,
            linear-gradient(135deg, #1c1c1c 50%, transparent 50%) calc(100% - 10px) 13px / 6px 6px no-repeat;
          color: #1c1c1c;
        }

        :global(.filter-row select:focus),
        :global(.filter-row > input:focus),
        :global(.filter-row:focus-within) {
          border-color: rgba(224, 68, 32, 0.5);
          box-shadow: 0 0 0 3px rgba(224, 68, 32, 0.08);
        }

        .date-range {
          border: 0;
          border-left: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 0;
          background: transparent;
          display: grid;
          grid-template-columns: 18px 1fr 18px 1fr;
          align-items: center;
          gap: 8px;
          min-height: 32px;
          padding: 0 0 0 12px;
        }

        .date-range svg,
        .date-range b {
          color: rgba(82, 98, 125, 0.55);
          font-weight: 500;
        }

        .date-range input {
          width: 100%;
          min-height: auto;
          border: 0;
          background: transparent;
          padding: 0;
          text-align: center;
        }

        .search-button,
        .dump-button {
          border: 0;
          border-radius: 8px;
          background: #1c1c1c;
          color: #ffffff;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font: inherit;
          font-size: 13px;
          font-weight: 600;
        }

        .search-button {
          align-self: stretch;
          justify-self: stretch;
          min-height: 44px;
          margin-top: 0;
          padding: 0 20px;
        }

        .dump-button {
          min-height: 36px;
          padding: 0 14px;
          white-space: nowrap;
        }

        .dump-button.top {
          background: #ffffff;
          color: #1c1c1c;
          border: 1px solid rgba(28, 28, 28, 0.1);
        }

        .results-panel {
          display: grid;
          grid-template-columns: minmax(120px, 1fr) auto auto;
          align-items: center;
          gap: 14px;
          margin-top: 10px;
          min-height: 46px;
          padding: 0 12px 0 16px;
        }

        .results-count {
          color: rgba(28, 28, 28, 0.55);
          font-size: 12px;
          font-weight: 500;
        }

        .empty-list {
          color: rgba(82, 98, 125, 0.65);
          font-size: 12px;
          text-align: right;
        }

        @media (max-width: 820px) {
          .page-title,
          .panel-head,
          .results-panel {
            align-items: flex-start;
            flex-direction: column;
            display: flex;
          }

          .filter-stack {
            grid-template-columns: 1fr;
          }

          :global(.filter-row) {
            grid-template-columns: 1fr;
            gap: 7px;
          }

          :global(.date-row) {
            grid-column: auto;
          }

          :global(.filter-label) {
            justify-content: flex-start;
          }

          .date-range {
            grid-template-columns: 18px 1fr 18px 1fr;
          }
        }

        @media (max-width: 640px) {
          .transactions-content {
            padding: 18px 14px 34px;
          }
        }
      `}</style>
    </main>
  );
}

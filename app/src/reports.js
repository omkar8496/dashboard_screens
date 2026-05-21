"use client";

import Header from "./component/header";
import Sidebar from "./component/sidebar";

function ClockIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function AtomIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2c2.8 2.9 4.2 6.2 4.2 10S14.8 19.1 12 22c-2.8-2.9-4.2-6.2-4.2-10S9.2 4.9 12 2Z" />
      <path d="M3.4 7c3.9-.9 7.4-.4 10.7 1.5s5.7 4.5 6.5 8.5c-3.9.9-7.4.4-10.7-1.5S4.2 11 3.4 7Z" />
    </svg>
  );
}

function TypeIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M7 7h10" />
      <path d="M7 12h10" />
      <path d="M7 17h6" />
      <rect height="18" rx="2" width="18" x="3" y="3" />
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

function ChevronIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Toggle({ label }) {
  return (
    <label className="toggle-control">
      <input type="checkbox" />
      <span aria-hidden="true" />
      <strong>{label}</strong>
    </label>
  );
}

function SelectControl({ value }) {
  return (
    <button className="select-control" type="button">
      <span>{value}</span>
      <ChevronIcon />
    </button>
  );
}

export default function Reports() {
  return (
    <main className="reports-page">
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

      <Header pageTitle="Reports" />
      <Sidebar activeLabel="Reports" />

      <section className="reports-content" aria-label="Reports">
        <div className="page-title">
          <div>
            <p>Reports</p>
            <strong>Configure filters and download event, vendor, and summary reports.</strong>
          </div>
        </div>

        <section className="report-card">
          <div className="card-head">
            <div className="panel-title">
              <span>01</span>
              <strong>Filter</strong>
            </div>
            <p>Select report scope before downloading.</p>
          </div>

          <div className="filter-stack">
            <div className="filter-row">
              <div className="filter-label">
                <Toggle label="Dates" />
              </div>
              <div className="date-range">
                <ClockIcon />
                <input aria-label="Start date" placeholder="Start" type="text" />
                <span>-</span>
                <input aria-label="End date" placeholder="End" type="text" />
              </div>
            </div>

            <div className="filter-row">
              <div className="filter-label">
                <Toggle label="Days" />
              </div>
              <SelectControl value="Select Day" />
            </div>

            <div className="filter-row">
              <div className="filter-label">
                <AtomIcon />
                <strong>Event / Vendor</strong>
              </div>
              <SelectControl value="Event Report" />
            </div>

            <div className="filter-row">
              <div className="filter-label">
                <TypeIcon />
                <strong>Type</strong>
              </div>
              <SelectControl value="SUMMARY" />
            </div>

            <div className="filter-row action-row">
              <span aria-hidden="true" />
              <button className="download-button" type="button">
                <DownloadIcon />
                Download
              </button>
            </div>
          </div>
        </section>
      </section>

      <style jsx>{`
        .reports-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .reports-content {
          margin-left: var(--sidebar-width);
          padding: 18px 22px 38px;
        }

        .page-title {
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

        .report-card {
          border: 1px solid rgba(213, 183, 255, 0.5);
          border-left: 3px solid #e04420;
          border-radius: 8px;
          background:
            radial-gradient(circle at 100% 0%, rgba(52, 28, 214, 0.09), transparent 32%),
            #ffffff;
          box-shadow: 0 14px 32px rgba(28, 28, 28, 0.045);
          padding: 14px;
        }

        .card-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.09);
          padding-bottom: 12px;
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

        .card-head p {
          color: rgba(28, 28, 28, 0.5);
          font-size: 12px;
          margin: 0;
        }

        .filter-stack {
          display: grid;
          gap: 10px;
          max-width: 780px;
          padding: 14px 0 2px;
        }

        .filter-row {
          display: grid;
          grid-template-columns: 190px minmax(280px, 1fr);
          align-items: center;
          gap: 14px;
          min-height: 44px;
        }

        .filter-label {
          color: #0b8394;
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 10px;
          min-height: 38px;
        }

        .filter-label > strong,
        .toggle-control strong {
          color: #0b8394;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .toggle-control {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .toggle-control input {
          position: absolute;
          opacity: 0;
        }

        .toggle-control span {
          width: 40px;
          height: 22px;
          border-radius: 999px;
          background: rgba(28, 28, 28, 0.2);
          position: relative;
        }

        .toggle-control span::after {
          content: "";
          position: absolute;
          top: 3px;
          left: 3px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 2px 5px rgba(28, 28, 28, 0.2);
        }

        .date-range,
        .select-control {
          min-height: 42px;
          border: 1px solid rgba(28, 28, 28, 0.1);
          border-radius: 8px;
          background: #f8f8f8;
          color: rgba(82, 98, 125, 0.68);
          display: grid;
          align-items: center;
        }

        .date-range {
          grid-template-columns: 24px 1fr 24px 1fr;
          gap: 8px;
          padding: 0 12px;
        }

        .date-range input {
          min-width: 0;
          border: 0;
          outline: 0;
          background: transparent;
          color: #1c1c1c;
          font: inherit;
          font-size: 13px;
          text-align: center;
        }

        .date-range input::placeholder {
          color: rgba(82, 98, 125, 0.42);
        }

        .select-control {
          border: 1px solid rgba(224, 68, 32, 0.2);
          background: rgba(224, 68, 32, 0.08);
          color: #1c1c1c;
          cursor: pointer;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          grid-template-columns: 1fr auto;
          padding: 0 16px;
          text-align: left;
        }

        .select-control svg {
          justify-self: end;
          color: #e04420;
        }

        .action-row {
          padding-top: 4px;
        }

        .download-button {
          min-height: 42px;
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
          font-size: 14px;
          font-weight: 600;
          min-width: 160px;
          padding: 0 18px;
        }

        @media (max-width: 820px) {
          .filter-row {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
      `}</style>
    </main>
  );
}

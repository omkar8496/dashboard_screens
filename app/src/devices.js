"use client";

import { useMemo, useState } from "react";
import Header from "./component/header";
import Sidebar from "./component/sidebar";

const devices = [
  { id: 1, device: "888", type: "CARD", tag: "wisepos+", stall: "TOPUP CARD MSWIPE", vendor: "Topup", loginAt: "2025-07-28 15:01:16", version: "5.58", closed: "Yes", closedAt: "2025-07-28 18:20:04" },
  { id: 2, device: "1002", type: "CARD", stall: "TOPUP CARD MSWIPE", vendor: "Topup", loginAt: "2025-07-28 15:01:16", version: "5.58", closed: "No", closedAt: "-" },
  { id: 3, device: "1050", type: "CARD", stall: "TOPUP CARD", vendor: "Topup", loginAt: "2025-07-13 23:05:42", version: "5.57", closed: "No", closedAt: "-" },
  { id: 4, device: "1096", type: "ACCESSX", stall: "AccessX", vendor: "AccessX", loginAt: "2025-03-12 14:38:10", version: "5.33", closed: "No", closedAt: "-" },
  { id: 5, device: "1099", type: "MENU", stall: "DEMO SALE", vendor: "Sale", loginAt: "2025-06-04 15:13:53", version: "4.90", closed: "No", closedAt: "-" },
  { id: 6, device: "1114", type: "ITEM_SALE", stall: "BEER", vendor: "Sale", loginAt: "2025-06-24 13:21:29", version: "5.57", closed: "No", closedAt: "-" },
];

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function DeviceIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="18" rx="2" width="12" x="6" y="3" />
      <path d="M10 7h4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="15" viewBox="0 0 24 24" width="15" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="10" rx="2" width="14" x="5" y="11" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="7" rx="1.5" width="7" x="3" y="3" />
      <rect height="7" rx="1.5" width="7" x="14" y="3" />
      <rect height="7" rx="1.5" width="7" x="3" y="14" />
      <rect height="7" rx="1.5" width="7" x="14" y="14" />
    </svg>
  );
}

function RowsIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="16" viewBox="0 0 24 24" width="16" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M3 6h.01" />
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
    </svg>
  );
}

export default function Devices() {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid");

  const filteredDevices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return devices;
    return devices.filter((device) =>
      [device.id, device.device, device.type, device.tag, device.stall, device.vendor, device.loginAt, device.version, device.closed, device.closedAt]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    );
  }, [query]);

  return (
    <main className="devices-page">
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

      <Header pageTitle="Devices" />
      <Sidebar activeLabel="Devices" />

      <section className="devices-content" aria-label="Devices">
        <div className="page-title">
          <div>
            <p>Devices</p>
            <strong>Monitor device sessions, assigned stalls, wallet values, and close state.</strong>
          </div>
          <div className="title-count">
            <span>{filteredDevices.length}</span>
            <strong>listed</strong>
          </div>
        </div>

        <section className="devices-panel">
          <div className="panel-head">
            <div className="panel-title">
              <span>{filteredDevices.length}</span>
              <strong>Device List</strong>
            </div>
            <label className="search-field">
              <SearchIcon />
              <input
                aria-label="Search device"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search Device"
                type="search"
                value={query}
              />
            </label>
            <div className="view-switch" aria-label="Change device view">
              <button
                aria-pressed={viewMode === "grid"}
                className={viewMode === "grid" ? "active" : ""}
                onClick={() => setViewMode("grid")}
                title="Box view"
                type="button"
              >
                <GridIcon />
              </button>
              <button
                aria-pressed={viewMode === "row"}
                className={viewMode === "row" ? "active" : ""}
                onClick={() => setViewMode("row")}
                title="Row view"
                type="button"
              >
                <RowsIcon />
              </button>
            </div>
          </div>

          <div className={`device-list ${viewMode === "row" ? "row-view" : "grid-view"}`}>
            {filteredDevices.map((device) => (
              <article className="device-card" key={device.id}>
                <div className="device-top">
                  <div className="device-icon">
                    <DeviceIcon />
                  </div>
                  <div className="device-main">
                    <span>#{device.id}</span>
                    <h2>{device.device}</h2>
                  </div>
                  <span className="grid-lock">
                    <LockIcon />
                  </span>
                  <button className="row-edit" type="button" title="Edit device">
                    <EditIcon />
                  </button>
                </div>

                <div className="device-tags">
                  <span>{device.type}</span>
                  {device.tag && <span className="orange">{device.tag}</span>}
                </div>

                <div className="assignment">
                  <div>
                    <span>Stall</span>
                    <strong>{device.stall}</strong>
                  </div>
                  <div>
                    <span>Vendor</span>
                    <strong>{device.vendor}</strong>
                  </div>
                </div>

                <div className="device-footer">
                  <div>
                    <small>Login At</small>
                    <strong>{device.loginAt}</strong>
                  </div>
                  <div>
                    <small>Version</small>
                    <strong>{device.version}</strong>
                  </div>
                  <div className="closed-at">
                    <small>Closed At</small>
                    <strong>{device.closedAt}</strong>
                  </div>
                  <span className={device.closed === "Yes" ? "closed yes" : "closed no"}>{device.closed}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>

      <style jsx>{`
        .devices-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .devices-content {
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

        .devices-panel {
          border: 1px solid rgba(213, 183, 255, 0.5);
          border-left: 3px solid #e04420;
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 14px 32px rgba(28, 28, 28, 0.045);
          padding: 14px;
        }

        .panel-head {
          display: grid;
          grid-template-columns: minmax(160px, auto) minmax(280px, 1fr) auto;
          gap: 14px;
          align-items: center;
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

        .view-switch {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 9px;
          background: #f8f8f8;
          display: inline-flex;
          gap: 4px;
          justify-self: end;
          padding: 4px;
        }

        .view-switch button {
          width: 30px;
          height: 30px;
          border: 0;
          border-radius: 7px;
          background: transparent;
          color: rgba(28, 28, 28, 0.62);
          cursor: pointer;
          display: grid;
          place-items: center;
        }

        .view-switch button.active {
          background: #1c1c1c;
          color: #ffffff;
        }

        .view-switch button:not(.active):hover {
          background: rgba(224, 68, 32, 0.08);
          color: #e04420;
        }

        .device-list {
          display: grid;
          align-items: start;
          padding-top: 10px;
        }

        .device-list.grid-view {
          grid-template-columns: repeat(auto-fill, minmax(188px, 1fr));
          gap: 8px;
        }

        .device-list.row-view {
          grid-template-columns: 1fr;
          gap: 0;
        }

        .device-card {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          background:
            linear-gradient(#fbfbfb, #fbfbfb) padding-box,
            linear-gradient(135deg, rgba(224, 68, 32, 0.28), rgba(52, 28, 214, 0.22)) border-box;
          border-color: transparent;
          display: grid;
          gap: 6px;
          padding: 8px;
          position: relative;
        }

        .device-top {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .device-icon {
          width: 24px;
          height: 24px;
          border-radius: 7px;
          background: linear-gradient(135deg, #e04420, #341cd6);
          color: #ffffff;
          display: grid;
          place-items: center;
          flex: 0 0 auto;
        }

        .device-main {
          min-width: 0;
          flex: 1;
        }

        .device-main span {
          color: rgba(52, 28, 214, 0.55);
          font-size: 9px;
          font-weight: 600;
        }

        .device-main h2 {
          color: #1c1c1c;
          font-size: 14px;
          line-height: 1.1;
          margin: 1px 0 0;
        }

        .grid-lock {
          color: rgba(82, 98, 125, 0.7);
          display: grid;
          flex: 0 0 auto;
          place-items: center;
        }

        .row-edit {
          width: 28px;
          height: 28px;
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 7px;
          background: #ffffff;
          color: rgba(28, 28, 28, 0.68);
          cursor: pointer;
          display: none;
          place-items: center;
        }

        .row-edit:hover {
          background: #1c1c1c;
          color: #ffffff;
        }

        .device-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
        }

        .device-tags span {
          border: 1px solid rgba(0, 169, 242, 0.28);
          border-radius: 999px;
          color: #0b948c;
          font-size: 9px;
          font-weight: 600;
          padding: 2px 6px;
        }

        .device-tags .orange {
          border-color: rgba(224, 68, 32, 0.26);
          color: #e04420;
        }

        .assignment {
          border-top: 1px solid rgba(28, 28, 28, 0.07);
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 7px;
          padding-top: 7px;
        }

        .assignment span,
        .device-footer small {
          color: rgba(28, 28, 28, 0.52);
          font-size: 9px;
          font-weight: 600;
          text-transform: uppercase;
        }

        .assignment strong {
          color: rgba(82, 98, 125, 0.9);
          font-size: 11px;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .device-footer {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          align-items: end;
          gap: 8px 10px;
        }

        .device-footer div {
          display: grid;
          gap: 2px;
        }

        .device-footer strong {
          color: #1c1c1c;
          font-size: 11px;
          font-weight: 600;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .closed {
          border-radius: 7px;
          font-size: 10px;
          font-weight: 600;
          justify-self: end;
          padding: 5px 8px;
          text-transform: uppercase;
        }

        .closed.yes {
          background: rgba(0, 169, 242, 0.12);
          color: #0b7fae;
        }

        .closed.no {
          background: rgba(224, 68, 32, 0.1);
          color: #c43b1d;
        }

        .grid-view .assignment {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 6px;
        }

        .grid-view .assignment div {
          display: grid;
          gap: 2px;
          min-width: 0;
        }

        .grid-view .assignment strong {
          color: rgba(82, 98, 125, 0.9);
          font-size: 10px;
        }

        .grid-view .device-footer {
          grid-template-columns: minmax(0, 1fr) 42px;
          gap: 6px;
          padding-right: 38px;
        }

        .grid-view .device-footer small {
          font-size: 8px;
        }

        .grid-view .device-footer strong {
          font-size: 10px;
        }

        .grid-view .closed-at {
          grid-column: 1 / -1;
        }

        .grid-view .closed {
          bottom: 8px;
          justify-self: auto;
          padding: 4px 7px;
          position: absolute;
          right: 8px;
        }

        .row-view .device-card {
          grid-template-columns: minmax(120px, 0.75fr) minmax(100px, 0.52fr) minmax(210px, 1.12fr) minmax(500px, 2fr);
          align-items: center;
          gap: 12px;
          min-height: 64px;
          border: 0;
          border-bottom: 1px solid rgba(28, 28, 28, 0.09);
          border-radius: 0;
          background: transparent;
          padding: 8px 6px;
          box-shadow: none;
        }

        .row-view .device-card:first-child {
          border-top: 1px solid rgba(28, 28, 28, 0.09);
        }

        .row-view .device-card:hover {
          background: rgba(255, 255, 255, 0.68);
        }

        .row-view .device-top {
          min-width: 0;
        }

        .row-view .grid-lock {
          display: none;
        }

        .row-view .row-edit {
          display: grid;
        }

        .row-view .device-tags {
          align-items: center;
        }

        .row-view .assignment {
          border-top: 0;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px;
          padding-top: 0;
        }

        .row-view .assignment div {
          display: grid;
          gap: 4px;
          min-width: 0;
        }

        .row-view .assignment span {
          color: rgba(28, 28, 28, 0.52);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0;
          line-height: 1;
          text-transform: uppercase;
        }

        .row-view .assignment strong {
          color: #1c1c1c;
          font-size: 11px;
          font-weight: 600;
          line-height: 1.15;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .row-view .device-footer {
          display: grid;
          grid-template-columns: minmax(155px, 1.3fr) 72px minmax(130px, 1fr) 58px;
          align-items: center;
          gap: 12px;
        }

        .row-view .device-footer strong {
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .row-view .closed-at strong {
          color: rgba(82, 98, 125, 0.9);
        }

        .row-view .closed {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          justify-self: start;
          min-width: 42px;
          text-align: center;
        }

        @media (max-width: 760px) {
          .devices-content {
            padding: 18px 14px 34px;
          }

          .page-title {
            align-items: flex-start;
            flex-direction: column;
          }

          .panel-head {
            grid-template-columns: 1fr;
          }

          .view-switch {
            justify-self: start;
          }

          .row-view .device-card {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
}

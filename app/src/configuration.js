"use client";

import { useMemo, useState } from "react";
import Header from "./component/header";
import Sidebar from "./component/sidebar";

const vendors = [
  { id: 1, name: "Atomx", type: "FNB", loginCode: "6999" },
  { id: 2, name: "-", type: "TABLES", loginCode: "7886" },
  { id: 3, name: "March", type: "INVENTORY", loginCode: "7887" },
  { id: 4, name: "Access", type: "ACCESSX", loginCode: "7888" },
];

const stalls = [
  { id: 3635, vendor: "AtomX", stall: "TOPUP", devices: 0 },
];

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

function ItemsIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="7" rx="1.5" width="7" x="3" y="3" />
      <rect height="7" rx="1.5" width="7" x="14" y="3" />
      <rect height="7" rx="1.5" width="7" x="3" y="14" />
      <rect height="7" rx="1.5" width="7" x="14" y="14" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="17" viewBox="0 0 24 24" width="17" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="11" rx="2" width="8" x="7" y="3" />
      <rect height="11" rx="2" width="8" x="11" y="10" />
    </svg>
  );
}

function AddDeviceIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <rect height="18" rx="2" width="12" x="4" y="3" />
      <path d="M8 7h4" />
      <path d="M10 17h.01" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M8 6h13" />
      <path d="M8 12h13" />
      <path d="M8 18h13" />
      <path d="M3 6h.01" />
      <path d="M3 12h.01" />
      <path d="M3 18h.01" />
    </svg>
  );
}

function IconButton({ label, children }) {
  return (
    <button className="icon-button" title={label} type="button">
      {children}
    </button>
  );
}

function VendorCard({ vendor }) {
  const displayName = vendor.name === "-" ? "-" : vendor.name;

  return (
    <article className="vendor-card">
      <div className="vendor-number">#{vendor.id}</div>
      <div className="vendor-kv vendor-name">
        <small>Name</small>
        <strong>{displayName}</strong>
      </div>
      <div className="vendor-kv">
        <small>Type</small>
        <strong>{vendor.type}</strong>
      </div>
      <div className="vendor-kv">
        <small>Login</small>
        <strong>{vendor.loginCode}</strong>
      </div>

      <div className="card-actions">
        <IconButton label="Menu">
          <ItemsIcon />
        </IconButton>
        <IconButton label="Link vendor">
          <LinkIcon />
        </IconButton>
        <IconButton label="Add stall">
          <PlusIcon />
        </IconButton>
        <IconButton label="Edit vendor">
          <EditIcon />
        </IconButton>
      </div>
    </article>
  );
}

function StallCard({ stall }) {
  return (
    <article className="stall-card">
      <div className="stall-number">#{stall.id}</div>
      <div className="stall-kv">
        <small>Vendor</small>
        <strong>{stall.vendor}</strong>
      </div>
      <div className="stall-kv">
        <small>Stall</small>
        <strong>{stall.stall}</strong>
      </div>
      <div className="stall-actions">
        <button className="device-control" title="Add device" type="button">
          <strong>{stall.devices}</strong>
          <AddDeviceIcon />
          <PlusIcon />
        </button>
        <span className="action-row">
          <IconButton label="Menu">
            <MenuIcon />
          </IconButton>
          <IconButton label="Edit stall">
            <EditIcon />
          </IconButton>
        </span>
      </div>
    </article>
  );
}

export default function Configuration() {
  const [vendorQuery, setVendorQuery] = useState("");
  const [stallQuery, setStallQuery] = useState("");

  const filteredVendors = useMemo(() => {
    const query = vendorQuery.trim().toLowerCase();
    if (!query) return vendors;
    return vendors.filter((vendor) =>
      [vendor.id, vendor.name, vendor.type, vendor.loginCode].join(" ").toLowerCase().includes(query)
    );
  }, [vendorQuery]);

  const filteredStalls = useMemo(() => {
    const query = stallQuery.trim().toLowerCase();
    if (!query) return stalls;
    return stalls.filter((stall) => [stall.id, stall.vendor, stall.stall].join(" ").toLowerCase().includes(query));
  }, [stallQuery]);

  return (
    <main className="config-page">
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

      <Header pageTitle="Configuration" />
      <Sidebar activeLabel="Configuration" />

      <section className="config-content" aria-label="Configuration content">
        <div className="config-title">
          <div>
            <p>Vendor Configuration</p>
            <strong>Manage vendor access, linked stalls, devices, and menu setup.</strong>
          </div>
        </div>

        <div className="config-grid">
          <section className="panel vendor-panel">
            <div className="panel-head">
              <div className="panel-title">
                <span>{filteredVendors.length}</span>
                <strong>Vendors</strong>
              </div>
              <label className="search-field">
                <SearchIcon />
                <input
                  aria-label="Search vendor"
                  onChange={(event) => setVendorQuery(event.target.value)}
                  placeholder="Search vendor"
                  type="search"
                  value={vendorQuery}
                />
              </label>
              <button className="add-vendor" type="button">
                <PlusIcon />
                Add Vendor
              </button>
            </div>

            <div className="vendor-heading" aria-hidden="true">
              <span>#</span>
              <span>Name</span>
              <span>Type</span>
              <span>Login Code</span>
              <span>Actions</span>
            </div>

            <div className="vendor-list">
              {filteredVendors.map((vendor) => (
                <VendorCard vendor={vendor} key={vendor.id} />
              ))}
            </div>
          </section>

          <section className="panel stall-panel">
            <div className="panel-head">
              <div className="panel-title">
                <span>{filteredStalls.length}</span>
                <strong>Stall</strong>
              </div>
              <label className="search-field compact">
                <SearchIcon />
                <input
                  aria-label="Search stall"
                  onChange={(event) => setStallQuery(event.target.value)}
                  placeholder="Search stall"
                  type="search"
                  value={stallQuery}
                />
              </label>
            </div>

            <div className="stall-list">
              {filteredStalls.map((stall) => (
                <StallCard stall={stall} key={stall.id} />
              ))}
            </div>
          </section>
        </div>
      </section>

      <style jsx>{`
        .config-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .config-content {
          margin-left: var(--sidebar-width);
          padding: 18px 22px 34px;
        }

        .config-title {
          border-bottom: 1px solid rgba(28, 28, 28, 0.12);
          margin-bottom: 14px;
          padding-bottom: 12px;
        }

        .config-title p {
          color: #10182b;
          font-size: clamp(22px, 2.4vw, 30px);
          font-weight: 600;
          line-height: 1.05;
          margin: 0 0 6px;
        }

        .config-title strong {
          color: rgba(28, 28, 28, 0.58);
          font-size: 13px;
          font-weight: 500;
        }

        .add-vendor {
          min-height: 32px;
          border: 0;
          border-radius: 8px;
          background: #1c1c1c;
          color: #ffffff;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font: inherit;
          font-size: 13px;
          font-weight: 600;
          padding: 0 13px;
          white-space: nowrap;
        }

        .config-grid {
          display: grid;
          grid-template-columns: minmax(620px, 1fr) minmax(460px, 0.72fr);
          gap: 14px;
          align-items: start;
        }

        .panel {
          border: 1px solid rgba(213, 183, 255, 0.5);
          border-left: 3px solid #e04420;
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 14px 32px rgba(28, 28, 28, 0.045);
          padding: 14px;
        }

        .panel-head {
          display: grid;
          grid-template-columns: minmax(120px, auto) minmax(0, 1fr) auto;
          gap: 10px;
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
          display: block;
          font-size: 17px;
          font-weight: 600;
          white-space: nowrap;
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

        .vendor-heading {
          display: none;
          grid-template-columns: 52px minmax(120px, 1fr) 112px 118px 132px;
          gap: 12px;
          align-items: center;
          border-bottom: 1px solid rgba(28, 28, 28, 0.08);
          color: #e04420;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.14em;
          padding: 12px 14px 9px;
          text-transform: uppercase;
        }

        .vendor-list {
          display: grid;
          gap: 8px;
          padding-top: 10px;
        }

        :global(.vendor-card),
        :global(.stall-card) {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          background: #fbfbfb;
          display: grid;
          align-items: center;
          gap: 8px;
          padding: 9px 10px;
        }

        :global(.vendor-card) {
          grid-template-columns: 42px minmax(120px, 1fr) 116px 100px 136px;
          gap: 12px;
          min-height: 58px;
          overflow: hidden;
          border: 1px solid transparent;
          border-radius: 9px;
          background:
            linear-gradient(#ffffff, #ffffff) padding-box,
            linear-gradient(135deg, rgba(224, 68, 32, 0.28), rgba(213, 183, 255, 0.72), rgba(52, 28, 214, 0.2)) border-box;
          box-shadow: 0 8px 20px rgba(28, 28, 28, 0.035);
          padding: 10px 12px;
        }

        :global(.vendor-number) {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(28, 28, 28, 0.05);
          color: #e04420;
          display: grid;
          place-items: center;
          font-size: 12px;
          font-weight: 600;
        }

        :global(.vendor-kv) {
          display: grid;
          gap: 5px;
          min-width: 0;
        }

        :global(.vendor-kv small) {
          display: block;
          color: rgba(28, 28, 28, 0.5);
          font-size: 9px;
          font-weight: 600;
          letter-spacing: 0.04em;
          line-height: 1;
          text-transform: uppercase;
        }

        :global(.vendor-kv strong) {
          color: #1c1c1c;
          font-size: 14px;
          font-weight: 600;
          line-height: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        :global(.vendor-kv:not(.vendor-name) strong) {
          color: #1c1c1c;
          font-size: 13px;
          font-weight: 600;
        }

        :global(.vendor-kv:nth-of-type(3) strong) {
          color: #1c1c1c;
          padding: 0;
        }

        :global(.card-actions),
        :global(.stall-actions) {
          display: flex;
          gap: 4px;
          justify-content: flex-end;
        }

        :global(.card-actions) {
          border-left: 1px solid rgba(28, 28, 28, 0.1);
          align-items: center;
          justify-content: space-between;
          min-width: 0;
          padding-left: 12px;
        }

        :global(.icon-button) {
          width: 26px;
          height: 26px;
          border: 0;
          border-radius: 7px;
          background: transparent;
          color: rgba(28, 28, 28, 0.62);
          cursor: pointer;
          display: grid;
          place-items: center;
        }

        :global(.icon-button svg) {
          width: 15px;
          height: 15px;
        }

        :global(.icon-button:hover) {
          background: rgba(224, 68, 32, 0.08);
          color: #e04420;
        }

        :global(.card-actions .icon-button) {
          border: 1px solid rgba(28, 28, 28, 0.09);
          background: #ffffff;
          color: rgba(28, 28, 28, 0.66);
        }

        :global(.card-actions .icon-button:nth-child(3)) {
          border-color: #1c1c1c;
          background: #1c1c1c;
          color: #ffffff;
        }

        :global(.card-actions .icon-button:hover) {
          background: linear-gradient(135deg, #e04420, #341cd6);
          border-color: transparent;
          color: #ffffff;
        }

        .stall-list {
          display: grid;
          gap: 8px;
          padding-top: 10px;
        }

        :global(.stall-card) {
          grid-template-columns: 70px minmax(70px, 1fr) minmax(70px, 1fr) minmax(126px, auto);
          gap: 8px;
          background:
            linear-gradient(#fbfbfb, #fbfbfb) padding-box,
            linear-gradient(135deg, rgba(224, 68, 32, 0.32), rgba(52, 28, 214, 0.28)) border-box;
          border-color: transparent;
          overflow: hidden;
          padding: 10px;
        }

        :global(.stall-number) {
          color: #e04420;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0;
        }

        :global(.stall-kv) {
          display: grid;
          gap: 4px;
          min-width: 0;
        }

        :global(.stall-kv small) {
          color: rgba(28, 28, 28, 0.5);
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0;
          line-height: 1;
        }

        :global(.stall-kv strong) {
          color: #1c1c1c;
          font-size: 13px;
          font-weight: 600;
          line-height: 1;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        :global(.stall-actions) {
          border-left: 1px solid rgba(28, 28, 28, 0.1);
          display: flex;
          align-items: center;
          gap: 6px;
          justify-content: flex-end;
          min-width: 0;
          padding-left: 8px;
        }

        :global(.device-control) {
          min-width: 62px;
          height: 28px;
          border: 0;
          border-radius: 7px;
          background: #1c1c1c;
          color: #ffffff;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font: inherit;
          padding: 0 7px;
        }

        :global(.device-control strong) {
          font-size: 12px;
          font-weight: 600;
        }

        :global(.device-control svg) {
          color: #ffffff;
          width: 15px;
          height: 15px;
        }

        :global(.action-row) {
          display: flex;
          gap: 4px;
          min-width: 0;
        }

        :global(.stall-actions .icon-button) {
          border-color: rgba(28, 28, 28, 0.08);
          color: #52627d;
          background: #ffffff;
        }

        @media (max-width: 1180px) {
          .config-grid {
            grid-template-columns: 1fr;
          }

          .vendor-heading,
          :global(.vendor-card) {
            grid-template-columns: 52px minmax(130px, 1fr) 110px 110px 132px;
          }
        }

        @media (max-width: 760px) {
          .config-content {
            padding: 18px 14px 34px;
          }

          .config-title,
          .panel-head {
            grid-template-columns: 1fr;
            align-items: start;
          }
        }
      `}</style>
    </main>
  );
}

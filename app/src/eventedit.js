"use client";

import { useState } from "react";
import Header from "./component/header";
import Sidebar from "./component/sidebar";

const serviceToggles = [
  "NFC Cashless",
  "Use Pin",
  "Maker Checker",
  "Online Topup",
  "Access Control",
  "Taxation",
];

const posToggles = [
  "Happy Hours",
  "Manual Topup",
  "Round Off",
  "Link Mobile",
  "Use Club Card",
];

const returnToggles = [
  "Return Card Fee",
  "Return Balance",
  "Return Bank Card Balance",
  "Return Card Fee In Cash",
];

const dashToggles = [
  "Show Activation Data",
  "Show Coupon Data",
  "Show Comp Data",
  "Auto Reset Dashboard",
];

const topupRows = [
  { id: 1, cash: 50, token: 50 },
  { id: 2, cash: 100, token: 100 },
  { id: 3, cash: 500, token: 500 },
  { id: 4, cash: 1000, token: 1000 },
];

const sections = [
  {
    title: "Event Details",
    description: "Identity, location, schedule, and billing basics.",
    fields: [
      { label: "Upload Event Poster", type: "upload" },
      { label: "Event Name", placeholder: "Sunburn Arena Mumbai" },
      { label: "Country", placeholder: "India" },
      { label: "City", placeholder: "Mumbai" },
      { label: "Time Zone", placeholder: "GMT+05:30" },
      { label: "Venue", placeholder: "Mahalaxmi Racecourse" },
      { label: "Organiser", placeholder: "AtomX Events" },
      { label: "Client", placeholder: "AtomX" },
      { label: "Currency", placeholder: "INR" },
      { label: "Start Date", type: "date" },
      { label: "End Date", type: "date" },
      { label: "ET Code", placeholder: "ET-740588" },
    ],
  },
  {
    title: "Active Services",
    description: "Enable or disable core event capabilities.",
    fields: serviceToggles.map((label) => ({ label, type: "toggle" })),
  },
  {
    title: "POS",
    description: "Point-of-sale behavior and topup presets.",
    fields: [
      ...posToggles.map((label) => ({ label, type: "toggle" })),
      { label: "Printer", type: "select", options: ["Printer 1", "Printer 2", "Printer 3"] },
      { label: "Topup Buttons", type: "topup" },
      { label: "Topup Password", placeholder: "Enter topup password", type: "password" },
      { label: "Sale Password", placeholder: "Enter sale password", type: "password" },
    ],
  },
  {
    title: "Card",
    description: "Card fee, wallet limits, and return rules.",
    fields: [
      { label: "Card Fee", type: "number", placeholder: "50" },
      { label: "1st Topup", type: "number", placeholder: "600" },
      { label: "Max Wallet", type: "number", placeholder: "10000" },
      { label: "Returns", type: "toggleGroup", items: returnToggles },
      { label: "Return Min Amount", type: "number", placeholder: "0" },
      { label: "Return Max Amount", type: "number", placeholder: "0" },
    ],
  },
  {
    title: "MSWIPE Details",
    description: "Payment gateway credentials and verification details.",
    fields: [
      { label: "Username", placeholder: "Enter username" },
      { label: "Password", placeholder: "Enter password", type: "password" },
      { label: "Verify Client Code", placeholder: "Enter client code" },
      { label: "Verify User ID", placeholder: "Enter user ID" },
      { label: "Verify Password", placeholder: "Enter verify password", type: "password" },
      { label: "UPI API", placeholder: "Enter UPI API" },
    ],
  },
  {
    title: "Dash Settings",
    description: "Dashboard security, visibility, and reset behavior.",
    fields: [
      { label: "Dashboard Password", placeholder: "Enter dashboard password", type: "password" },
      ...dashToggles.map((label) => ({ label, type: "toggle" })),
      { label: "Get New Balance Setting", type: "button" },
    ],
  },
];

function SearchIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="18" viewBox="0 0 24 24" width="18" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="28" viewBox="0 0 24 24" width="28" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M17 8 12 3 7 8" />
      <path d="M12 3v12" />
    </svg>
  );
}

function Toggle({ label }) {
  return (
    <label className="toggle-row">
      <span>{label}</span>
      <input type="checkbox" defaultChecked />
      <i aria-hidden="true" />
      <style jsx>{`
        .toggle-row {
          min-height: 38px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.08);
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          padding: 0 2px;
        }

        span {
          color: rgba(28, 28, 28, 0.8);
          font-size: 12px;
          font-weight: 600;
        }

        input {
          position: absolute;
          opacity: 0;
        }

        i {
          width: 38px;
          height: 22px;
          border-radius: 999px;
          background: rgba(28, 28, 28, 0.16);
          flex: 0 0 auto;
          position: relative;
          transition: background 160ms ease;
        }

        i::before {
          content: "";
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 2px 5px rgba(28, 28, 28, 0.22);
          position: absolute;
          top: 3px;
          left: 3px;
          transition: transform 160ms ease;
        }

        input:checked + i {
          background: linear-gradient(135deg, #e04420, #341cd6);
        }

        input:checked + i::before {
          transform: translateX(16px);
        }
      `}</style>
    </label>
  );
}

function TextField({ field }) {
  return (
    <label className="field">
      <span>{field.label}</span>
      <input type={field.type || "text"} placeholder={field.placeholder || field.label} />
    </label>
  );
}

function SelectField({ field }) {
  return (
    <label className="field">
      <span>{field.label}</span>
      <select defaultValue="">
        <option value="" disabled>
          Select {field.label}
        </option>
        {field.options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function PosterUpload() {
  return (
    <label className="poster-upload">
      <input type="file" accept="image/*" />
      <UploadIcon />
      <strong>Upload event poster</strong>
      <span>Drag and drop or browse media</span>
    </label>
  );
}

function TopupButtons() {
  return (
    <div className="topup-panel">
      <div className="topup-title">Topup Buttons</div>
      {topupRows.map((row) => (
        <div className="topup-row" key={row.id}>
          <strong>#{row.id}</strong>
          <label>
            <span>Cash</span>
            <input type="number" defaultValue={row.cash} />
          </label>
          <label>
            <span>Token</span>
            <input type="number" defaultValue={row.token} />
          </label>
        </div>
      ))}
    </div>
  );
}

function ActionButton({ label }) {
  return (
    <button className="secondary-action" type="button">
      {label}
    </button>
  );
}

function ToggleGroup({ field }) {
  return (
    <div className="toggle-group">
      <div className="group-title">{field.label}</div>
      <div className="toggle-grid">
        {field.items.map((item) => (
          <Toggle label={item} key={item} />
        ))}
      </div>
    </div>
  );
}

function FieldRenderer({ field }) {
  if (field.type === "upload") return <PosterUpload />;
  if (field.type === "toggle") return <Toggle label={field.label} />;
  if (field.type === "select") return <SelectField field={field} />;
  if (field.type === "topup") return <TopupButtons />;
  if (field.type === "toggleGroup") return <ToggleGroup field={field} />;
  if (field.type === "button") return <ActionButton label={field.label} />;
  return <TextField field={field} />;
}

function fieldMatches(field, query) {
  if (!query) return true;
  const source = [field.label, field.placeholder, field.options?.join(" "), field.items?.join(" ")].join(" ").toLowerCase();
  return source.includes(query);
}

function EventSection({ section, query }) {
  const normalizedQuery = query.trim().toLowerCase();
  const sectionMatches = section.title.toLowerCase().includes(normalizedQuery) || section.description.toLowerCase().includes(normalizedQuery);
  const fields = section.fields.filter((field) => sectionMatches || fieldMatches(field, normalizedQuery));

  if (fields.length === 0) return null;
  const sectionClass = `settings-section section-${section.title.toLowerCase().replaceAll(" ", "-")}`;

  return (
    <section className={sectionClass}>
      <div className="section-copy">
        <h2>{section.title}</h2>
        <p>{section.description}</p>
      </div>
      <div className="section-fields">
        {fields.map((field) => (
          <FieldRenderer field={field} key={field.label} />
        ))}
      </div>
    </section>
  );
}

export default function EventEdit() {
  const [query, setQuery] = useState("");
  const leftSections = sections.filter((section) => ["Event Details", "POS", "MSWIPE Details"].includes(section.title));
  const rightSections = sections.filter((section) => ["Active Services", "Card", "Dash Settings"].includes(section.title));

  return (
    <main className="event-edit-page">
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

      <Header pageTitle="Edit Event" />
      <Sidebar />

      <form className="edit-content">
        <div className="edit-header">
          <div>
            <div className="breadcrumb">Events &gt; Sunburn Arena Mumbai &gt; Settings</div>
            <h1>Edit Event Information</h1>
          </div>
          <label className="settings-search">
            <SearchIcon />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search settings, fields, passwords, services..."
            />
          </label>
          <button className="save-button" type="submit">
            Save Changes
          </button>
        </div>

        <div className="settings-list">
          <div className="settings-column">
            {leftSections.map((section) => (
              <EventSection section={section} query={query} key={section.title} />
            ))}
          </div>
          <div className="settings-column">
            {rightSections.map((section) => (
              <EventSection section={section} query={query} key={section.title} />
            ))}
          </div>
        </div>
      </form>

      <style jsx>{`
        .event-edit-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .edit-content {
          margin-left: var(--sidebar-width);
          padding: 22px 24px 42px;
        }

        .edit-header {
          display: grid;
          grid-template-columns: minmax(250px, 0.9fr) minmax(300px, 1fr) auto;
          align-items: end;
          gap: 18px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.12);
          padding-bottom: 16px;
        }

        .breadcrumb {
          color: rgba(28, 28, 28, 0.54);
          font-size: 12px;
          font-weight: 500;
          margin-bottom: 8px;
        }

        h1 {
          color: #10182b;
          font-size: clamp(24px, 3vw, 34px);
          line-height: 1.05;
          margin: 0;
        }

        .save-button {
          min-height: 40px;
          border: 1px solid rgba(28, 28, 28, 0.18);
          border-radius: 8px;
          background: #1c1c1c;
          color: #ffffff;
          cursor: pointer;
          font: inherit;
          font-size: 13px;
          font-weight: 600;
          padding: 0 18px;
        }

        .secondary-action {
          min-height: 40px;
          border: 1px solid rgba(224, 68, 32, 0.28);
          border-radius: 8px;
          background: #ffffff;
          color: #e04420;
          cursor: pointer;
          font: inherit;
          font-size: 13px;
          font-weight: 600;
          padding: 0 18px;
        }

        .settings-search {
          min-height: 42px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.24);
          color: rgba(28, 28, 28, 0.5);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .settings-search input {
          width: 100%;
          border: 0;
          outline: 0;
          background: transparent;
          color: #1c1c1c;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
        }

        .settings-list {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(320px, 0.9fr);
          align-items: start;
          gap: 16px;
          margin-top: 18px;
        }

        .settings-column {
          display: grid;
          gap: 16px;
        }

        :global(.settings-section) {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-left: 3px solid rgba(224, 68, 32, 0.72);
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 10px 26px rgba(28, 28, 28, 0.035);
          display: grid;
          gap: 16px;
          padding: 18px;
        }

        :global(.settings-section:last-child) {
          border-bottom: 1px solid rgba(28, 28, 28, 0.08);
        }

        :global(.section-copy h2) {
          color: #1c1c1c;
          font-size: 17px;
          line-height: 1.15;
          margin: 0 0 8px;
        }

        :global(.section-copy p) {
          color: rgba(28, 28, 28, 0.56);
          font-size: 12px;
          line-height: 1.5;
          max-width: 420px;
          margin: 0;
        }

        :global(.section-fields) {
          display: grid;
          grid-template-columns: repeat(2, minmax(160px, 1fr));
          gap: 14px 18px;
          align-items: start;
        }

        :global(.section-event-details .section-fields) {
          grid-template-columns: repeat(3, minmax(150px, 1fr));
        }

        :global(.section-active-services .section-fields),
        :global(.section-mswipe-details .section-fields) {
          grid-template-columns: repeat(2, minmax(150px, 1fr));
        }

        :global(.section-pos .section-fields),
        :global(.section-dash-settings .section-fields) {
          grid-template-columns: repeat(2, minmax(160px, 1fr));
        }

        :global(.section-card .section-fields) {
          grid-template-columns: repeat(2, minmax(150px, 1fr));
        }

        :global(.field) {
          display: grid;
          gap: 7px;
        }

        :global(.field span),
        :global(.group-title),
        :global(.topup-title) {
          color: rgba(28, 28, 28, 0.58);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        :global(input),
        :global(select) {
          min-height: 40px;
          border: 1px solid rgba(28, 28, 28, 0.12);
          border-radius: 7px;
          background: #fbfbfb;
          box-sizing: border-box;
          color: #1c1c1c;
          font: inherit;
          font-size: 12px;
          font-weight: 600;
          outline: none;
          padding: 0 11px;
        }

        :global(input:focus),
        :global(select:focus) {
          border-color: #e04420;
          box-shadow: 0 0 0 3px rgba(224, 68, 32, 0.1);
        }

        :global(.poster-upload) {
          min-height: 144px;
          border: 1px dashed rgba(224, 68, 32, 0.56);
          border-radius: 7px;
          background: rgba(224, 68, 32, 0.04);
          color: #e04420;
          display: grid;
          place-items: center;
          grid-column: 1 / -1;
          gap: 6px;
          padding: 18px;
          text-align: center;
        }

        :global(.poster-upload input) {
          display: none;
        }

        :global(.poster-upload strong) {
          color: #1c1c1c;
          font-size: 14px;
        }

        :global(.poster-upload span) {
          color: rgba(28, 28, 28, 0.54);
          font-size: 12px;
        }

        :global(.topup-panel),
        :global(.toggle-group) {
          border: 1px solid rgba(28, 28, 28, 0.1);
          border-radius: 7px;
          background: linear-gradient(180deg, #ffffff, #fafafa);
          display: grid;
          gap: 12px;
          grid-column: 1 / -1;
          padding: 14px 16px 16px;
        }

        :global(.topup-row) {
          display: grid;
          grid-template-columns: 48px minmax(170px, 0.45fr) minmax(170px, 0.45fr);
          gap: 12px;
          align-items: center;
        }

        :global(.topup-row > strong) {
          color: #0d7f95;
          font-size: 14px;
        }

        :global(.topup-row label) {
          display: grid;
          gap: 5px;
        }

        :global(.topup-row span) {
          color: rgba(28, 28, 28, 0.46);
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
        }

        :global(.toggle-grid) {
          display: grid;
          grid-template-columns: repeat(2, minmax(190px, 1fr));
          gap: 0 22px;
        }

        @media (max-width: 1100px) {
          .settings-list {
            grid-template-columns: 1fr;
          }

          :global(.section-fields) {
            grid-template-columns: repeat(2, minmax(180px, 1fr));
          }

          :global(.section-event-details .section-fields),
          :global(.section-active-services .section-fields),
          :global(.section-pos .section-fields),
          :global(.section-card .section-fields),
          :global(.section-mswipe-details .section-fields),
          :global(.section-dash-settings .section-fields) {
            grid-template-columns: repeat(2, minmax(180px, 1fr));
          }

          :global(.poster-upload) {
            grid-row: auto;
          }
        }

        @media (max-width: 700px) {
          .edit-content {
            padding: 18px 14px 30px;
          }

          .edit-header {
            grid-template-columns: 1fr;
            align-items: start;
          }

          :global(.section-fields),
          :global(.section-event-details .section-fields),
          :global(.section-active-services .section-fields),
          :global(.section-pos .section-fields),
          :global(.section-card .section-fields),
          :global(.section-mswipe-details .section-fields),
          :global(.section-dash-settings .section-fields),
          :global(.toggle-grid),
          :global(.topup-row) {
            grid-template-columns: 1fr;
          }

          :global(.poster-upload) {
            grid-column: 1;
          }

          .settings-list {
            padding: 0 14px;
          }
        }
      `}</style>
    </main>
  );
}

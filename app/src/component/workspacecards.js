"use client";

const adminItems = [
  { id: 45, module: "Admin", date: "20 Sept 2026, 5:26 pm", name: "ATOMX UAT" },
  { id: 1480, module: "Admin", date: "20 Sept 2026, 5:26 pm", name: "AtomX" },
];

const eventItems = [
  { id: "-", module: "Tag-Series", date: "20 Sept 2026, 5:26 pm", name: "-" },
  { id: 103, module: "Cashless", date: "20 Sept 2026, 5:26 pm", name: "ATOMX DEMO" },
  { id: 103, module: "Inventory", date: "20 Sept 2026, 5:26 pm", name: "ATOMX DEMO" },
  { id: 549, module: "Cashless", date: "20 Sept 2026, 5:26 pm", name: "AtomX-Test" },
];

function ModuleIcon({ type }) {
  const common = {
    "aria-hidden": "true",
    fill: "none",
    height: "14",
    viewBox: "0 0 24 24",
    width: "14",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
  };

  if (type === "Admin") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    );
  }

  if (type === "Inventory") {
    return (
      <svg {...common}>
        <path d="M21 8 12 3 3 8l9 5z" />
        <path d="M3 8v8l9 5 9-5V8" />
        <path d="M12 13v8" />
      </svg>
    );
  }

  if (type === "Tag-Series") {
    return (
      <svg {...common}>
        <path d="M20.59 13.41 13.4 20.6a2 2 0 0 1-2.82 0L3 13V3h10l7.59 7.59a2 2 0 0 1 0 2.82Z" />
        <path d="M7 7h.01" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M20 7V6a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v10H5a3 3 0 0 1-3-3V7" />
      <path d="M16 14h.01" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      height="14"
      viewBox="0 0 24 24"
      width="14"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function WorkspaceCard({ item, kind }) {
  const isEmpty = item.name === "-";

  return (
    <a
      className={isEmpty ? "workspace-card muted" : "workspace-card"}
      href={`/workspace-selection/${item.id}`}
      aria-label={`Open ${item.name}`}
    >
      <div className="icon-wrap">
        <ModuleIcon type={item.module} />
      </div>

      <div className="card-copy">
        <div className="card-top">
          <span>{item.module}</span>
          <small>{item.date}</small>
        </div>

        <h3>{isEmpty ? "Unassigned module" : item.name}</h3>

        <div className="meta-row">
          <span>{kind === "admin" ? "Admin ID" : "Event ID"}</span>
          <strong>{item.id}</strong>
        </div>
      </div>

      <span className="open-icon">
        <ArrowIcon />
      </span>

      <style jsx>{`
        .workspace-card {
          min-height: 98px;
          border: 1px solid transparent;
          border-radius: 8px;
          background:
            linear-gradient(#ffffff, #ffffff) padding-box,
            linear-gradient(135deg, rgba(224, 68, 32, 0.28), rgba(52, 28, 214, 0.2)) border-box;
          box-shadow: 0 12px 28px rgba(28, 28, 28, 0.07);
          color: #1c1c1c;
          display: grid;
          grid-template-columns: auto minmax(0, 1fr) auto;
          gap: 9px;
          align-items: start;
          padding: 10px;
          text-decoration: none;
          transition: transform 160ms ease, box-shadow 160ms ease;
        }

        .workspace-card:hover {
          box-shadow: 0 18px 36px rgba(52, 28, 214, 0.13);
          transform: translateY(-2px);
        }

        .workspace-card.muted {
          opacity: 0.76;
        }

        .icon-wrap {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          background: linear-gradient(135deg, #e04420 0%, #341cd6 100%);
          color: #ffffff;
          display: grid;
          place-items: center;
        }

        .card-copy {
          min-width: 0;
          display: grid;
          gap: 7px;
        }

        .card-top {
          display: grid;
          gap: 4px;
        }

        .card-top span {
          color: #66748c;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .card-top small {
          color: #6a7890;
          font-size: 10px;
          font-weight: 500;
        }

        h3 {
          color: #1c1c1c;
          font-size: 14px;
          line-height: 1.15;
          margin: 0;
        }

        .meta-row {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
          border-top: 1px solid rgba(28, 28, 28, 0.08);
          padding-top: 7px;
        }

        .meta-row span {
          color: #91a0b8;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }

        .meta-row strong {
          color: #29354a;
          font-size: 13px;
          font-weight: 600;
        }

        .open-icon {
          width: 26px;
          height: 26px;
          border: 1px solid rgba(28, 28, 28, 0.1);
          border-radius: 8px;
          color: #1c1c1c;
          display: grid;
          place-items: center;
        }

        .workspace-card:hover .open-icon {
          border-color: #e04420;
          color: #e04420;
        }
      `}</style>
    </a>
  );
}

export default function WorkspaceCards() {
  return (
    <div className="workspace-sections">
      <section>
        <div className="section-title">
          <span>02</span>
          <h2>Admin Workspaces</h2>
        </div>
        <div className="admin-grid">
          {adminItems.map((item) => (
            <WorkspaceCard item={item} kind="admin" key={`${item.module}-${item.id}-${item.name}`} />
          ))}
        </div>
      </section>

      <section>
        <div className="section-title">
          <span>04</span>
          <h2>Event Modules</h2>
        </div>
        <div className="event-grid">
          {eventItems.map((item) => (
            <WorkspaceCard item={item} kind="event" key={`${item.module}-${item.id}-${item.name}`} />
          ))}
        </div>
      </section>

      <style jsx>{`
        .workspace-sections {
          display: grid;
          gap: 24px;
        }

        section {
          display: grid;
          gap: 10px;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .section-title span {
          border-radius: 999px;
          background: #1c1c1c;
          color: #ffffff;
          font-size: 11px;
          font-weight: 600;
          padding: 5px 8px;
        }

        h2 {
          color: #172033;
          font-size: 16px;
          line-height: 1;
          margin: 0;
        }

        .admin-grid,
        .event-grid {
          display: grid;
          gap: 12px;
        }

        .admin-grid {
          grid-template-columns: repeat(2, minmax(240px, 1fr));
          max-width: 760px;
        }

        .event-grid {
          grid-template-columns: repeat(4, minmax(190px, 240px));
        }

        @media (max-width: 1200px) {
          .event-grid {
            grid-template-columns: repeat(2, minmax(220px, 1fr));
          }
        }

        @media (max-width: 760px) {
          .admin-grid,
          .event-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}

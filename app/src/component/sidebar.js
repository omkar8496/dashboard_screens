"use client";

import Link from "next/link";

const navItems = [
  { label: "Analytics", icon: "chart", href: "/" },
  { label: "Configuration", icon: "controls", href: "/configuration" },
  { label: "Admin", icon: "user" },
  { label: "Reports", icon: "report", href: "/reports" },
  { label: "Transactions", icon: "swap", href: "/transactions" },
  { label: "Devices", icon: "device", href: "/devices" },
  { label: "Blocked", icon: "block", href: "/blocked" },
  { label: "APK Uploads", icon: "upload", href: "/apk-uploads" },
];

function Icon({ name }) {
  const common = {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
  };

  if (name === "chart") {
    return (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="M8 16v-5" />
        <path d="M12 16V8" />
        <path d="M16 16v-9" />
      </svg>
    );
  }

  if (name === "controls") {
    return (
      <svg {...common}>
        <path d="M4 21v-7" />
        <path d="M4 10V3" />
        <path d="M12 21v-9" />
        <path d="M12 8V3" />
        <path d="M20 21v-5" />
        <path d="M20 12V3" />
        <path d="M2 14h4" />
        <path d="M10 8h4" />
        <path d="M18 16h4" />
      </svg>
    );
  }

  if (name === "user") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </svg>
    );
  }

  if (name === "report") {
    return (
      <svg {...common}>
        <path d="M6 2h9l5 5v15H6z" />
        <path d="M14 2v6h6" />
        <path d="M9 13h6" />
        <path d="M9 17h6" />
      </svg>
    );
  }

  if (name === "swap") {
    return (
      <svg {...common}>
        <path d="M7 7h13" />
        <path d="m16 3 4 4-4 4" />
        <path d="M17 17H4" />
        <path d="m8 13-4 4 4 4" />
      </svg>
    );
  }

  if (name === "device") {
    return (
      <svg {...common}>
        <rect x="6" y="3" width="12" height="18" rx="2" />
        <path d="M10 7h4" />
        <path d="M12 17h.01" />
      </svg>
    );
  }

  if (name === "block") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="m5.7 5.7 12.6 12.6" />
      </svg>
    );
  }

  if (name === "upload") {
    return (
      <svg {...common}>
        <path d="M12 16V4" />
        <path d="m7 9 5-5 5 5" />
        <path d="M5 20h14" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

export default function Sidebar({ activeLabel = "Analytics" }) {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <nav className="sidebar-nav">
        {navItems.map((item) => {
          const className = item.label === activeLabel ? "nav-item active" : "nav-item";
          const content = (
            <>
              <span className="nav-icon">
                <Icon name={item.icon} />
              </span>
              <span className="nav-label">{item.label}</span>
            </>
          );

          if (item.href) {
            return (
              <Link className={className} href={item.href} key={item.label} title={item.label}>
                {content}
              </Link>
            );
          }

          return (
            <button className={className} key={item.label} title={item.label} type="button">
              {content}
            </button>
          );
        })}
      </nav>

      <style jsx global>{`
        .sidebar {
          position: fixed;
          top: var(--header-height);
          left: 0;
          bottom: 0;
          width: var(--sidebar-width);
          z-index: 5;
          background: #34363a;
          border-right: 1px solid rgba(52, 54, 58, 0.24);
          box-shadow: 8px 0 20px rgba(28, 28, 28, 0.08);
          overflow: hidden;
          transition: width 180ms ease;
        }

        .sidebar:hover {
          width: 220px;
        }

        .sidebar-nav {
          display: grid;
          gap: 5px;
          padding: 10px 8px;
        }

        .nav-item {
          width: 100%;
          height: 40px;
          border: 0;
          border-radius: 7px;
          background: transparent;
          color: rgba(235, 235, 235, 0.76);
          display: flex;
          align-items: center;
          gap: 13px;
          line-height: 1;
          padding: 0 12px;
          cursor: pointer;
          box-sizing: border-box;
          font: inherit;
          text-decoration: none;
          text-align: left;
          white-space: nowrap;
          transition: background 160ms ease, color 160ms ease;
        }

        .nav-item:hover {
          background: rgba(235, 235, 235, 0.08);
          color: #ffffff;
        }

        .nav-item.active {
          background: #ebebeb;
          color: #1c1c1c;
        }

        .nav-icon {
          width: 18px;
          height: 18px;
          flex: 0 0 18px;
          display: grid;
          place-items: center;
        }

        .nav-icon svg {
          display: block;
        }

        .nav-label {
          min-width: 0;
          opacity: 0;
          transform: translateX(-6px);
          overflow: hidden;
          text-overflow: ellipsis;
          font-size: 14px;
          font-weight: 600;
          line-height: 1;
          transition: opacity 160ms ease, transform 160ms ease;
        }

        .sidebar:hover .nav-label {
          opacity: 1;
          transform: translateX(0);
        }

        @media (max-width: 640px) {
          .sidebar {
            width: var(--sidebar-width);
          }

          .sidebar:hover {
            width: 200px;
          }

          .sidebar-nav {
            gap: 5px;
            padding: 9px 7px;
          }

          .nav-item {
            height: 40px;
            padding: 0 10px;
          }

          .nav-label {
            font-size: 15px;
          }
        }
      `}</style>
    </aside>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";

export default function Header({ pageTitle = "Event List" }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="portal-header">
      <div className="header-inner">
        <div className="header-left">
          <Image src="/AtomX_Logo.svg" alt="AtomX" width={132} height={49} priority />
          <span className="header-divider" aria-hidden="true" />
          <h1>
            <span className="portal-label">Portal</span>
            <span className="title-separator">-</span>
            <span className="page-label">{pageTitle}</span>
          </h1>
        </div>

        <div className="user-menu">
          <button
            aria-expanded={isOpen}
            aria-haspopup="menu"
            className="user-trigger"
            onClick={() => setIsOpen((current) => !current)}
            type="button"
          >
            <span className="user-copy">
              <small>Admin</small>
              <strong>Omkar</strong>
            </span>
            <span className="avatar">O</span>
            <span className="chevron" aria-hidden="true">
              {isOpen ? "⌃" : "⌄"}
            </span>
          </button>

          {isOpen && (
            <div className="dropdown" role="menu">
              <div className="dropdown-profile">
                <span>O</span>
                <div>
                  <strong>Omkar</strong>
                  <small>Administrator</small>
                </div>
              </div>
              <button role="menuitem" type="button">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .portal-header {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 20;
          width: 100%;
          height: var(--header-height);
          box-sizing: border-box;
          display: flex;
          align-items: center;
          padding: 7px 20px;
          background: #ffffff;
          border-bottom: 1px solid rgba(28, 28, 28, 0.08);
          box-shadow: 0 4px 14px rgba(28, 28, 28, 0.04);
        }

        .header-inner {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .header-left {
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .header-left :global(img) {
          width: 122px;
          height: auto;
          display: block;
          transform: translateY(-3px);
          transform: translateX(-25px);

        }

        .header-divider {
          width: 1px;
          height: 40px;
          background: rgba(28, 28, 28, 0.18);
          flex: 0 0 auto;
          transform: translateY(-1px);
          transform: translateX(-40px);
        }

        h1 {
          margin: 0;
          display: flex;
          align-items: baseline;
          gap: 7px;
          min-width: 0;
          font-size: 23px;
          font-weight: 600;
          letter-spacing: 0;
          white-space: nowrap;
          transform: translateY(-3px);
          transform: translateX(-40px);
          padding-top: 10px;
        }

        .portal-label {
          color: #1c1c1c;
        }

        .title-separator {
          color: rgba(28, 28, 28, 0.4);
          font-weight: 400;
        }

        .page-label {
          color: #e04420;
        }

        .user-menu {
          position: relative;
          flex: 0 0 auto;
        }

        .user-trigger {
          min-height: 42px;
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 8px 18px rgba(28, 28, 28, 0.06);
          color: #1c1c1c;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 5px 10px;
          cursor: pointer;
        }

        .avatar {
          width: 30px;
          height: 30px;
          border-radius: 7px;
          background: linear-gradient(135deg, #e04420, #341cd6);
          color: #ffffff;
          display: grid;
          place-items: center;
          font-size: 14px;
          font-weight: 600;
        }

        .user-copy {
          display: grid;
          gap: 0;
          text-align: left;
          line-height: 1.05;
        }

        .user-copy strong {
          font-size: 15px;
          font-weight: 600;
        }

        .user-copy small {
          color: rgba(28, 28, 28, 0.62);
          font-size: 12px;
          order: -1;
        }

        .chevron {
          color: rgba(28, 28, 28, 0.56);
          font-size: 14px;
          line-height: 1;
        }

        .dropdown {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          min-width: 208px;
          border: 1px solid rgba(28, 28, 28, 0.1);
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 16px 32px rgba(28, 28, 28, 0.18);
          padding: 8px;
          z-index: 10;
        }

        .dropdown-profile {
          border-bottom: 1px solid rgba(28, 28, 28, 0.08);
          display: flex;
          gap: 10px;
          align-items: center;
          margin-bottom: 8px;
          padding: 4px 6px 10px;
        }

        .dropdown-profile span {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: linear-gradient(135deg, #e04420, #341cd6);
          color: #ffffff;
          display: grid;
          place-items: center;
          font-size: 14px;
          font-weight: 600;
        }

        .dropdown-profile div {
          display: grid;
          gap: 2px;
        }

        .dropdown-profile strong {
          color: #1c1c1c;
          font-size: 14px;
        }

        .dropdown-profile small {
          color: rgba(28, 28, 28, 0.56);
          font-size: 11px;
        }

        .dropdown button {
          width: 100%;
          min-height: 36px;
          border: 0;
          border-radius: 6px;
          background: #1c1c1c;
          color: #ffffff;
          cursor: pointer;
          font-size: 13px;
          font-weight: 600;
          text-align: left;
          padding: 0 10px;
        }

        .dropdown button:hover {
          background: #e04420;
          color: #ffffff;
        }

        @media (max-width: 640px) {
          .portal-header {
            padding: 6px 12px;
          }

          .header-left {
            gap: 10px;
          }

          .header-left :global(img) {
            width: 84px;
          }

          h1 {
            font-size: 15px;
            gap: 5px;
          }

          .user-copy {
            display: none;
          }

          .user-trigger {
            min-height: 34px;
            padding: 4px 8px 4px 4px;
          }

          .avatar {
            width: 26px;
            height: 26px;
          }
        }
      `}</style>
    </header>
  );
}

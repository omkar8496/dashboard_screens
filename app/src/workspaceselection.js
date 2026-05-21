"use client";

import Header from "./component/header";
import Sidebar from "./component/sidebar";
import WorkspaceCards from "./component/workspacecards";

export default function WorkspaceSelection() {
  return (
    <main className="workspace-page">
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

      <Header pageTitle="Workspace" />
      <Sidebar />

      <section className="workspace-content" aria-label="Workspace selection">
        <div className="page-intro">
          <p>Welcome, Omkar Designer!</p>
          <strong>Choose where you want to continue.</strong>
        </div>

        <WorkspaceCards />
      </section>

      <style jsx>{`
        .workspace-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .workspace-content {
          margin-left: var(--sidebar-width);
          padding: 22px 24px 38px;
        }

        .page-intro {
          display: grid;
          gap: 6px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.12);
          margin-bottom: 20px;
          padding-bottom: 14px;
        }

        .page-intro p {
          color: #10182b;
          font-size: clamp(20px, 2.2vw, 28px);
          font-weight: 600;
          line-height: 1.05;
          margin: 0;
        }

        .page-intro strong {
          color: #52627d;
          font-size: 13px;
          font-weight: 500;
        }

        @media (max-width: 760px) {
          .workspace-content {
            padding: 20px 16px 32px;
          }

          .page-intro {
            margin-bottom: 18px;
          }

          .page-intro strong {
            font-size: 15px;
          }

          .intro-stats {
            justify-content: flex-start;
          }
        }
      `}</style>
    </main>
  );
}

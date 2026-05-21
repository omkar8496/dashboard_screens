"use client";

import Header from "./component/header";
import Sidebar from "./component/sidebar";

const uploads = [
  { name: "app-release-v1.2.3.apk", time: "Uploaded 2 hours ago", size: "25.4 MB", status: "Success" },
  { name: "app-debug-v1.2.2.apk", time: "Uploaded 1 day ago", size: "28.1 MB", status: "Success" },
];

function UploadIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="22" viewBox="0 0 24 24" width="22" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M12 16V4" />
      <path d="m7 9 5-5 5 5" />
      <path d="M5 20h14" />
    </svg>
  );
}

function FileIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M14 2v6h6" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg aria-hidden="true" fill="none" height="20" viewBox="0 0 24 24" width="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-5" />
    </svg>
  );
}

function ApkUploads() {
  return (
    <main className="apk-page">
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

      <Header pageTitle="APK Uploads" />
      <Sidebar activeLabel="APK Uploads" />

      <section className="apk-content" aria-label="APK uploads">
        <div className="page-title">
          <div>
            <p>APK Uploads</p>
            <strong>Upload Android builds and track recent release packages.</strong>
          </div>
          <button className="primary-action" type="button">
            <UploadIcon />
            Upload APK
          </button>
        </div>

        <section className="upload-workspace">
          <div className="upload-summary">
            <div className="summary-icon">
              <ShieldIcon />
            </div>
            <span>Uploaded</span>
            <h1>2 builds</h1>
            <p>Latest package is ready for rollout. New uploads should be APK files only.</p>
          </div>

          <label className="drop-zone">
            <input accept=".apk" type="file" />
            <span className="drop-icon">
              <UploadIcon />
            </span>
            <strong>Drop APK files here</strong>
            <small>or browse from your device</small>
            <span className="browse-button">Browse Files</span>
          </label>
        </section>

        <section className="recent-panel">
          <div className="section-head">
            <div>
              <span>Recent Uploads</span>
              <strong>{uploads.length} listed</strong>
            </div>
            <p>Signed packages and debug builds</p>
          </div>

          <div className="upload-list">
            {uploads.map((upload) => (
              <article className="upload-row" key={upload.name}>
                <div className="file-icon">
                  <FileIcon />
                </div>
                <div className="file-copy">
                  <h2>{upload.name}</h2>
                  <p>
                    {upload.time} <span>•</span> {upload.size}
                  </p>
                </div>
                <span className="status-pill">{upload.status}</span>
              </article>
            ))}
          </div>

          <div className="empty-state">
            <UploadIcon />
            <span>No more uploads to show</span>
          </div>
        </section>
      </section>

      <style jsx>{`
        .apk-page {
          min-height: 100vh;
          padding-top: var(--header-height);
          background: #f4f4f4;
        }

        .apk-content {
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

        .primary-action,
        .browse-button {
          min-height: 40px;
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
          padding: 0 15px;
        }

        .upload-workspace {
          border: 1px solid rgba(213, 183, 255, 0.5);
          border-left: 3px solid #e04420;
          border-radius: 8px;
          background:
            radial-gradient(circle at 14% 0%, rgba(224, 68, 32, 0.1), transparent 28%),
            radial-gradient(circle at 92% 0%, rgba(52, 28, 214, 0.12), transparent 30%),
            #ffffff;
          box-shadow: 0 14px 32px rgba(28, 28, 28, 0.045);
          display: grid;
          grid-template-columns: minmax(260px, 0.85fr) minmax(360px, 1.15fr);
          gap: 16px;
          padding: 14px;
        }

        .upload-summary,
        .drop-zone {
          border-radius: 8px;
          min-height: 230px;
        }

        .upload-summary {
          background: #1c1c1c;
          color: #ffffff;
          display: grid;
          align-content: center;
          gap: 10px;
          padding: 28px;
          position: relative;
          overflow: hidden;
        }

        .upload-summary::after {
          content: "";
          position: absolute;
          right: -50px;
          bottom: -70px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(52, 28, 214, 0.45), transparent 68%);
        }

        .summary-icon,
        .file-icon,
        .drop-icon {
          width: 42px;
          height: 42px;
          border-radius: 8px;
          background: linear-gradient(135deg, #e04420, #341cd6);
          color: #ffffff;
          display: grid;
          place-items: center;
        }

        .upload-summary span {
          color: rgba(235, 235, 235, 0.72);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .upload-summary h1 {
          font-size: 34px;
          line-height: 1;
          margin: 0;
        }

        .upload-summary p {
          color: rgba(235, 235, 235, 0.68);
          font-size: 13px;
          line-height: 1.5;
          max-width: 320px;
          margin: 0;
        }

        .drop-zone {
          border: 1px dashed rgba(52, 28, 214, 0.32);
          background: rgba(235, 235, 235, 0.55);
          color: #1c1c1c;
          cursor: pointer;
          display: grid;
          place-items: center;
          align-content: center;
          gap: 10px;
          padding: 28px;
          text-align: center;
        }

        .drop-zone input {
          display: none;
        }

        .drop-icon {
          background: rgba(224, 68, 32, 0.1);
          color: #e04420;
        }

        .drop-zone strong {
          font-size: 18px;
          font-weight: 600;
        }

        .drop-zone small {
          color: rgba(28, 28, 28, 0.5);
          font-size: 13px;
        }

        .browse-button {
          margin-top: 4px;
          min-width: 140px;
        }

        .recent-panel {
          border: 1px solid rgba(213, 183, 255, 0.5);
          border-left: 3px solid #e04420;
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 14px 32px rgba(28, 28, 28, 0.045);
          margin-top: 14px;
          padding: 14px;
        }

        .section-head {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 14px;
          border-bottom: 1px solid rgba(28, 28, 28, 0.09);
          padding-bottom: 10px;
        }

        .section-head span {
          color: #e04420;
          display: block;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .section-head strong {
          color: #1c1c1c;
          display: block;
          font-size: 18px;
          font-weight: 600;
          margin-top: 2px;
        }

        .section-head p {
          color: rgba(28, 28, 28, 0.5);
          font-size: 12px;
          margin: 0;
        }

        .upload-list {
          display: grid;
          gap: 8px;
          padding-top: 10px;
        }

        .upload-row {
          border: 1px solid rgba(28, 28, 28, 0.08);
          border-radius: 8px;
          background: #fbfbfb;
          display: grid;
          grid-template-columns: 42px minmax(0, 1fr) auto;
          align-items: center;
          gap: 12px;
          min-height: 58px;
          padding: 9px 12px;
        }

        .file-icon {
          width: 34px;
          height: 34px;
          background: rgba(224, 68, 32, 0.1);
          color: #e04420;
        }

        .file-copy {
          min-width: 0;
        }

        .file-copy h2 {
          color: #1c1c1c;
          font-size: 14px;
          line-height: 1.2;
          margin: 0 0 3px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .file-copy p {
          color: rgba(82, 98, 125, 0.85);
          font-size: 12px;
          line-height: 1.3;
          margin: 0;
        }

        .status-pill {
          border-radius: 999px;
          background: rgba(0, 169, 242, 0.12);
          color: #0b7fae;
          font-size: 11px;
          font-weight: 600;
          padding: 5px 9px;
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

        @media (max-width: 980px) {
          .upload-workspace {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 700px) {
          .apk-content {
            padding: 18px 14px 34px;
          }

          .page-title,
          .section-head {
            align-items: flex-start;
            flex-direction: column;
          }

          .upload-row {
            grid-template-columns: 34px minmax(0, 1fr);
          }

          .status-pill {
            grid-column: 2;
            justify-self: start;
          }
        }
      `}</style>
    </main>
  );
}

export default ApkUploads;

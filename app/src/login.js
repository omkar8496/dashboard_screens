"use client";

import Image from "next/image";

const backgroundImages = [
  "/login-screen-images/TapX.jpeg",
  "/login-screen-images/POS2.jpeg",
  "/login-screen-images/Turnstile 6.jpg",
  "/login-screen-images/Branding 3.jpg",
  "/login-screen-images/Dashboard.jpeg",
  "/login-screen-images/image.png",
];

function GoogleIcon() {
  return (
    <svg aria-hidden="true" height="22" viewBox="0 0 24 24" width="22">
      <path
        d="M21.6 12.23c0-.76-.07-1.49-.2-2.2H12v4.16h5.37a4.58 4.58 0 0 1-1.99 3.01v2.5h3.22c1.88-1.73 3-4.28 3-7.47Z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.7 0 4.96-.9 6.6-2.3l-3.22-2.5c-.9.6-2.04.95-3.38.95-2.6 0-4.8-1.76-5.58-4.12H3.1v2.58A9.98 9.98 0 0 0 12 22Z"
        fill="#34A853"
      />
      <path
        d="M6.42 14.03A6.02 6.02 0 0 1 6.1 12c0-.7.11-1.38.32-2.03V7.39H3.1A9.98 9.98 0 0 0 2 12c0 1.61.39 3.13 1.1 4.61l3.32-2.58Z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.85c1.47 0 2.8.51 3.84 1.5l2.86-2.86C16.96 2.87 14.7 2 12 2a9.98 9.98 0 0 0-8.9 5.39l3.32 2.58C7.2 7.61 9.4 5.85 12 5.85Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export default function LoginScreen() {
  return (
    <main className="login-page">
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

        body {
          margin: 0;
          font-family: "AtomXPoppins", Arial, sans-serif;
        }
      `}</style>

      <div className="background-stack" aria-hidden="true">
        {backgroundImages.map((image, index) => (
          <span
            className="background-slide"
            key={image}
            style={{
              animationDelay: `${index * 5}s`,
              backgroundImage: `url("${image}")`,
            }}
          />
        ))}
      </div>

      <section className="login-panel" aria-label="AtomX sign in">
        <div className="brand-row">
          <Image src="/AtomX_Logo.svg" alt="AtomX" width={138} height={50} priority />
          <span>Portal Access</span>
        </div>

        <div className="accent-line" />

        <div className="login-copy">
          <h1>
            Sign in to <span>Portal</span>
          </h1>
          <p>Access your event dashboard, manage cashless payments, and view real-time analytics.</p>
        </div>

        <button className="google-button" type="button">
          <GoogleIcon />
          <span>Continue with Google</span>
        </button>

        <div className="legal-copy">
          <p>By continuing, you agree to AtomX&apos;s Terms and Privacy Policy.</p>
          <a href="/cookie-settings">Cookie settings</a>
        </div>
      </section>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          position: relative;
          overflow: hidden;
          background: #1c1c1c;
          display: flex;
          align-items: center;
          padding: 40px;
        }

        .background-stack {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .background-slide {
          position: absolute;
          inset: 0;
          background-position: center;
          background-size: cover;
          opacity: 0;
          transform: scale(1.04);
          animation: backgroundCycle 30s infinite;
        }

        .background-stack::after {
          content: "";
          position: absolute;
          inset: 0;
          background:
            linear-gradient(90deg, rgba(28, 28, 28, 0.84) 0%, rgba(28, 28, 28, 0.5) 44%, rgba(28, 28, 28, 0.2) 100%),
            radial-gradient(circle at 20% 25%, rgba(224, 68, 32, 0.22), transparent 24rem),
            radial-gradient(circle at 76% 72%, rgba(52, 28, 214, 0.26), transparent 28rem);
          backdrop-filter: blur(1px);
        }

        .login-panel {
          width: min(520px, calc(100vw - 48px));
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 8px;
          background: rgba(28, 28, 28, 0.58);
          box-shadow: 0 28px 80px rgba(0, 0, 0, 0.36);
          color: #ffffff;
          display: grid;
          gap: 28px;
          padding: 34px;
          position: relative;
          z-index: 1;
          backdrop-filter: blur(18px);
        }

        .brand-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .brand-row img {
          width: 138px;
          height: auto;
          filter: brightness(0) invert(1);
        }

        .brand-row span {
          color: rgba(255, 255, 255, 0.68);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
        }

        .accent-line {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, #e04420, #00a9f2, rgba(255, 255, 255, 0.72));
        }

        .login-copy {
          display: grid;
          gap: 16px;
        }

        h1 {
          font-size: clamp(42px, 6vw, 68px);
          line-height: 0.98;
          letter-spacing: 0;
          margin: 0;
        }

        h1 span {
          color: #00a9f2;
        }

        p {
          margin: 0;
        }

        .login-copy p {
          color: rgba(255, 255, 255, 0.74);
          font-size: 19px;
          line-height: 1.65;
          max-width: 450px;
        }

        .google-button {
          min-height: 58px;
          border: 0;
          border-radius: 8px;
          background: #e04420;
          color: #ffffff;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          font: inherit;
          font-size: 17px;
          font-weight: 600;
          box-shadow: 0 16px 34px rgba(224, 68, 32, 0.28);
          transition: background 160ms ease, transform 160ms ease, box-shadow 160ms ease;
        }

        .google-button:hover {
          background: #f05a34;
          box-shadow: 0 18px 38px rgba(224, 68, 32, 0.36);
          transform: translateY(-1px);
        }

        .google-button svg {
          background: #ffffff;
          border-radius: 50%;
          padding: 4px;
          box-sizing: content-box;
        }

        .legal-copy {
          color: rgba(255, 255, 255, 0.68);
          display: grid;
          gap: 12px;
          font-size: 14px;
          line-height: 1.6;
        }

        .legal-copy a {
          color: #ffffff;
          width: fit-content;
          text-underline-offset: 4px;
        }

        @keyframes backgroundCycle {
          0% {
            opacity: 0;
            transform: scale(1.04);
          }
          5%,
          16% {
            opacity: 1;
          }
          24%,
          100% {
            opacity: 0;
            transform: scale(1.09);
          }
        }

        @media (max-width: 760px) {
          .login-page {
            align-items: end;
            padding: 18px;
          }

          .background-stack::after {
            background:
              linear-gradient(180deg, rgba(28, 28, 28, 0.28) 0%, rgba(28, 28, 28, 0.9) 100%),
              radial-gradient(circle at 15% 20%, rgba(224, 68, 32, 0.2), transparent 18rem);
          }

          .login-panel {
            gap: 22px;
            padding: 24px;
          }

          .brand-row {
            align-items: flex-start;
            flex-direction: column;
            gap: 10px;
          }

          .brand-row img {
            width: 118px;
          }

          .login-copy p {
            font-size: 15px;
          }

          .google-button {
            min-height: 52px;
            font-size: 15px;
          }
        }
      `}</style>
    </main>
  );
}

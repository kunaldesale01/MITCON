import React, { useState } from "react";
import bgimage from "../assets/bgimage.png";
import logoeye from "../assets/logoeye.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <>
      {/* ---------- GLOBAL + RESPONSIVE STYLES ---------- */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700&display=swap');

          /* ⌨️ Typing animation */
          @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
          }

          /* ✨ Subtitle fade */
          @keyframes subtitleFade {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
          }

          /* ⬆️ Brand move */
          @keyframes moveUp {
            from { top: 50%; transform: translate(-50%, -50%); }
            to { top: 16%; transform: translate(-50%, 0); }
          }

          /* 🔐 Card appear */
          @keyframes cardAppear {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }

          input::placeholder {
            color: rgba(255,255,255,0.7);
          }

          input:hover,
          input:focus {
            border-color: #4f46e5;
            box-shadow: 0 0 12px rgba(79,70,229,0.6);
            background: rgba(255,255,255,0.12);
            outline: none;
          }

          button {
            transition: all 0.3s ease;
          }

          button:hover {
            background: #4f46e5;
            box-shadow: 0 0 18px rgba(79,70,229,0.8);
            transform: translateY(-2px);
          }

          /* ---------- MOBILE ---------- */
          @media (max-width: 768px) {
            .brand-wrapper { top: 18% !important; }
            .brand-typing { font-size: 32px !important; gap: 10px !important; }
            .logo-eye { width: 90px !important; }
            .brand-subtitle { font-size: 10px !important; }
            .login-card { width: 90% !important; }
            .login-form { padding: 28px !important; }
            input, button { font-size: 14px !important; }
          }

          @media (max-width: 400px) {
            .brand-typing { font-size: 26px !important; }
          }
        `}
      </style>

      {/* ---------- CONTAINER ---------- */}
      <div style={styles.container(bgimage)}>
        {/* 🌍 BRAND */}
        <div style={styles.brandWrapper} className="brand-wrapper">
          <div style={styles.brandTyping} className="brand-typing">
            <span>PLANET</span>
            <img
              src={logoeye}
              alt="Planet Eye Logo"
              style={styles.logoEye}
              className="logo-eye"
            />
            <span>EYE</span>
          </div>

          <p style={styles.brandSubtitle} className="brand-subtitle">
            Observe Beyond Limits
          </p>
        </div>

        {/* 🔐 LOGIN CARD */}
        <div style={styles.card} className="login-card">
          <form
            onSubmit={handleSubmit}
            style={styles.form}
            className="login-form"
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />

            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;

/* ---------- INLINE STYLES ---------- */

const styles = {
  container: (bg) => ({
    position: "relative",
    height: "100vh",
    width: "100%",
    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.25)),
      url(${bg})
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  }),

  brandWrapper: {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    textAlign: "center",
    color: "#fff",
    animation: "moveUp 1s ease-out forwards",
    animationDelay: "3s",
  },

  brandTyping: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    fontSize: "52px",
    fontWeight: "700",
    letterSpacing: "6px",
    fontFamily: '"Orbitron", sans-serif',
    whiteSpace: "nowrap",
    overflow: "hidden",
    width: "0",
    animation: "typing 2s steps(14) forwards",
    textShadow: `
      0 0 10px rgba(79,70,229,0.7),
      0 0 22px rgba(79,70,229,0.5)
    `,
  },

  logoEye: {
    width: "140px",
    height: "110px",
    filter: "drop-shadow(0 0 14px rgba(79,70,229,0.9))",
  },

  brandSubtitle: {
    opacity: 0,
    fontSize: "13px",
    letterSpacing: "2px",
    marginTop: "8px",
    fontFamily: '"Orbitron", sans-serif',
    animation: "subtitleFade 0.8s ease-out forwards",
    animationDelay: "2.2s",
  },

  card: {
    opacity: 0,
    animation: "cardAppear 1.2s ease-out forwards",
    animationDelay: "4s",
    marginTop: "70px",
  },

  form: {
    background: "rgba(255,255,255,0)",
    padding: "40px",
    borderRadius: "12px",
    width: "100%",
    maxWidth: "360px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    backdropFilter: "blur(6px)",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid rgba(255,255,255,0.3)",
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    fontFamily: '"Orbitron", sans-serif',
    transition: "all 0.3s ease",
  },

  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#2388cc",
    color: "#fff",
    fontWeight: "bold",
    fontFamily: '"Orbitron", sans-serif',
  },
};

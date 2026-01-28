import React, { useState, useEffect } from "react";
import bgvd from "../assets/bgvd.gif";
import logoeye from "../assets/logoeye.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pos, setPos] = useState({ x: 0, y: 0 });

  /* 🖱️ Track mouse position */
  useEffect(() => {
    const moveCursor = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <>
      {/* ---------- GLOBAL STYLES ---------- */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700&display=swap');

          body {
            cursor: none;
          }

          @media (max-width: 768px) {
            body {
              cursor: auto;
            }
          }

          @keyframes typing {
            from { width: 0; }
            to { width: 100%; }
          }

          @keyframes subtitleFade {
            from { opacity: 0; transform: translateY(6px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @keyframes moveUp {
            from { top: 50%; transform: translate(-50%, -50%); }
            to { top: 16%; transform: translate(-50%, 0); }
          }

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
        `}
      </style>

      {/* 🖱️ CUSTOM IMAGE CURSOR */}
      <img
        src="/cursor.png"
        alt="cursor"
        style={{
          position: "fixed",
          top: pos.y,
          left: pos.x,
          width: "26px",
          height: "26px",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 9999,
        }}
      />

      {/* ---------- CONTAINER ---------- */}
      <div style={styles.container(bgvd)}>
        {/* 🌍 BRAND */}
        <div style={styles.brandWrapper}>
          <div style={styles.brandTyping}>
            <span>PLANET</span>
            <img
              src={logoeye}
              alt="Planet Eye Logo"
              style={styles.logoEye}
            />
            <span>EYE</span>
          </div>

          <p style={styles.brandSubtitle}>
            Observe Beyond Limits
          </p>
        </div>

        {/* 🔐 LOGIN CARD */}
        <div style={styles.card}>
          <form onSubmit={handleSubmit} style={styles.form}>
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
      linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)),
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
  },

  button: {
    padding: "12px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
    background: "#2388ccff",
    color: "#fff",
    fontWeight: "bold",
    fontFamily: '"Orbitron", sans-serif',
  },
};

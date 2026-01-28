import React, { useEffect, useState } from "react";
import backgroundImage from "../assets/login-bg.png";

function Signup({ onSigninClick }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showText, setShowText] = useState(false);

  // Hover states
  const [firstNameHover, setFirstNameHover] = useState(false);
  const [lastNameHover, setLastNameHover] = useState(false);
  const [emailHover, setEmailHover] = useState(false);
  const [passwordHover, setPasswordHover] = useState(false);
  const [confirmPasswordHover, setConfirmPasswordHover] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);
  const [signinHover, setSigninHover] = useState(false);

  /* ================= FLOAT ANIMATION ================= */

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes floatUpDown {
        0% { transform: translateY(0); }
        50% { transform: translateY(-15px); }
        100% { transform: translateY(0); }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  /* ================= RESPONSIVE ================= */

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* ================= TEXT APPEAR ================= */

  useEffect(() => {
    if (!isMobile) {
      const timer = setTimeout(() => setShowText(true), 800);
      return () => clearTimeout(timer);
    } else {
      setShowText(true);
    }
  }, [isMobile]);

  /* ================= PAGE ================= */

  const page = {
    minHeight: "100vh",
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    fontFamily: "Arial, sans-serif",
    backgroundImage: isMobile ? `url(${backgroundImage})` : "none",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
  };

  const mobileOverlay = {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(6,45,45,0.85), rgba(6,45,45,0.65))",
    zIndex: 0,
  };

  /* ================= SIGNUP CARD ================= */

  const left = {
    width: isMobile ? "90%" : "45%",
    minHeight: isMobile ? "auto" : "100vh",
    margin: isMobile ? "auto" : "0",
    padding: isMobile ? "32px 28px" : "60px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    zIndex: 1,
    background: isMobile
      ? "rgba(255,255,255,0.3)"
      : "linear-gradient(180deg, #f4fbfa 0%, #ffffff 65%)",
    borderRadius: isMobile ? "18px" : "0",
    boxShadow: isMobile
      ? "0 20px 40px rgba(0,0,0,0.25)"
      : "none",
    overflowY: "auto",
    maxHeight: "100vh",
  };

  /* ================= INPUT ================= */

  const baseInput = {
    width: "100%",
    padding: "12px",
    marginBottom: "18px",
    borderRadius: "8px",
    fontSize: "14px",
    outline: "none",
    color: "#0e4447",
    backgroundColor: "#fff",
    transition: "all 0.25s ease",
  };

  /* ================= BUTTON ================= */

  const button = {
    width: "100%",
    padding: "12px",
    backgroundColor: buttonHover ? "#183f41" : "#215557",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    cursor: "pointer",
    marginTop: "10px",
    transform: buttonHover ? "translateY(-2px)" : "none",
    boxShadow: buttonHover
      ? "0 8px 20px rgba(0,0,0,0.25)"
      : "none",
    transition: "all 0.25s ease",
  };

  /* ================= RIGHT PANEL ================= */

  const right = {
    display: isMobile ? "none" : "flex",
    width: "55%",
    minHeight: "100vh",
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
    padding: "80px",
    color: "#fff",
    justifyContent: "center",
    alignItems: "center",
  };

  const rightOverlay = {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(6,45,45,0.9), rgba(6,45,45,0.7))",
  };

  /* ================= FLOATING TEXT ================= */

  const animatedText = {
    opacity: isMobile ? 1 : showText ? 1 : 0,
    transform: isMobile
      ? "none"
      : showText
      ? "translateY(0)"
      : "translateY(30px)",
    transition: isMobile ? "none" : "all 0.9s ease",
    position: "relative",
    zIndex: 1,
    textAlign: "center",
    maxWidth: "520px",
    animation:
      !isMobile && showText
        ? "floatUpDown 6s ease-in-out infinite"
        : "none",
  };

  return (
    <div style={page}>
      {isMobile && <div style={mobileOverlay}></div>}

      {/* LEFT SIGNUP CARD */}
      <div style={left}>
        <h3 style={{ color: isMobile ? "#fff" : "#0e4447" }}>
          InfraStack
        </h3>

        <h1
          style={{
            color: isMobile ? "#fff" : "#356a6a",
            marginBottom: "28px",
          }}
        >
          {isMobile ? "Create Account" : "Join Us"}
        </h1>

        <label style={{ color: isMobile ? "#fff" : "#356a6a" }}>
          First Name
        </label>
        <input
          type="text"
          style={{
            ...baseInput,
            border: firstNameHover
              ? "1px solid #215557"
              : "1px solid #c7dede",
            boxShadow: firstNameHover
              ? "0 0 0 3px rgba(33,85,87,0.15)"
              : "none",
          }}
          placeholder="Enter your first name"
          onMouseEnter={() => setFirstNameHover(true)}
          onMouseLeave={() => setFirstNameHover(false)}
        />

        <label style={{ color: isMobile ? "#fff" : "#356a6a" }}>
          Last Name
        </label>
        <input
          type="text"
          style={{
            ...baseInput,
            border: lastNameHover
              ? "1px solid #215557"
              : "1px solid #c7dede",
            boxShadow: lastNameHover
              ? "0 0 0 3px rgba(33,85,87,0.15)"
              : "none",
          }}
          placeholder="Enter your last name"
          onMouseEnter={() => setLastNameHover(true)}
          onMouseLeave={() => setLastNameHover(false)}
        />

        <label style={{ color: isMobile ? "#fff" : "#356a6a" }}>
          Email
        </label>
        <input
          type="email"
          style={{
            ...baseInput,
            border: emailHover
              ? "1px solid #215557"
              : "1px solid #c7dede",
            boxShadow: emailHover
              ? "0 0 0 3px rgba(33,85,87,0.15)"
              : "none",
          }}
          placeholder="Enter your email"
          onMouseEnter={() => setEmailHover(true)}
          onMouseLeave={() => setEmailHover(false)}
        />

        <label style={{ color: isMobile ? "#fff" : "#356a6a" }}>
          Password
        </label>
        <input
          type="password"
          style={{
            ...baseInput,
            border: passwordHover
              ? "1px solid #215557"
              : "1px solid #c7dede",
            boxShadow: passwordHover
              ? "0 0 0 3px rgba(33,85,87,0.15)"
              : "none",
          }}
          placeholder="Create a password"
          onMouseEnter={() => setPasswordHover(true)}
          onMouseLeave={() => setPasswordHover(false)}
        />

        <label style={{ color: isMobile ? "#fff" : "#356a6a" }}>
          Confirm Password
        </label>
        <input
          type="password"
          style={{
            ...baseInput,
            border: confirmPasswordHover
              ? "1px solid #215557"
              : "1px solid #c7dede",
            boxShadow: confirmPasswordHover
              ? "0 0 0 3px rgba(33,85,87,0.15)"
              : "none",
          }}
          placeholder="Confirm your password"
          onMouseEnter={() => setConfirmPasswordHover(true)}
          onMouseLeave={() => setConfirmPasswordHover(false)}
        />

        <button
          style={button}
          onMouseEnter={() => setButtonHover(true)}
          onMouseLeave={() => setButtonHover(false)}
        >
          Create Account
        </button>

        <div
          style={{
            marginTop: "18px",
            textAlign: "center",
            fontSize: "14px",
            color: isMobile ? "#fff" : "#356a6a",
          }}
        >
          Already have an account?{" "}
          <span
            style={{
              fontWeight: "600",
              cursor: "pointer",
              color: signinHover
                ? "#183f41"
                : isMobile
                ? "#fff"
                : "#215557",
              textDecoration: signinHover ? "underline" : "none",
              transition: "all 0.25s ease",
            }}
            onClick={onSigninClick}
            onMouseEnter={() => setSigninHover(true)}
            onMouseLeave={() => setSigninHover(false)}
          >
            Sign in
          </span>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div style={right}>
        <div style={rightOverlay}></div>
        <div style={animatedText}>
          <h1>
            <span style={{ fontWeight: "900", fontSize: "80px" }}>
              PMC
            </span>
            <br />
            Management Platform
          </h1>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.8",
              opacity: 0.95,
              paddingLeft: "18px",
              fontFamily: '"Montserrat", sans-serif',
            }}
          >
            InfraStack gives us complete visibility across cloud and
            on-prem infrastructure. Monitoring, automation, and
            reliability are seamless, scalable, and enterprise-ready.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup
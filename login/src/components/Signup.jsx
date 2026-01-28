import React, { useEffect, useState } from "react";
import backgroundImage from "../assets/login-bg.png";

function Signup({ onSigninClick }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [showText, setShowText] = useState(false);

  // Form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Hover states
  const [firstNameHover, setFirstNameHover] = useState(false);
  const [lastNameHover, setLastNameHover] = useState(false);
  const [emailHover, setEmailHover] = useState(false);
  const [passwordHover, setPasswordHover] = useState(false);
  const [confirmPasswordHover, setConfirmPasswordHover] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);
  const [signinHover, setSigninHover] = useState(false);

  /* ================= ANIMATIONS ================= */

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = `
      @keyframes floatUpDown {
        0% { transform: translateY(0); }
        50% { transform: translateY(-15px); }
        100% { transform: translateY(0); }
      }
      @keyframes slideInLeft {
        from {
          opacity: 0;
          transform: translateX(-50px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateX(50px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes shimmer {
        0% { background-position: -1000px 0; }
        100% { background-position: 1000px 0; }
      }
      @keyframes glow {
        0%, 100% { box-shadow: 0 0 10px rgba(33, 85, 87, 0.3); }
        50% { box-shadow: 0 0 20px rgba(33, 85, 87, 0.6); }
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

  /* ================= VALIDATION ================= */

  const handleCreateAccount = () => {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      alert("Please fill in all fields (First Name, Last Name, Email, Password, and Confirm Password)");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    // Add your sign-up logic here
    console.log("Create Account with:", { firstName, lastName, email, password });
  };

  /* ================= PAGE ================= */

  const page = {
    height: "100vh",
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    fontFamily: "Arial, sans-serif",
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: isMobile ? "scroll" : "fixed",
    position: "relative",
    overflow: "hidden",
  };

  const mobileOverlay = {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(135deg, rgba(6,45,45,0.92), rgba(15,70,75,0.88))",
    zIndex: 0,
    backdropFilter: "blur(8px)",
  };

  /* ================= SIGNUP CARD ================= */

  const left = {
    width: isMobile ? "90%" : "50%",
    minHeight: isMobile ? "auto" : "100vh",
    margin: isMobile ? "auto" : "0",
    padding: isMobile ? "32px 28px" : "80px 60px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    position: "relative",
    zIndex: 1,
    background: isMobile
      ? "rgba(20, 60, 65, 0.6)"
      : "linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(244, 251, 250, 0.92))",
    borderRadius: isMobile ? "20px" : "0",
    boxShadow: isMobile
      ? "0 25px 50px rgba(0,0,0,0.35)"
      : "inset 0 0 1px rgba(255,255,255,0.6), 0 0 0 1px rgba(0,0,0,0.05)",
    backdropFilter: isMobile ? "blur(10px)" : "none",
    border: isMobile ? "1px solid rgba(255,255,255,0.2)" : "none",
    animation: !isMobile ? "slideInLeft 0.8s ease-out" : "none",
  };

  /* ================= INPUT ================= */

  const baseInput = {
    width: "100%",
    padding: "14px 16px",
    marginBottom: "20px",
    borderRadius: "10px",
    fontSize: "15px",
    outline: "none",
    color: "#0e4447",
    backgroundColor: "#fff",
    transition: "all 0.3s ease",
    border: "2px solid #e0e0e0",
    fontFamily: '"Montserrat", sans-serif',
    fontWeight: "500",
  };

  /* ================= BUTTON ================= */

  const button = {
    width: "100%",
    padding: "14px 16px",
    backgroundColor: buttonHover ? "#0f4649" : "#215557",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "15px",
    transform: buttonHover ? "translateY(-3px) scale(1.02)" : "none",
    boxShadow: buttonHover
      ? "0 12px 28px rgba(33,85,87,0.35)"
      : "0 6px 16px rgba(33,85,87,0.15)",
    transition: "all 0.3s ease",
    fontFamily: '"Montserrat", sans-serif',
    letterSpacing: "0.5px",
  };

  /* ================= RIGHT PANEL ================= */

  const right = {
    display: isMobile ? "none" : "flex",
    width: "50%",
    minHeight: "100vh",
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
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
      "linear-gradient(135deg, rgba(6,45,45,0.75), rgba(6,45,45,0.55))",
    backdropFilter: "blur(2px)",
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
    padding: "40px",
    backdropFilter: "blur(8px)",
    borderRadius: "20px",
    border: "1px solid rgba(255,255,255,0.15)",
    boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
  };

  return (
    <div style={page}>
      {isMobile && <div style={mobileOverlay}></div>}

      {/* LEFT SIGNUP CARD */}
      <div style={left}>
        <h3 style={{ 
          color: isMobile ? "#fff" : "#0e4447",
          fontSize: "24px",
          fontWeight: "700",
          marginBottom: "8px",
          letterSpacing: "1px",
        }}>
          InfraStack
        </h3>

        <h1
          style={{
            color: isMobile ? "#fff" : "#1a5557",
            marginBottom: "32px",
            fontSize: isMobile ? "28px" : "42px",
            fontWeight: "700",
            letterSpacing: "-0.5px",
            background: isMobile ? "none" : "linear-gradient(135deg, #0e4447, #356a6a)",
            WebkitBackgroundClip: isMobile ? "unset" : "text",
            WebkitTextFillColor: isMobile ? "unset" : "transparent",
            backgroundClip: isMobile ? "unset" : "text",
          }}
        >
          {isMobile ? "Create Account" : "Join Us"}
        </h1>

        <label style={{ 
          color: isMobile ? "rgba(255,255,255,0.85)" : "#1a5557",
          fontSize: "13px",
          fontWeight: "600",
          marginBottom: "8px",
          display: "block",
          letterSpacing: "0.3px",
          textTransform: "uppercase",
        }}>
          First Name
        </label>
        <input
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          style={{
            ...baseInput,
            border: firstNameHover
              ? "2px solid #215557"
              : "2px solid #e0e0e0",
            boxShadow: firstNameHover
              ? "0 0 0 4px rgba(33,85,87,0.1), 0 8px 20px rgba(33,85,87,0.12)"
              : "0 4px 12px rgba(33,85,87,0.06)",
          }}
          placeholder="Enter your first name"
          onMouseEnter={() => setFirstNameHover(true)}
          onMouseLeave={() => setFirstNameHover(false)}
        />

        <label style={{ 
          color: isMobile ? "rgba(255,255,255,0.85)" : "#1a5557",
          fontSize: "13px",
          fontWeight: "600",
          marginBottom: "8px",
          display: "block",
          letterSpacing: "0.3px",
          textTransform: "uppercase",
        }}>
          Last Name
        </label>
        <input
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          style={{
            ...baseInput,
            border: lastNameHover
              ? "2px solid #215557"
              : "2px solid #e0e0e0",
            boxShadow: lastNameHover
              ? "0 0 0 4px rgba(33,85,87,0.1), 0 8px 20px rgba(33,85,87,0.12)"
              : "0 4px 12px rgba(33,85,87,0.06)",
          }}
          placeholder="Enter your last name"
          onMouseEnter={() => setLastNameHover(true)}
          onMouseLeave={() => setLastNameHover(false)}
        />

        <label style={{ 
          color: isMobile ? "rgba(255,255,255,0.85)" : "#1a5557",
          fontSize: "13px",
          fontWeight: "600",
          marginBottom: "8px",
          display: "block",
          letterSpacing: "0.3px",
          textTransform: "uppercase",
        }}>
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            ...baseInput,
            border: emailHover
              ? "2px solid #215557"
              : "2px solid #e0e0e0",
            boxShadow: emailHover
              ? "0 0 0 4px rgba(33,85,87,0.1), 0 8px 20px rgba(33,85,87,0.12)"
              : "0 4px 12px rgba(33,85,87,0.06)",
          }}
          placeholder="Enter your email"
          onMouseEnter={() => setEmailHover(true)}
          onMouseLeave={() => setEmailHover(false)}
        />

        <label style={{ 
          color: isMobile ? "rgba(255,255,255,0.85)" : "#1a5557",
          fontSize: "13px",
          fontWeight: "600",
          marginBottom: "8px",
          display: "block",
          letterSpacing: "0.3px",
          textTransform: "uppercase",
        }}>
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            ...baseInput,
            border: passwordHover
              ? "2px solid #215557"
              : "2px solid #e0e0e0",
            boxShadow: passwordHover
              ? "0 0 0 4px rgba(33,85,87,0.1), 0 8px 20px rgba(33,85,87,0.12)"
              : "0 4px 12px rgba(33,85,87,0.06)",
          }}
          placeholder="Create a password"
          onMouseEnter={() => setPasswordHover(true)}
          onMouseLeave={() => setPasswordHover(false)}
        />

        <label style={{ 
          color: isMobile ? "rgba(255,255,255,0.85)" : "#1a5557",
          fontSize: "13px",
          fontWeight: "600",
          marginBottom: "8px",
          display: "block",
          letterSpacing: "0.3px",
          textTransform: "uppercase",
        }}>
          Confirm Password
        </label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={{
            ...baseInput,
            border: confirmPasswordHover
              ? "2px solid #215557"
              : "2px solid #e0e0e0",
            boxShadow: confirmPasswordHover
              ? "0 0 0 4px rgba(33,85,87,0.1), 0 8px 20px rgba(33,85,87,0.12)"
              : "0 4px 12px rgba(33,85,87,0.06)",
          }}
          placeholder="Confirm your password"
          onMouseEnter={() => setConfirmPasswordHover(true)}
          onMouseLeave={() => setConfirmPasswordHover(false)}
        />

        <button
          onClick={handleCreateAccount}
          style={button}
          onMouseEnter={() => setButtonHover(true)}
          onMouseLeave={() => setButtonHover(false)}
        >
          Create Account
        </button>

        <div
          style={{
            marginTop: "24px",
            textAlign: "center",
            fontSize: "14px",
            color: isMobile ? "rgba(255,255,255,0.85)" : "#356a6a",
            fontWeight: "500",
          }}
        >
          Already have an account?{" "}
          <span
            style={{
              fontWeight: "700",
              cursor: "pointer",
              color: signinHover
                ? isMobile ? "#fff" : "#0f4649"
                : isMobile
                ? "#fff"
                : "#215557",
              textDecoration: signinHover ? "underline" : "none",
              transition: "all 0.3s ease",
              fontSize: "15px",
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
          <h1 style={{
            fontSize: isMobile ? "32px" : "64px",
            fontWeight: "900",
            marginBottom: "24px",
            lineHeight: "1.2",
            letterSpacing: "-1px",
          }}>
            <span style={{ fontWeight: "900", fontSize: isMobile ? "48px" : "90px", background: "linear-gradient(135deg, #fff, #e0f4f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              PMC
            </span>
            <br />
            <span style={{fontSize: isMobile ? "28px" : "52px"}}>Management Platform</span>
          </h1>
          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.8",
              opacity: 0.95,
              paddingLeft: "18px",
              fontFamily: '"Montserrat", sans-serif',
              fontWeight: "400",
              letterSpacing: "0.3px",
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

export default Signup;

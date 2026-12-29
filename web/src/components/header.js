import React, { useContext } from "react"; // eslint-disable-line no-unused-vars
import Logo from "./icons/logo.svg";
import { Link } from "gatsby";
import { ThemeContext } from "../theme/ThemeContext";

const Header = () => {
  const { colorMode, setColorMode } = useContext(ThemeContext);
  return (
    <header className="band">
      <div
        className="wrap"
        css={{
          paddingTop: "2.8rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "2rem",
        }}
      >
        <Link
          aria-label="Frank’s Blog, naar de homepage"
          to="/"
          css={{
            "& svg": { display: "block", width: "clamp(140px, 17vw, 190px)", height: "auto" },
            "& svg > path:first-of-type, & svg > circle": { fill: "currentColor" },
          }}
        >
          <Logo />
        </Link>
        <nav
          aria-label="Hoofdmenu"
          css={{ display: "flex", alignItems: "center", gap: "2rem", flex: "none" }}
        >
          <Link className="post-link" to="/about/" css={{ padding: "1rem 0" }}>
            over mij
          </Link>
          <button
            type="button"
            aria-label="Wissel tussen licht en donker"
            onClick={() => setColorMode(colorMode === "dark" ? "light" : "dark")}
            css={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              border: "1px solid currentColor",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              "&:hover": { color: "var(--color-secondary)" },
            }}
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="10" cy="10" r="6.5" />
              <path d="M10 3.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
            </svg>
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;

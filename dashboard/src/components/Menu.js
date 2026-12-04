import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCookies } from "react-cookie";

const Menu = ({ username, onLogout }) => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [, , removeCookie] = useCookies(["token"]);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogoutClick = () => {
    if (onLogout) {
      onLogout();
    } else {
      removeCookie("token", { path: "/" });
      window.location.href = `${process.env.REACT_APP_FRONTEND_URL}/login`;
    }
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  const displayName = username ? username.toUpperCase() : "USER";
  const initials = username ? username.substring(0, 2).toUpperCase() : "US";

  return (
    <div className="menu-container">
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <img
          src="/tradespherelogo.svg"
          alt="TradeSphere"
          style={{ width: "30px", height: "30px" }}
        />
        <span
          style={{
            fontWeight: "700",
            fontSize: "1.1rem",
            color: "#1b365d",
            letterSpacing: "-0.5px",
          }}
        >
          Trade<span style={{ color: "#1db954" }}>Sphere</span>
        </span>
      </div>

      <div className="menus">
        <ul>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(5)}
            >
              <p className={selectedMenu === 5 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <div
          className="profile"
          onClick={handleProfileClick}
          style={{ position: "relative" }}
        >
          <div className="avatar">{initials}</div>
          <p className="username">{displayName}</p>

          {isProfileDropdownOpen && (
            <div
              style={{
                position: "absolute",
                top: "40px",
                right: "0",
                backgroundColor: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: "4px",
                boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
                padding: "8px 16px",
                zIndex: 1000,
              }}
            >
              <button
                onClick={handleLogoutClick}
                style={{
                  background: "none",
                  border: "none",
                  color: "#df514c",
                  fontWeight: "600",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;
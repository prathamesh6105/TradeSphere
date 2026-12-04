import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [cookies, , removeCookie] = useCookies(["token"]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const verifyCookie = async () => {
      if (!cookies.token) {
        window.location.href = `${process.env.REACT_APP_FRONTEND_URL}/login`;
        return;
      }
      try {
        const { data } = await axios.post(
          `${process.env.REACT_APP_API_URL}`,
          {},
          { withCredentials: true }
        );
        const { status, user } = data;
        if (status) {
          setUsername(user);
        } else {
          removeCookie("token", { path: "/" });
          window.location.href = `${process.env.REACT_APP_FRONTEND_URL}/login`;
        }
      } catch (err) {
        window.location.href = `${process.env.REACT_APP_FRONTEND_URL}/login`;
      }
    };
    verifyCookie();
  }, [cookies, removeCookie]);

  const handleLogout = () => {
    removeCookie("token", { path: "/" });
    window.location.href = `${process.env.REACT_APP_FRONTEND_URL}/login`;
  };

  return (
    <>
      <TopBar />
      <Dashboard username={username} onLogout={handleLogout} />
    </>
  );
};

export default Home;
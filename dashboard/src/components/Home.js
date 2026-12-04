import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import axios from "axios";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const [cookies, removeCookie] = useCookies(["token"]);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const verifyCookie = async () => {
      if (!cookies.token) {
        window.location.href = "http://localhost:3001/login";
        return;
      }

      try {
        const { data } = await axios.post(
          "http://localhost:3002",
          {},
          { withCredentials: true }
        );
        const { status, user } = data;
        if (status) {
          setUsername(user);
        } else {
          removeCookie("token");
          window.location.href = "http://localhost:3001/login";
        }
      } catch (error) {
        console.error("Verification error:", error);
        removeCookie("token");
        window.location.href = "http://localhost:3001/login";
      }
    };

    verifyCookie();
  }, [cookies, removeCookie]);

  return (
    <>
      <TopBar username={username} />
      <Dashboard username={username} />
    </>
  );
};

export default Home;
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { useEffect } from "react";
import api from "@/utils/api";

export default function AuthWatcher() {
  useEffect(() => {
    const ping = async () => {
      try {
        await api.get("/auth/me");
      } catch (err) {}
    };

    ping();

    const id = setInterval(ping, 30000);
    return () => clearInterval(id);
  }, []);

  return null;
}

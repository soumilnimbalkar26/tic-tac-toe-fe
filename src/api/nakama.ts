import { Client } from "@heroiclabs/nakama-js";

const NAKAMA_CONFIG = {
  host: import.meta.env.VITE_NAKAMA_HOST || "127.0.0.1",
  port: import.meta.env.VITE_NAKAMA_PORT || "7350",
  useSSL: import.meta.env.VITE_NAKAMA_USE_SSL === "true" || window.location.protocol === "https:",
  serverKey: import.meta.env.VITE_NAKAMA_SERVER_KEY || "defaultkey",
};

export const client = new Client(
  NAKAMA_CONFIG.serverKey,
  NAKAMA_CONFIG.host,
  NAKAMA_CONFIG.port,
  NAKAMA_CONFIG.useSSL
);

export const getSession = async (nickname?: string) => {
  const deviceId = localStorage.getItem("nakama_device_id") || 
    Math.random().toString(36).substring(2, 15);
  localStorage.setItem("nakama_device_id", deviceId);

  // Authenticate with a device ID. 
  // If nickname is provided, it updates the user profile on first login.
  const session = await client.authenticateDevice(deviceId, true, nickname);
  localStorage.setItem("nakama_session_token", session.token);
  return session;
};

export const createSocket = (session: any) => {
  const socket = client.createSocket(NAKAMA_CONFIG.useSSL, false);
  return socket.connect(session, true);
};

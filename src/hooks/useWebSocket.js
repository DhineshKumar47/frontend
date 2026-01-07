import { useEffect, useRef, useState, useCallback } from "react";

const WS_URL = "ws://localhost:5000";

const useWebSocket = () => {
  const socketRef = useRef(null);
  const connectedOnce = useRef(false);

  const [messages, setMessages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (connectedOnce.current) return;
    connectedOnce.current = true;

    const ws = new WebSocket(WS_URL);
    socketRef.current = ws;

    ws.onopen = () => {
      console.log("✅ WebSocket connected");
      setConnected(true);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
console.log(data,"fndfje")
      if (data.type === "chat") {
        setMessages((prev) => [...prev, { role: "ai", text: data.content }]);
      }

      if (data.type === "tasks") {
        setTasks(data.payload);
      }
    };

    ws.onerror = (err) => console.error("❌ WS error", err);

    ws.onclose = () => {
      console.log("🔴 WebSocket closed");
      setConnected(false);
    };

    return () => ws.close();
  }, []);

  const sendMessage = useCallback((text) => {
    if (socketRef.current?.readyState === WebSocket.OPEN) {
      socketRef.current.send(text);
      setMessages((prev) => [...prev, { role: "user", text }]);
    }
  }, []);

  return { messages, tasks, sendMessage, connected };
};

export default useWebSocket;

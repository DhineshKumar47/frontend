import { Box, TextField, IconButton, Paper, Typography } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { useState } from "react";

export default function ChatPanel({ messages, onSend }) {
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    onSend(input);
    setInput("");
  };

  return (
    <Paper sx={{ p: 2, height: "100%", display: "flex", flexDirection: "column" }}>
      <Typography variant="h6">AI Assistant</Typography>

      <Box sx={{ flex: 1, overflowY: "auto", my: 2 }}>
        {messages.map((m, i) => (
          <Typography key={i} color={m.role === "user" ? "primary" : "secondary"}>
            <b>{m.role === "user" ? "You" : "AI"}:</b> {m.text}
          </Typography>
        ))}
      </Box>

      <Box sx={{ display: "flex" }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Type a command..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <IconButton onClick={handleSend}>
          <SendIcon />
        </IconButton>
      </Box>
    </Paper>
  );
}

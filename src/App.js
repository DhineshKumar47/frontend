import { AppBar, Toolbar, Typography, Grid, Box, IconButton } from "@mui/material";
import useWebSocket from "./hooks/useWebSocket";
import ChatPanel from "./components/ChatPanel";
import TaskList from "./components/TaskList";
import { useContext } from "react";
import { ThemeModeContext } from "./theme/ThemeContext";
import Brightness4Icon from "@mui/icons-material/Brightness4";
export default function App() {

  const { toggleTheme } = useContext(ThemeModeContext);
  const { messages, tasks, sendMessage, connected } = useWebSocket();

  return (
    <Box sx={{ height: "100vh" }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">
            AI Task Manager {connected ? "🟢" : "🔴"}
          </Typography>
              <IconButton onClick={toggleTheme} color="inherit">
  <Brightness4Icon />
</IconButton>
        </Toolbar>

    
      </AppBar>

      <Grid container spacing={2} sx={{ p: 2, height: "calc(100% - 64px)" }}>
        <Grid item xs={12} md={5}>
          <ChatPanel messages={messages} onSend={sendMessage} />
        </Grid>
        <Grid item xs={12} md={7}>
          <TaskList tasks={tasks} />
        </Grid>
      </Grid>
    </Box>
  );
}

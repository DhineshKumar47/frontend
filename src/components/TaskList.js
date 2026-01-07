import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  Stack,
} from "@mui/material";

const TaskList = ({ tasks }) => {
  return (
    <Paper elevation={1} sx={{ p: 2, height: "100%" }}>
      <Typography variant="h6" gutterBottom>
        Tasks
      </Typography>

      {tasks.length === 0 ? (
        <Typography color="text.secondary">
          No tasks yet
        </Typography>
      ) : (
        <List>
          {/* {tasks.map((task) => (
            <ListItem key={task.id} divider>
              <Stack direction="row" spacing={2} alignItems="center">
                <Checkbox checked={task.completed} />
                <ListItemText
                  primary={task.title}
                  secondary={task.created_at}
                />
              </Stack>
            </ListItem>
          ))} */}
                      {tasks.map((task) => (
                          <div key={task.id} style={{ padding: "8px", borderBottom: "1px solid #eee" }}>
                              <strong>{task.title}</strong>
                              <div>Status: {task.status}</div>
                              {task.priority && <div>Priority: {task.priority}</div>}
                              {task.due_date && <div>Due: {task.due_date}</div>}
                          </div>
                      ))}

        </List>
      )}
    </Paper>
  );
};

export default TaskList;

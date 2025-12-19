import { useState, useEffect } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField, MenuItem } from '@mui/material';
import { Task, TaskPriority, TaskStatus } from '../../types/project';

interface Props {
  open: boolean;
  onClose: () => void;
  task: Task | null;
  onSave: (task: Task) => void;
}

export function EditTaskModal({ open, onClose, task, onSave }: Props) {
  const [form, setForm] = useState<Partial<Task>>({});

  useEffect(() => {
    setForm(task || {});
  }, [task]);

  if (!task) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Edit Task</DialogTitle>
      <DialogContent>
        <TextField
          label="Title"
          value={form.title || ''}
          onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
          fullWidth
          margin="normal"
        />
        <TextField
          label="Description"
          value={form.description || ''}
          onChange={(e) => setForm((s) => ({ ...s, description: e.target.value }))}
          fullWidth
          margin="normal"
          multiline
        />
        <TextField
          select
          label="Priority"
          value={(form.priority as TaskPriority) || 'medium'}
          onChange={(e) => setForm((s) => ({ ...s, priority: e.target.value as TaskPriority }))}
          margin="normal"
          fullWidth
        >
          <MenuItem value="low">Low</MenuItem>
          <MenuItem value="medium">Medium</MenuItem>
          <MenuItem value="high">High</MenuItem>
          <MenuItem value="critical">Critical</MenuItem>
        </TextField>
        <TextField
          select
          label="Status"
          value={(form.status as TaskStatus) || 'todo'}
          onChange={(e) => setForm((s) => ({ ...s, status: e.target.value as TaskStatus }))}
          margin="normal"
          fullWidth
        >
          <MenuItem value="todo">To Do</MenuItem>
          <MenuItem value="in-progress">In Progress</MenuItem>
          <MenuItem value="review">Review</MenuItem>
          <MenuItem value="done">Done</MenuItem>
        </TextField>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={() => {
            onSave({ ...task, ...form, updatedAt: new Date() } as Task);
            onClose();
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

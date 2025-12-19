import { useState, useRef, useEffect } from 'react';
import { Box, Typography, Button, List, ListItem, ListItemText } from '@mui/material';

interface TimeEntry { id: string; taskId?: string; description?: string; seconds: number; startedAt: Date; }

export default function TimeTrackingPage(){
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [entries, setEntries] = useState<TimeEntry[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => { if (timerRef.current) window.clearInterval(timerRef.current); };
  }, []);

  const start = () => {
    setRunning(true);
    timerRef.current = window.setInterval(() => setSeconds(s => s + 1), 1000);
  };
  const stop = () => {
    setRunning(false);
    if (timerRef.current) window.clearInterval(timerRef.current);
    const e: TimeEntry = { id: String(Date.now()), seconds, startedAt: new Date() };
    setEntries((p) => [e, ...p]);
    setSeconds(0);
  };

  return (
    <Box sx={{ pb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h3" sx={{ fontWeight: 800 }}>Time Tracking</Typography>
        <Typography color="text.secondary">Track time spent on tasks</Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">{new Date(seconds * 1000).toISOString().substr(11, 8)}</Typography>
        {!running ? (
          <Button variant="contained" onClick={start}>Start</Button>
        ) : (
          <Button variant="outlined" color="error" onClick={stop}>Stop & Log</Button>
        )}
      </Box>

      <Box>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>Recent Entries</Typography>
        <List>
          {entries.map((e) => (
            <ListItem key={e.id}><ListItemText primary={`${Math.round(e.seconds/60)}m ${e.seconds%60}s`} secondary={new Date(e.startedAt).toLocaleString()} /></ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
}

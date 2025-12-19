import React, { useState } from 'react';
import { Box, TextField, Button, List, ListItem, ListItemText, Avatar, Typography } from '@mui/material';
import { Comment } from '../../types/project';

interface Props {
  comments?: Comment[];
  onAdd?: (c: Comment) => void;
}

export function CommentSection({ comments = [], onAdd }: Props) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    const c: Comment = {
      id: String(Date.now()),
      userId: 'me',
      userName: 'You',
      content: text.trim(),
      createdAt: new Date(),
    };
    onAdd?.(c);
    setText('');
  };

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 1, fontWeight: 700 }}>Comments</Typography>
      <List>
        {comments.map((c) => (
          <ListItem key={c.id} alignItems="flex-start">
            <Avatar sx={{ width: 32, height: 32, mr: 2 }}>{c.userName.split(' ').map(n=>n[0]).join('')}</Avatar>
            <ListItemText primary={c.userName} secondary={<span>{c.content}<br/><small>{new Date(c.createdAt).toLocaleString()}</small></span>} />
          </ListItem>
        ))}
      </List>
      <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
        <TextField placeholder="Write a comment..." value={text} onChange={(e) => setText(e.target.value)} fullWidth size="small" />
        <Button variant="contained" onClick={handleAdd}>Add</Button>
      </Box>
    </Box>
  );
}

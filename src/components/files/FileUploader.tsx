import React, { useState } from 'react';
import { Box, Button, List, ListItem, ListItemText } from '@mui/material';

export function FileUploader(){
  const [files, setFiles] = useState<File[]>([]);

  const handleFiles = (ev: React.ChangeEvent<HTMLInputElement>) => {
    if (!ev.target.files) return;
    const list = Array.from(ev.target.files);
    setFiles((p) => [...list, ...p]);
  };

  return (
    <Box>
      <input id="file-input" style={{ display: 'none' }} type="file" multiple onChange={handleFiles} />
      <label htmlFor="file-input">
        <Button variant="contained" component="span">Upload Files</Button>
      </label>
      <List>
        {files.map((f, i) => (
          <ListItem key={i}><ListItemText primary={f.name} secondary={`${Math.round(f.size/1024)} KB`} /></ListItem>
        ))}
      </List>
    </Box>
  );
}

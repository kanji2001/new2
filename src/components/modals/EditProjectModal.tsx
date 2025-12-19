import { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { Project } from '../../types/project';

interface Props { open: boolean; onClose: () => void; project: Project | null; onSave: (p: Project) => void; }

export function EditProjectModal({ open, onClose, project, onSave }: Props){
  const [form, setForm] = useState<Partial<Project>>({});
  useEffect(()=>{ setForm(project || {}); }, [project]);
  if (!project) return null;
  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>Edit Project</DialogTitle>
      <DialogContent>
        <TextField label="Name" fullWidth margin="normal" value={form.name || ''} onChange={(e)=>setForm(s=>({...s, name: e.target.value}))} />
        <TextField label="Description" fullWidth margin="normal" multiline value={form.description || ''} onChange={(e)=>setForm(s=>({...s, description: e.target.value}))} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={()=>{ onSave({ ...project, ...form, updatedAt: new Date() } as Project); onClose(); }}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}

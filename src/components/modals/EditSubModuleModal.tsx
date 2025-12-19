import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { SubModule } from '../../types/project';

interface Props { open: boolean; onClose: () => void; subModule: SubModule | null; onSave: (m: SubModule) => void; }

export function EditSubModuleModal({ open, onClose, subModule, onSave }: Props){
  const [form, setForm] = useState<Partial<SubModule>>({});
  useEffect(()=>{ setForm(subModule || {}); }, [subModule]);
  if (!subModule) return null;
  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>Edit Sub-Module</DialogTitle>
      <DialogContent>
        <TextField label="Name" fullWidth margin="normal" value={form.name || ''} onChange={(e)=>setForm(s=>({...s, name: e.target.value}))} />
        <TextField label="Description" fullWidth margin="normal" multiline value={form.description || ''} onChange={(e)=>setForm(s=>({...s, description: e.target.value}))} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={()=>{ onSave({ ...subModule, ...form, updatedAt: new Date() } as SubModule); onClose(); }}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}

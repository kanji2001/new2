import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, TextField } from '@mui/material';
import { Module } from '../../types/project';

interface Props { open: boolean; onClose: () => void; module: Module | null; onSave: (m: Module) => void; }

export function EditModuleModal({ open, onClose, module, onSave }: Props){
  const [form, setForm] = useState<Partial<Module>>({});
  useEffect(()=>{ setForm(module || {}); }, [module]);
  if (!module) return null;
  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <DialogTitle>Edit Module</DialogTitle>
      <DialogContent>
        <TextField label="Name" fullWidth margin="normal" value={form.name || ''} onChange={(e)=>setForm(s=>({...s, name: e.target.value}))} />
        <TextField label="Description" fullWidth margin="normal" multiline value={form.description || ''} onChange={(e)=>setForm(s=>({...s, description: e.target.value}))} />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={()=>{ onSave({ ...module, ...form, updatedAt: new Date() } as Module); onClose(); }}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}

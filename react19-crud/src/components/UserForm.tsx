import React, { useEffect, useState } from 'react';
import type { User } from '../types/user';
type Props = {
  onCreate: (user: User) => Promise<void>;
  onUpdate: (user: User) => Promise<void>;
  editingUser: User | null;
  clearEditing: () => void;
};
export default function UserForm({ onCreate, onUpdate, editingUser, clearEditing }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    } else {
      setName('');
      setEmail('');
    }
  }, [editingUser]);
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload: User = { name, email, id: editingUser?.id };
    try {
      if (editingUser?.id) {
        await onUpdate(payload);
      } else {
        await onCreate(payload);
      }
    } finally {
      setSaving(false);
      setName('');
      setEmail('');
      clearEditing();
    }
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>{editingUser ? 'Editar usuario' : 'Crear usuario'}</h2>
      <div>
        <label>Nombre</label><br />
        <input value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <label>Email</label><br />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
      </div>
      <button type="submit" disabled={saving}>
        {saving ? 'Guardando...' : editingUser ? 'Actualizar' : 'Crear'}
      </button>
      {editingUser && <button type="button" onClick={clearEditing}>Cancelar</button>}
    </form>
  );
}
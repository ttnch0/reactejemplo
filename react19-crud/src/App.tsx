// imports
import React, { useEffect, useState } from 'react';
import api from './api/axios';
import type { User } from './types/user';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
export default function App() {
  // estados
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  // READ: obtener todos
  async function fetchUsers() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<User[]>('/users');
      setUsers(res.data);
    } catch (err: any) {
      setError(err.message || 'Error cargando usuarios');
    } finally {
      setLoading(false);
    }
  }
  // cargar usuarios al iniciar
  useEffect(() => {
    fetchUsers();
  }, []);
  // CREATE
  async function createUser(user: User) {
    try {
      const res = await api.post<User>('/users', user);
      setUsers((prev) => [...prev, res.data]);
    } catch (err: any) {
      alert('Error creando usuario: ' + (err.message ?? err));
    }
  }
  // UPDATE
  async function updateUser(user: User) {
    if (!user.id) return;
    try {
      const res = await api.put<User>(`/users/${user.id}`, user);
      setUsers((prev) => prev.map((u) => (u.id === user.id ? res.data : u)));
    } catch (err: any) {
      alert('Error actualizando usuario: ' + (err.message ?? err));
    }
  }
  // DELETE
  async function deleteUser(id: number) {
    if (!confirm('¿Seguro que quieres borrar este usuario?')) return;
    try {
      await api.delete(`/users/${id}`);
      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err: any) {
      alert('Error borrando usuario: ' + (err.message ?? err));
    }
  }
  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>CRUD — React 19 + TypeScript + Axios</h1>
   {/* Formulario de usuario */}
      <UserForm
        onCreate={createUser}
        onUpdate={updateUser}
        editingUser={editingUser}
        clearEditing={() => setEditingUser(null)}
      />
      <hr />
      {loading ? (
        <p>Cargando usuarios...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : (
        <UserList users={users} onEdit={(u) => setEditingUser(u)} onDelete={deleteUser} />
      )}
    </div>
  );
}
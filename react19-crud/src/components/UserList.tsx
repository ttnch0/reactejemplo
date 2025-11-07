// imports
//import React from 'react';
import type { User } from '../types/user';
// component props
type Props = {
  users: User[];
  onEdit: (u: User) => void;
  onDelete: (id: number) => void;
};
// UserList component
export default function UserList({ users, onEdit, onDelete }: Props) {
  return (
    <div>
      <h2>Usuarios</h2>
      {/* Tabla de usuarios */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ textAlign: 'left' }}>ID</th>
            <th style={{ textAlign: 'left' }}>Nombre</th>
            <th style={{ textAlign: 'left' }}>Email</th>
            <th style={{ textAlign: 'left' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {/* genera un tr por cada usuario */}
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                {/* boton editar */}
                <button onClick={() => onEdit(u)}>Editar</button>{' '}
                {/* boton eliminar */}
                <button onClick={() => u.id && onDelete(u.id)}>Borrar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
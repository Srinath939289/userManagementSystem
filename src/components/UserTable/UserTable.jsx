import styles from './UserTable.module.css';

function UserTable({ users, onEdit, onDelete, onSort, sortConfig }) {
  const createHeader = (label, key) => {
    const active = sortConfig.key === key;
    const direction = active ? (sortConfig.direction === 'asc' ? '↑' : '↓') : '';
    return (
      <button className={styles.sortButton} onClick={() => onSort(key)}>
        {label} {direction}
      </button>
    );
  };

  return (
    <div className={styles.tableShell}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>{createHeader('First Name', 'firstName')}</th>
            <th>{createHeader('Last Name', 'lastName')}</th>
            <th>{createHeader('Email', 'email')}</th>
            <th>{createHeader('Department', 'department')}</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.displayId || user.id}</td>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.department}</td>
              <td className={styles.actionsCell}>
                <button className={styles.editButton} onClick={() => onEdit(user)}>
                  Edit
                </button>
                <button className={styles.deleteButton} onClick={() => onDelete(user)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;

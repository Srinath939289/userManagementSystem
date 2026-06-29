import styles from './Navbar.module.css';

function Navbar({ onAddUser, onOpenFilter }) {
  return (
    <nav className={styles.navbar}>
      <div>
        <p className={styles.overline}>User Management</p>
        <h1 className={styles.title}>Team directory dashboard</h1>
      </div>

      <div className={styles.actions}>
        <button className={styles.filterButton} onClick={onOpenFilter}>
          Filter
        </button>
        <button className={styles.addButton} onClick={onAddUser}>
          Add User
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

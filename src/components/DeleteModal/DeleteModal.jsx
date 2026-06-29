import styles from './DeleteModal.module.css';

function DeleteModal({ user, onClose, onDelete }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h2>Confirm delete</h2>
        <p>
          Are you sure you want to remove <strong>{user.firstName} {user.lastName}</strong> from the directory?
        </p>
        <div className={styles.buttonRow}>
          <button className={styles.cancelButton} onClick={onClose}>
            Cancel
          </button>
          <button className={styles.deleteButton} onClick={onDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;

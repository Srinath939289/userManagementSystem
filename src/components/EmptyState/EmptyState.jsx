import styles from './EmptyState.module.css';

function EmptyState() {
  return (
    <div className={styles.emptyCard}>
      <p className={styles.label}>No users found</p>
      <h2>Search or filter criteria returned no results.</h2>
      <p className={styles.description}>
        Try removing filters or adjust your search to see the full list of users.
      </p>
    </div>
  );
}

export default EmptyState;

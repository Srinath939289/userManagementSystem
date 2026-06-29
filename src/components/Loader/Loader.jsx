import styles from './Loader.module.css';

function Loader() {
  return (
    <div className={styles.loaderShell}>
      <div className={styles.loader} />
      <p>Loading users...</p>
    </div>
  );
}

export default Loader;

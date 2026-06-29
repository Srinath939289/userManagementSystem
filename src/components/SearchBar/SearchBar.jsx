import styles from './SearchBar.module.css';

function SearchBar({ value, onChange }) {
  return (
    <div className={styles.searchWrapper}>
      <label className={styles.label} htmlFor="search-input">
        Search users
      </label>
      <input
        id="search-input"
        type="search"
        placeholder="Search by name, email or department"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={styles.input}
      />
    </div>
  );
}

export default SearchBar;

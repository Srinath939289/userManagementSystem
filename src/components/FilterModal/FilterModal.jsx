import { useEffect, useState } from 'react';
import styles from './FilterModal.module.css';

const departments = ['Engineering', 'HR', 'Finance', 'Marketing', 'Sales', 'Support'];

function FilterModal({ filters, onClose, onApply, onReset }) {
  const [localFilters, setLocalFilters] = useState(filters);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleApply = () => {
    onApply(localFilters);
  };

  const handleReset = () => {
    onReset();
    setLocalFilters({ firstName: '', lastName: '', email: '', department: '' });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.header}>
          <h3>Filter users</h3>
          <button onClick={onClose} className={styles.closeButton}>
            ×
          </button>
        </div>
        <div className={styles.fieldList}>
          <label>
            First Name
            <input
              value={localFilters.firstName}
              onChange={(event) => setLocalFilters({ ...localFilters, firstName: event.target.value })}
            />
          </label>
          <label>
            Last Name
            <input
              value={localFilters.lastName}
              onChange={(event) => setLocalFilters({ ...localFilters, lastName: event.target.value })}
            />
          </label>
          <label>
            Email
            <input
              value={localFilters.email}
              onChange={(event) => setLocalFilters({ ...localFilters, email: event.target.value })}
            />
          </label>
          <label>
            Department
            <select
              value={localFilters.department}
              onChange={(event) => setLocalFilters({ ...localFilters, department: event.target.value })}
            >
              <option value="">All departments</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.actions}>
          <button className={styles.secondaryButton} onClick={handleReset}>
            Reset
          </button>
          <button className={styles.primaryButton} onClick={handleApply}>
            Apply
          </button>
          <button className={styles.ghostButton} onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterModal;

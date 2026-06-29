import { useEffect, useState } from 'react';
import { validateUser } from '../../utils/helpers.js';
import styles from './UserForm.module.css';

const departments = ['Engineering', 'HR', 'Finance', 'Marketing', 'Sales', 'Support'];

function UserForm({ user, onClose, onSave }) {
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    department: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (user) {
      setFormState({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        department: user.department,
      });
    }
  }, [user]);

  const handleInput = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateUser(formState);
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      return;
    }

    onSave({ ...formState, id: user?.id }, Boolean(user));
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2>{user ? 'Edit user' : 'Add user'}</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ×
          </button>
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.fieldRow}>
            <label>
              First Name
              <input
                value={formState.firstName}
                onChange={(event) => handleInput('firstName', event.target.value)}
                className={errors.firstName ? styles.inputError : ''}
              />
              {errors.firstName && <span className={styles.fieldError}>{errors.firstName}</span>}
            </label>
            <label>
              Last Name
              <input
                value={formState.lastName}
                onChange={(event) => handleInput('lastName', event.target.value)}
                className={errors.lastName ? styles.inputError : ''}
              />
              {errors.lastName && <span className={styles.fieldError}>{errors.lastName}</span>}
            </label>
          </div>
          <label className={styles.fullWidth}>
            Email
            <input
              type="email"
              value={formState.email}
              onChange={(event) => handleInput('email', event.target.value)}
              className={errors.email ? styles.inputError : ''}
            />
            {errors.email && <span className={styles.fieldError}>{errors.email}</span>}
          </label>
          <label className={styles.fullWidth}>
            Department
            <select
              value={formState.department}
              onChange={(event) => handleInput('department', event.target.value)}
              className={errors.department ? styles.inputError : ''}
            >
              <option value="">Select department</option>
              {departments.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.department && <span className={styles.fieldError}>{errors.department}</span>}
          </label>
          <div className={styles.buttonRow}>
            <button type="button" className={styles.cancelButton} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.submitButton}>
              {user ? 'Update user' : 'Add user'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserForm;

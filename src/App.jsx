import { useEffect, useMemo, useState } from 'react';
import Navbar from './components/Navbar/Navbar.jsx';
import SearchBar from './components/SearchBar/SearchBar.jsx';
import UserTable from './components/UserTable/UserTable.jsx';
import UserForm from './components/UserForm/UserForm.jsx';
import FilterModal from './components/FilterModal/FilterModal.jsx';
import DeleteModal from './components/DeleteModal/DeleteModal.jsx';
import Loader from './components/Loader/Loader.jsx';
import EmptyState from './components/EmptyState/EmptyState.jsx';
import Pagination from './components/Pagination/Pagination.jsx';
import { createUser, deleteUser, getUsers, updateUser } from './services/userService.js';
import {
  applyFilters,
  applySearch,
  applySort,
  applyPagination,
  resequenceIds,
  splitName,
  generateDepartment,
} from './utils/helpers.js';
import styles from './styles/App.module.css';

const defaultDepartments = [
  'Engineering',
  'HR',
  'Finance',
  'Marketing',
  'Sales',
  'Support',
];

const emptyFilterState = {
  firstName: '',
  lastName: '',
  email: '',
  department: '',
};

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'firstName', direction: 'asc' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState(emptyFilterState);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [notification, setNotification] = useState('');
  const [notificationType, setNotificationType] = useState('success');

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((data) => {
        // Normalize API data so the UI has consistent user fields and local departments.
        const normalizedUsers = data.map((user) => {
          const [firstName, lastName] = splitName(user.name);
          return {
            id: user.id,
            firstName,
            lastName,
            email: user.email,
            department: generateDepartment(user.id, defaultDepartments),
          };
        });

        setUsers(resequenceIds(normalizedUsers));
        setError('');
      })
      .catch(() => {
        setError('Unable to load users. Please check your network connection.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredUsers = useMemo(() => {
    return applyFilters(applySearch(users, searchValue), filters);
  }, [users, searchValue, filters]);

  const sortedUsers = useMemo(() => {
    return applySort(filteredUsers, sortConfig);
  }, [filteredUsers, sortConfig]);

  const paginatedData = useMemo(() => {
    const result = applyPagination(sortedUsers, currentPage, pageSize);
    const rows = result.data.map((user, index) => ({
      ...user,
      displayId: (currentPage - 1) * pageSize + index + 1,
    }));
    return {
      data: rows,
      total: result.total,
    };
  }, [sortedUsers, currentPage, pageSize]);

  const pageCount = Math.ceil(sortedUsers.length / pageSize) || 1;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchValue, filters, pageSize]);

  useEffect(() => {
    if (currentPage > pageCount) {
      setCurrentPage(pageCount);
    }
  }, [pageCount, currentPage]);

  const openAddUser = () => {
    setEditingUser(null);
    setIsFormOpen(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsFormOpen(true);
  };

  const handleSaveUser = async (user, isEdit) => {
    try {
      setLoading(true);
      if (isEdit) {
        await updateUser(user.id, user);
        updateUserInState(user);
      } else {
        await createUser(user);
        addUserToState(user);
      }
      setError('');
      setIsFormOpen(false);
    } catch (err) {
      showNotification('Unable to save user. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (user) => {
    try {
      setLoading(true);
      await deleteUser(user.id);
      removeUserFromState(user.id);
      setDeleteTarget(null);
      setError('');
    } catch (err) {
      showNotification('Unable to delete the user at this time.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification(message);
    setNotificationType(type);
  };

  const addUserToState = (user) => {
    // Keep the visible IDs sequential whenever a new entry is appended.
    setUsers((prev) => resequenceIds([...prev, { ...user }]));
    showNotification('User successfully added.', 'success');
  };

  const updateUserInState = (updatedUser) => {
    setUsers((prev) => prev.map((user) => (user.id === updatedUser.id ? updatedUser : user)));
    showNotification('User successfully updated.', 'success');
  };

  const removeUserFromState = (id) => {
    // Rebuild the list after deletion so the IDs remain in order.
    setUsers((prev) => resequenceIds(prev.filter((user) => user.id !== id)));
    showNotification('User successfully deleted.', 'success');
  };

  const clearNotification = () => {
    const timer = setTimeout(() => setNotification(''), 2500);
    return () => clearTimeout(timer);
  };

  useEffect(() => {
    if (!notification) {
      return undefined;
    }
    return clearNotification();
  }, [notification]);

  return (
    <div className={styles.appShell}>
      <Navbar onAddUser={openAddUser} onOpenFilter={() => setIsFilterOpen(true)} />

      <main className={styles.mainContent}>
        <section className={styles.toolbar}>
          <SearchBar value={searchValue} onChange={setSearchValue} />
          <div className={styles.pageControls}>
            <label className={styles.pageSizeLabel}>
              Page size
              <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
                {[10, 25, 50, 100].map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {notification && (
          <div className={`${styles.notification} ${notificationType === 'error' ? styles.notificationError : ''}`}>
            {notification}
          </div>
        )}

        {loading ? (
          <Loader />
        ) : error ? (
          <div className={styles.messageBox}>{error}</div>
        ) : sortedUsers.length === 0 ? (
          <EmptyState />
        ) : (
          <UserTable
            users={paginatedData.data}
            onEdit={handleEditUser}
            onDelete={(user) => setDeleteTarget(user)}
            onSort={(key) => {
              const direction = sortConfig.key === key && sortConfig.direction === 'asc' ? 'desc' : 'asc';
              setSortConfig({ key, direction });
            }}
            sortConfig={sortConfig}
          />
        )}

        {!loading && !error && sortedUsers.length > 0 && (
          <Pagination
            currentPage={currentPage}
            pageCount={pageCount}
            onPrevious={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            onNext={() => setCurrentPage((prev) => Math.min(prev + 1, pageCount))}
          />
        )}
      </main>

      {isFormOpen && (
        <UserForm user={editingUser} onClose={() => setIsFormOpen(false)} onSave={handleSaveUser} />
      )}

      {isFilterOpen && (
        <FilterModal
          filters={filters}
          onClose={() => setIsFilterOpen(false)}
          onApply={(newFilters) => {
            setFilters(newFilters);
            setIsFilterOpen(false);
          }}
          onReset={() => setFilters(emptyFilterState)}
        />
      )}

      {deleteTarget && (
        <DeleteModal user={deleteTarget} onClose={() => setDeleteTarget(null)} onDelete={() => handleDeleteUser(deleteTarget)} />
      )}
    </div>
  );
}

export default App;

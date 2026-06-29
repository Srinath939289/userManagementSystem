export function splitName(name) {
  if (!name || typeof name !== 'string') {
    return ['', ''];
  }
  const parts = name.trim().split(' ');
  const firstName = parts.slice(0, 1).join(' ');
  const lastName = parts.slice(1).join(' ') || '';
  return [firstName, lastName];
}

export function generateDepartment(id, departments) {
  if (!departments || !departments.length) {
    return 'Engineering';
  }
  return departments[id % departments.length];
}

export function applySearch(items, query) {
  if (!query) return items;
  const normalized = query.toLowerCase();
  return items.filter((item) => {
    return [item.firstName, item.lastName, item.email, item.department].some((value) =>
      String(value).toLowerCase().includes(normalized)
    );
  });
}

export function applyFilters(items, filters) {
  return items.filter((item) => {
    if (filters.firstName && !item.firstName.toLowerCase().includes(filters.firstName.toLowerCase())) {
      return false;
    }
    if (filters.lastName && !item.lastName.toLowerCase().includes(filters.lastName.toLowerCase())) {
      return false;
    }
    if (filters.email && !item.email.toLowerCase().includes(filters.email.toLowerCase())) {
      return false;
    }
    if (filters.department && item.department !== filters.department) {
      return false;
    }
    return true;
  });
}

export function applySort(items, sortConfig) {
  if (!sortConfig?.key) return items;
  const sorted = [...items].sort((a, b) => {
    const valueA = String(a[sortConfig.key] || '').toLowerCase();
    const valueB = String(b[sortConfig.key] || '').toLowerCase();
    if (valueA < valueB) return sortConfig.direction === 'asc' ? -1 : 1;
    if (valueA > valueB) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });
  return sorted;
}

export function applyPagination(items, currentPage, pageSize) {
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return {
    data: items.slice(startIndex, endIndex),
    total: items.length,
  };
}

export function validateUser(user) {
  const errors = {};
  if (!user.firstName.trim()) {
    errors.firstName = 'First name is required.';
  }
  if (!user.lastName.trim()) {
    errors.lastName = 'Last name is required.';
  }
  if (!user.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!/^\S+@\S+\.\S+$/.test(user.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!user.department) {
    errors.department = 'Department is required.';
  }
  return errors;
}

export function resequenceIds(items) {
  return items.map((item, index) => ({ ...item, id: index + 1 }));
}

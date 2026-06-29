import { describe, expect, it } from 'vitest';
import { resequenceIds, validateUser, applySearch, applySort } from './helpers.js';

describe('helpers', () => {
  it('resequenceIds keeps IDs consecutive', () => {
    const users = [{ id: 3, firstName: 'A' }, { id: 7, firstName: 'B' }, { id: 10, firstName: 'C' }];
    expect(resequenceIds(users)).toEqual([
      { id: 1, firstName: 'A' },
      { id: 2, firstName: 'B' },
      { id: 3, firstName: 'C' },
    ]);
  });

  it('validateUser flags empty required values', () => {
    const errors = validateUser({ firstName: ' ', lastName: '', email: 'bad', department: '' });
    expect(errors.firstName).toBe('First name is required.');
    expect(errors.lastName).toBe('Last name is required.');
    expect(errors.email).toBe('Enter a valid email address.');
    expect(errors.department).toBe('Department is required.');
  });

  it('applySearch matches across relevant fields', () => {
    const users = [{ firstName: 'Ada', lastName: 'Lovelace', email: 'ada@test.com', department: 'Engineering' }];
    expect(applySearch(users, 'ada')).toHaveLength(1);
    expect(applySearch(users, 'engineering')).toHaveLength(1);
  });

  it('applySort orders items by the chosen key', () => {
    const users = [{ firstName: 'Zoe' }, { firstName: 'Ada' }];
    const sorted = applySort(users, { key: 'firstName', direction: 'asc' });
    expect(sorted[0].firstName).toBe('Ada');
  });
});

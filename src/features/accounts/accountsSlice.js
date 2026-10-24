import { createSlice } from '@reduxjs/toolkit';
import { dummyAccounts } from './dummyAccounts';

const STORAGE_KEY = 'actify_accounts';

/** Load accounts from localStorage, fall back to dummy dataset. */
function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return dummyAccounts;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return dummyAccounts;
    // Simple validation: expect Indian phone format (+91-xxxxxxx)
    const first = parsed[0];
    if (first && typeof first.phone === 'string' && first.phone.startsWith('+91')) {
      return parsed;
    }
    // Fallback to fresh Indian dummy data
    return dummyAccounts;
  } catch {
    return dummyAccounts;
  }
}

/** Persist accounts array to localStorage. */
export function saveToStorage(accounts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    // Storage quota exceeded — silently fail
  }
}

const accountsSlice = createSlice({
  name: 'accounts',
  initialState: {
    list: loadFromStorage(),
  },
  reducers: {
    /** Add a new account record. */
    addAccount(state, action) {
      state.list.unshift(action.payload); // prepend so new records appear first
      saveToStorage(state.list);
    },

    /** Update an existing account by id. */
    updateAccount(state, action) {
      const idx = state.list.findIndex((a) => a.id === action.payload.id);
      if (idx !== -1) {
        state.list[idx] = { ...state.list[idx], ...action.payload };
        saveToStorage(state.list);
      }
    },

    /** Delete an account by id. */
    deleteAccount(state, action) {
      state.list = state.list.filter((a) => a.id !== action.payload);
      saveToStorage(state.list);
    },

    /** Replace entire dataset (e.g., reset to defaults). */
    setAccounts(state, action) {
      state.list = action.payload;
      saveToStorage(state.list);
    },
  },
});

export const { addAccount, updateAccount, deleteAccount, setAccounts } =
  accountsSlice.actions;

export const selectAllAccounts = (state) => state.accounts.list;

export default accountsSlice.reducer;

import { useState, useEffect, useCallback } from "react";

/**
 * useLocalStorage
 * A generic hook that keeps a piece of React state in sync with localStorage.
 * Falls back gracefully if localStorage is unavailable (e.g. private browsing).
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch (err) {
      console.warn(`useLocalStorage: could not read key "${key}"`, err);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`useLocalStorage: could not write key "${key}"`, err);
    }
  }, [key, value]);

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
      setValue(initialValue);
    } catch (err) {
      console.warn(`useLocalStorage: could not remove key "${key}"`, err);
    }
  }, [key, initialValue]);

  return [value, setValue, remove];
}

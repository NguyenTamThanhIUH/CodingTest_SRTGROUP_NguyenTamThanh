import { useState, useEffect, useRef } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((val: T) => T)) => void] {
  const isAvailableRef = useRef<boolean | null>(null);


  if (isAvailableRef.current === null) {
    try {
      const testKey = '__test_local_storage__';
      window.localStorage.setItem(testKey, testKey);
      window.localStorage.removeItem(testKey);
      isAvailableRef.current = true;
    } catch {
      isAvailableRef.current = false;
      console.warn('LocalStorage không khả dụng trong môi trường này. Trạng thái sẽ được lưu trữ tạm thời trong bộ nhớ.');
    }
  }


  const [storedValue, setStoredValue] = useState<T>(() => {
    if (!isAvailableRef.current) {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });


  useEffect(() => {
    if (!isAvailableRef.current) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

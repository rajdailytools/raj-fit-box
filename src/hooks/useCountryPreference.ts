import { useCallback, useEffect, useState } from 'react';
import type { CountryId } from '../data/countries';

export type CountrySelection = 'all' | CountryId;

const COUNTRY_KEY = 'rajfitbox-preferred-country';
const REMEMBER_KEY = 'rajfitbox-remember-country';

export function useCountryPreference() {
  const [rememberCountry, setRememberCountryState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    try {
      const stored = window.localStorage.getItem(REMEMBER_KEY);
      return stored === null ? true : stored === 'true';
    } catch {
      return true;
    }
  });

  const [preferredCountry, setPreferredCountryState] = useState<CountrySelection>(() => {
    if (typeof window === 'undefined') return 'all';
    try {
      const remember = window.localStorage.getItem(REMEMBER_KEY);
      if (remember === 'false') return 'all';
      const stored = window.localStorage.getItem(COUNTRY_KEY);
      if (stored) {
        return stored as CountrySelection;
      }
    } catch {
      // Ignore storage restrictions
    }
    return 'all';
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(REMEMBER_KEY, String(rememberCountry));
      if (!rememberCountry) {
        window.localStorage.removeItem(COUNTRY_KEY);
      } else if (preferredCountry !== 'all') {
        window.localStorage.setItem(COUNTRY_KEY, preferredCountry);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [rememberCountry, preferredCountry]);

  const setPreferredCountry = useCallback(
    (next: CountrySelection) => {
      setPreferredCountryState(next);
      try {
        if (rememberCountry) {
          if (next === 'all') {
            window.localStorage.removeItem(COUNTRY_KEY);
          } else {
            window.localStorage.setItem(COUNTRY_KEY, next);
          }
        }
      } catch {
        // Ignore storage restrictions
      }
    },
    [rememberCountry]
  );

  const toggleRememberCountry = useCallback(() => {
    setRememberCountryState((prev) => !prev);
  }, []);

  return {
    preferredCountry,
    setPreferredCountry,
    rememberCountry,
    toggleRememberCountry,
  };
}

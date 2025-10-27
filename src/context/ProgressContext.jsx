import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';

const STORAGE_KEY = 'mates_divertidas_progress_v1';

const defaultState = {
  badges: {}, // { [courseKey]: true }
  scores: {}, // { [courseKey]: { correct, total, timestamp } }
};

const ProgressContext = createContext({
  badges: {},
  scores: {},
  awardBadge: (courseKey) => {},
  recordQuizResult: (courseKey, correct, total) => {},
  reset: () => {},
});

export const ProgressProvider = ({ children }) => {
  const [state, setState] = useState(defaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  // load from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState({ ...defaultState, ...parsed });
      }
    } catch (error) {
      console.error('Error loading progress:', error);
    }
    setIsLoaded(true);
  }, []);

  // persist - only after loaded to avoid overwriting with default state
  useEffect(() => {
    if (!isLoaded) return;
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Error saving progress:', error);
    }
  }, [state, isLoaded]);

  const awardBadge = useCallback((courseKey) => {
    setState((prev) => ({ ...prev, badges: { ...prev.badges, [courseKey]: true } }));
  }, []);

  const recordQuizResult = useCallback((courseKey, correct, total) => {
    setState((prev) => ({
      ...prev,
      scores: {
        ...prev.scores,
        [courseKey]: { correct, total, timestamp: Date.now() },
      },
      badges: correct >= total && total > 0 ? { ...prev.badges, [courseKey]: true } : prev.badges,
    }));
  }, []);

  const reset = useCallback(() => {
    setState(defaultState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error removing progress:', error);
    }
  }, []);

  const value = useMemo(() => ({
    badges: state.badges,
    scores: state.scores,
    awardBadge,
    recordQuizResult,
    reset,
  }), [state.badges, state.scores, awardBadge, recordQuizResult, reset]);

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => useContext(ProgressContext);

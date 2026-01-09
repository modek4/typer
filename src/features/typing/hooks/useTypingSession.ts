import { useEffect, useRef, useState } from "react";
import { Typing, TypeState } from "../../../domain/Typing";
import { loadWords } from "../../../services/textLoader";
import { TextsProps } from "../../../domain/Texts";

export function useTypingSession({ settings, restartRef }: TextsProps) {
  const [state, setState] = useState<TypeState>(Typing.initialState());
  const [runId, setRunId] = useState(0);
  const [loading, setLoading] = useState(true);

  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    if (!restartRef) return;
    restartRef.current = () => setRunId((id) => id + 1);
  }, [restartRef]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    loadWords(settings)
      .then((words) => {
        if (cancelled) return;

        setState({
          ...Typing.initialState(),
          words,
        });
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [settings, runId]);

  return {
    state,
    setState,
    settingsRef,
    loading,
  };
}

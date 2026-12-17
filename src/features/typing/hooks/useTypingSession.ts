import { useEffect, useRef, useState } from "react";
import { Typing, TypeState } from "../../../classes/Typing";
import { loadPages } from "../texts/textLoader";
import { TextsProps } from "../../../types/Texts";

const TICK_MS = 250;

export function useTypingSession({ settings, restartRef }: TextsProps) {
  const [state, setState] = useState<TypeState>(Typing.initialState);
  const [runId, setRunId] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const settingsRef = useRef(settings);

  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    if (!restartRef) return;
    restartRef.current = () => setRunId((id) => id + 1);
  }, [restartRef]);

  // Only settings that change the text may start a new run.
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadFailed(false);
    setState(Typing.initialState());

    loadPages(settingsRef.current)
      .then(([words, ...upcomingPages]) => {
        if (cancelled) return;
        setState({ ...Typing.initialState(), words, upcomingPages });
      })
      .catch((error) => {
        if (cancelled) return;
        console.error("LOADING WORDS FAILED", error);
        setLoadFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [
    settings.monkeyType.enabled,
    settings.capitals.enabled,
    settings.punctuation.enabled,
    settings.numerical.enabled,
    runId,
  ]);

  // Must not depend on anything a keystroke changes, otherwise typing resets the clock.
  const { startedAt, finishedAt } = state;
  useEffect(() => {
    if (startedAt === null || finishedAt !== null) return;
    const limitMs = settings.time * 1000;

    const tick = setInterval(() => {
      const elapsedMs = Math.min(performance.now() - startedAt, limitMs);
      setState((s) => ({ ...s, elapsedMs: Math.max(s.elapsedMs, elapsedMs) }));
    }, TICK_MS);

    const end = setTimeout(() => {
      setState((s) => ({ ...s, elapsedMs: limitMs, finishedAt: startedAt + limitMs }));
    }, Math.max(0, startedAt + limitMs - performance.now()));

    return () => {
      clearInterval(tick);
      clearTimeout(end);
    };
  }, [startedAt, finishedAt, settings.time]);

  return {
    state,
    setState,
    settingsRef,
    loading,
    loadFailed,
    showSummary: finishedAt !== null,
  };
}

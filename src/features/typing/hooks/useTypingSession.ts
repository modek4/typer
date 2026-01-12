import { useEffect, useMemo, useRef, useState } from "react";
import { Typing, TypeState } from "../../../domain/Typing";
import { loadWords } from "../../../services/textLoader";
import { TextsProps } from "../../../domain/Texts";
import { TypingSpeedUnit, TYPING_SPEED_UNITS } from "../../../domain/TypingSpeedUnit";
import { calculateTypingSpeed } from "../../timer/logic/calculateTypingSpeed";

export function useTypingSession({ settings, restartRef }: TextsProps) {
  const [state, setState] = useState<TypeState>(Typing.initialState());
  const [runId, setRunId] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showSummary, setShowSummary] = useState(false);
  const settingsRef = useRef(settings);
  const finishedRef = useRef(false);


  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  useEffect(() => {
    if (!restartRef) return;
    restartRef.current = () => {
      finishedRef.current = false;
      setShowSummary(false);
      setRunId((id) => id + 1)
    };
  }, [restartRef]);

  const gameSettingsKey = useMemo(
    () => ({
      monkeyType: settings.monkeyType.enabled,
      capitals: settings.capitals.enabled,
      punctuation: settings.punctuation.enabled,
      numbers: settings.numerical.enabled,
      inverted: settings.inverted,
      caret: settings.caret,
      highlight: settings.highlight,
    }),
    [
      settings.monkeyType.enabled,
      settings.capitals.enabled,
      settings.punctuation.enabled,
      settings.numerical.enabled,
      settings.inverted,
      settings.caret,
      settings.highlight,
    ]
  );

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    loadWords(settingsRef.current)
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
  }, [gameSettingsKey, runId]);

  useEffect(() => {
    if (!state.startedAt || finishedRef.current) return;

    const id = setInterval(() => {
      const now = performance.now();
      const elapsedMs = now - state.startedAt!;
      const elapsedSec = elapsedMs / 1000;

      const accuracy =
        state.charsTyped > 0
          ? ((state.charsTyped - state.errors) / state.charsTyped) * 100
          : 100;

      const typingSpeeds = Object.fromEntries(
        TYPING_SPEED_UNITS.map((u) => [
          u,
          Math.round(
            calculateTypingSpeed(u, {
              chars: state.charsTyped,
              elapsedMs,
            })
          ),
        ])
      ) as Record<TypingSpeedUnit, number>;

      if (elapsedSec >= settingsRef.current.time) {
        finishedRef.current = true;
        setShowSummary(true);

        setState((s) => ({
          ...s,
          elapsedMs,
          finishedAt: now,
          accuracy: Math.round(accuracy * 100) / 100,
          typingSpeeds,
        }));

        clearInterval(id);
        return;
      }

      setState((s) => ({
        ...s,
        elapsedMs,
        accuracy: Math.round(accuracy * 100) / 100,
        typingSpeeds,
      }));
    }, 250);

    return () => clearInterval(id);
  }, [state.startedAt, state.charsTyped, state.errors]);

  // const changeUnit = () => {
  //   setState((s) => {
  //     const index = TYPING_SPEED_UNITS.indexOf(s.unit);
  //     return {
  //       ...s,
  //       unit: TYPING_SPEED_UNITS[(index + 1) % TYPING_SPEED_UNITS.length],
  //     };
  //   });
  // };

  return {
    state,
    setState,
    settingsRef,
    loading,
    showSummary,
  };
}

import { useInView, useMotionValue, useSpring } from "motion/react";
import { useCallback, useEffect, useRef } from "react";

interface CountUpProps {
  to: number;
  from?: number;
  direction?: "up" | "down";
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

const CountUp = ({
  to,
  from = 0,
  direction = "up",
  delay = 0,
  duration = 2,
  className = "",
  startWhen = true,
  separator = "",
  onStart,
  onEnd,
}: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const hasEndedRef = useRef(false);

  const startValue = direction === "down" ? to : from;
  const endValue = direction === "down" ? from : to;

  const motionValue = useMotionValue(startValue);

  const spring = useSpring(motionValue, {
    damping: 20 + 40 / duration,
    stiffness: 100 / duration,
  });

  const isInView = useInView(ref, { once: true });

  const getDecimals = (n: number) => {
    const [, decimals] = n.toString().split(".");
    return decimals ? decimals.length : 0;
  };

  const maxDecimals = Math.max(getDecimals(from), getDecimals(to));

  const formatValue = useCallback(
    (value: number) => {
      const formatted = Intl.NumberFormat("en-US", {
        minimumFractionDigits: maxDecimals,
        maximumFractionDigits: maxDecimals,
      }).format(value);

      return separator ? formatted.replace(/,/g, separator) : formatted;
    },
    [maxDecimals, separator]
  );

  useEffect(() => {
    if (ref.current) {
      ref.current.textContent = formatValue(startValue);
    }
  }, [formatValue, startValue]);

  useEffect(() => {
    if (!isInView || !startWhen) return;

    hasEndedRef.current = false;
    onStart?.();

    const t = setTimeout(() => {
      motionValue.set(endValue);
    }, delay * 1000);

    return () => clearTimeout(t);
  }, [isInView, startWhen, delay, motionValue, endValue, onStart]);

  useEffect(() => {
    const unsubscribe = spring.on("change", (v) => {
      if (ref.current) {
        ref.current.textContent = formatValue(v);
      }

      if (!hasEndedRef.current && Math.abs(v - endValue) < 0.001) {
        hasEndedRef.current = true;
        onEnd?.();
      }
    });

    return unsubscribe;
  }, [spring, formatValue, endValue, onEnd]);

  return <span ref={ref} className={className} />;
};

export default CountUp;

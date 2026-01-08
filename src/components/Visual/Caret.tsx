import { useEffect, useState } from "react";
import { RefObject } from "react";

type CaretSettings = {
  style: "block" | "underline" | "bar";
  height: number;
  color: string;
};

const CaretComponent = ({
  x,
  y,
  settings,
  lastInputTime,
}: {
  x: number;
  y: number;
  settings: CaretSettings;
  lastInputTime: RefObject<number>;
}) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      const idle = performance.now() - lastInputTime.current > 1400;
      setVisible(idle ? (v) => !v : true);
    }, 500);
    return () => clearInterval(interval);
  }, [lastInputTime]);

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        width: settings.style === "block" ? "0.6em" : "2px",
        height: `${settings.height}em`,
        backgroundColor: settings.color,
        opacity: visible ? 1 : 0,
        transform: `translate3d(${x}px, ${y}px, 0)`,
        transition: "transform 120ms linear, opacity 200ms ease-in-out",
      }}
    />
  );
};

export default CaretComponent;

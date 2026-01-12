import { forwardRef } from "react";
import { CaretSettings } from "../../../domain/Caret";

const CaretComponent = forwardRef<HTMLDivElement, { settings: CaretSettings }>(
  ({ settings }, ref) => {
    return (
      <div
        ref={ref}
        className="absolute pointer-events-none"
        style={{
          width: settings.style === "block" ? "0.6em" : "2px",
          height: `${settings.height}em`,
          backgroundColor: settings.color,
          transform: "translate3d(0, 0, 0)",
          transition: "transform 40ms linear",
          willChange: "transform",
        }}
      />
    );
  }
);

export default CaretComponent;

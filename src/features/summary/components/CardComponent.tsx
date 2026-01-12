import CountUp from "../../summary/logic/CountUp";
import { ReactElement, cloneElement } from "react";
import { IconBaseProps } from "react-icons";

type CardComponentProps = {
  value: number;
  icon: ReactElement<IconBaseProps>;
  text: string;
  description?: string;
  subvalue?: string;
};

const CardComponent = ({ value, subvalue, icon, text, description }: CardComponentProps) => {
  const duration = Math.random() * (2 - 1) + 1;
  const rotate = Math.random() * (15 - -15) + -15;
  return (
    <div className=" relative bg-(--surface-background) shadow-md rounded-lg p-4! overflow-hidden group border-(--border-color) border">
      <div
        style={{ transform: `rotate(${rotate}deg)` }}
        className="absolute inset-0 flex items-center justify-center text-(--surface-hover) opacity-50 pointer-events-none transition-all duration-500 scale-100 group-hover:scale-110 group-hover:rotate-5 group-hover:blur-[2px] ">
        {cloneElement(icon, {
          size: 160,
          className: "w-auto h-auto",
        })}
      </div>
      <div className="relative z-10 text-justify">
        <span className="block text-right font-semibold text-(--text-color)">{text}</span>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-(--primary-color) text-3xl font-bold leading-none text-ellipsis">
            <CountUp
              from={0}
              to={value}
              separator="."
              direction="up"
              duration={duration}
              className="count-up-text"
            />
            {subvalue}
          </span>
        </div>
        {description && <p className="text-sm text-(--pending-color)">{description}</p>}
      </div>
    </div>
  );
};

export default CardComponent;

import CardComponent from "./Card";
import { SummaryComponentProps } from "../../../types/Summary";
import { TypingSpeedAbbreviations } from "../../../types/TypingSpeedUnit";
import { calculateAccuracy } from "../../timer/logic/calculateAccuracy";
import { calculateTypingSpeed } from "../../timer/logic/calculateTypingSpeed";
import { VscSymbolString, VscCheck, VscError, VscRocket } from "react-icons/vsc";

const SummaryComponent = ({ state, settings, onClose }: SummaryComponentProps) => {
  const { charsTyped, correctChars, errors, elapsedMs } = state;
  const unit = settings.unit || "wpm";
  const speed = Math.round(calculateTypingSpeed(unit, { chars: correctChars, elapsedMs }));
  const typingSpeedAbbreviation = TypingSpeedAbbreviations[unit];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-(--bg-color)/50">
      <div className="bg-transparent backdrop-blur-[0.25em] [-webkit-backdrop-filter:blur(0.25em)] border-(--border-color) border [-moz-backdrop-filter:blur(0.25em)] rounded-xl p-6! shadow-lg flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-4!">Typing {settings.time} seconds</h2>
        <div className="text-sm space-y-2 flex w-full flex-row flex-wrap justify-between gap-3">
          <CardComponent
            value={charsTyped}
            icon={<VscSymbolString />}
            text="Characters"
            description="Characters Typed"
          />
          <CardComponent
            value={calculateAccuracy(charsTyped, errors)}
            subvalue="%"
            icon={<VscCheck />}
            text="Accuracy"
            description="Accuracy Percentage"
          />
          <CardComponent
            value={errors}
            icon={<VscError />}
            text="Errors"
            description="Errors Made"
          />
          <CardComponent
            value={speed}
            icon={<VscRocket />}
            text={`Speed (${unit.toUpperCase()})`}
            description={typingSpeedAbbreviation}
          />
        </div>

        <button
          onClick={onClose}
          className="mt-4! w-full text-base rounded bg-(--accent-color) py-2! cursor-pointer text-(--bg-color) font-semibold hover:brightness-90 transition">
          Close
        </button>
      </div>
    </div>
  );
};

export default SummaryComponent;

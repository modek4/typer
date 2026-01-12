import { TypeState } from "../../../domain/Typing";
import { TypingSettings } from "../../../domain/TypingSettings";
import CardComponent from "./CardComponent";
import { TypingSpeedAbbreviations } from "../../../domain/TypingSpeedUnit";
import { VscSymbolString, VscCheck, VscError, VscRocket } from "react-icons/vsc";

type SummaryProps = {
  state: TypeState;
  settings: TypingSettings;
  onClose: () => void;
};

const SummaryComponent = ({ state, settings, onClose }: SummaryProps) => {
  const charsTyped = state.charsTyped ?? 0;
  const errors = state.errors ?? 0;
  const accuracy = charsTyped > 0 ? ((charsTyped - errors) / charsTyped) * 100 : 100;
  const accuracyRounded = Math.round(accuracy * 100) / 100;
  const unit = settings.unit || "wpm";
  const typingSpeeds = state.typingSpeeds || {};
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
            value={accuracyRounded}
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
            value={typingSpeeds[unit] || 0}
            icon={<VscRocket />}
            text={`Speed (${unit.toUpperCase()})`}
            description={typingSpeedAbbreviation}
          />
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded bg-(--accent-color) py-2 cursor-pointer text-(--background-color) font-semibold hover:brightness-90 transition">
          Close
        </button>
      </div>
    </div>
  );
};

export default SummaryComponent;

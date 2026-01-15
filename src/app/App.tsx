import TextsComponent from "../features/typing/components/Texts";
import TextareaComponent from "../features/typing/components/Textarea";
import DockComponent from "../features/dock/components/Dock";
import FooterComponent from "../features/footer/Footer";
import { useRestartListener } from "../features/typing/hooks/useRestartListener";
import { useWindowSize } from "./hooks/useWindowSize";
import { useTypingSettings } from "../features/settings/hooks/useTypingSettings";
import { useDockItems } from "../features/dock/hooks/useDockItems";

const App = () => {
  const isTooSmall = useWindowSize();
  const { settings, settingsRef, updateSettings, toggleInvert, changeUnit } = useTypingSettings();
  const restartRef = useRestartListener(() => settingsRef.current);
  const restart = () => restartRef.current?.();
  const items = useDockItems({
    settings,
    restart,
    toggleInvert,
    updateSettings,
  });

  if (isTooSmall) {
    return (
      <div className="w-full h-dvh flex items-center justify-center bg-(--bg-color) text-(--text-color) text-2xl font-semibold p-6 text-center">
        Please enlarge the window to use the application.
      </div>
    );
  }

  return (
    <div className="w-full min-h-dvh flex flex-col items-center justify-center">
      <DockComponent items={items} panelHeight={68} baseItemSize={50} magnification={70} />
      <TextareaComponent />
      <TextsComponent
        settings={settings}
        restartRef={restartRef}
        onRestart={restart}
        onChangeUnit={changeUnit}
      />
      <FooterComponent />
    </div>
  );
};

export default App;

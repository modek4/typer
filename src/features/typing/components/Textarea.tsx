import { useTextArea } from "../hooks/useTextArea";

const TextareaComponent = () => {
  const ref = useTextArea();

  return (
    <textarea
      ref={ref}
      id="textareaInput"
      autoComplete="off"
      autoCapitalize="off"
      autoCorrect="off"
      autoFocus
      className="absolute -top-250 -left-250 opacity-0"
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      spellCheck={false}></textarea>
  );
};

export default TextareaComponent;

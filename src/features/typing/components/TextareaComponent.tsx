import React, { useEffect } from "react";
import { registerInputElement } from "../../../logic/input/inputElement";

const TextareaComponent = () => {
  const ref = React.useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    registerInputElement(ref.current);
    return () => registerInputElement(null);
  }, []);

  return (
    <textarea
      ref={ref}
      id="textareaInput"
      autoComplete="off"
      autoCapitalize="off"
      autoCorrect="off"
      autoFocus
      // className="w-full bg-gray-900 font-write p-4 text-white text-lg resize-none focus:outline-none h-40"
      className="absolute -top-250 -left-250 opacity-0"
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      spellCheck={false}></textarea>
  );
};

export default TextareaComponent;

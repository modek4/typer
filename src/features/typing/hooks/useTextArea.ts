import React, { useEffect } from "react";
import { registerInputElement } from "../logic/input/inputElement";

export const useTextArea = () => {
    const ref = React.useRef<HTMLTextAreaElement | null>(null);

    useEffect(() => {
        registerInputElement(ref.current);
        return () => registerInputElement(null);
    }, []);
    return ref;
};

export default useTextArea;
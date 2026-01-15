import { useEffect, useState } from "react";

export const useWindowSize = () => {
    const [isTooSmall, setIsTooSmall] = useState(false);

    useEffect(() => {
        const checkSize = () => {
            const toNarrow = window.innerWidth < 768;
            const toShort = window.innerHeight < 600;
            setIsTooSmall(toNarrow || toShort);
        };

        checkSize();
        window.addEventListener("resize", checkSize);

        return () => window.removeEventListener("resize", checkSize);
    }, []);

    return isTooSmall;
};
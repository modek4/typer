import { ReactElement } from "react";
import { IconBaseProps } from "react-icons/lib";

export type CardComponentProps = {
    value: number;
    icon: ReactElement<IconBaseProps>;
    text: string;
    description?: string;
    subvalue?: string;
};
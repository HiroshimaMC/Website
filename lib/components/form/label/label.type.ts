import { LabelHTMLAttributes, PropsWithChildren } from "react";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & PropsWithChildren & {
    label: string;
    error: string | undefined;
};
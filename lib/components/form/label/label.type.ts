import { LabelHTMLAttributes, PropsWithChildren } from "react";
import { FieldError } from "react-hook-form";

export type LabelProps = LabelHTMLAttributes<HTMLLabelElement> & PropsWithChildren & {
    label: string;
    error: FieldError | undefined;
};
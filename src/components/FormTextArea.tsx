import type { Ref, ChangeEventHandler, FocusEventHandler } from "react";
import { TextAreaType } from "@/types/types";

const FormTextArea = ({ name, placeholder, ref, onBlur, onChange }: TextAreaType) => {
  return <textarea name={name} placeholder={placeholder} ref={ref} onChange={onChange} onBlur={onBlur} className="placeholder:text-secondary-text text-secondary-text border px-3 py-6 w-full mt-5 h-70" />;
};

export default FormTextArea;

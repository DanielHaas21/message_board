import clsx from "clsx";
import React from "react";

export interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  className?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ value, onChange, placeholder, className }, ref) => {
    return (
      <input
        type="text"
        ref={ref}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={clsx(
          "mt-2 w-full rounded-md border-2 border-gray-300 p-2 text-sm focus:outline-none focus:ring-4 focus:ring-blue-100 transition",
          className
        )} // merges classnames
      ></input>
    );
  }
);

Input.displayName = "Input";

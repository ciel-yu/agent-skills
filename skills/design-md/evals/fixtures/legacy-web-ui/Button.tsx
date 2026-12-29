import React from "react";
import "./styles.css";

type ButtonProps = {
  label: string;
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({ label, disabled = false, onClick }: ButtonProps) {
  return (
    <button className="btn-primary" disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
}

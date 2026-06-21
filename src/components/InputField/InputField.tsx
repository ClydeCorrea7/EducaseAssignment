import React from 'react';
import styles from './InputField.module.css';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  required?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  label,
  required = false,
  id,
  ...props
}) => {
  return (
    <div className={styles.container}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {required && <span className={styles.asterisk}>*</span>}
      </label>
      <input id={id} className={styles.input} {...props} />
    </div>
  );
};

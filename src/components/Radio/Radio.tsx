import React from 'react';
import styles from './Radio.module.css';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const Radio: React.FC<RadioProps> = ({ label, checked, ...props }) => {
  return (
    <label className={styles.container}>
      <input
        type="radio"
        className={styles.nativeRadio}
        checked={checked}
        {...props}
      />
      <span className={`${styles.customRadio} ${checked ? styles.checked : ''}`}>
        {checked && <span className={styles.innerCircle} />}
      </span>
      <span className={styles.labelText}>{label}</span>
    </label>
  );
};

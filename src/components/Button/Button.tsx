import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  backgroundColor?: string;
  textColor?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  backgroundColor,
  textColor,
  style,
  ...props
}) => {
  const customStyle: React.CSSProperties = {
    ...style,
    backgroundColor: backgroundColor || undefined,
    color: textColor || undefined,
  };

  return (
    <button className={styles.button} style={customStyle} {...props}>
      {children}
    </button>
  );
};

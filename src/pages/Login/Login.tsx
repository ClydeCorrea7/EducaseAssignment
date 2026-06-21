import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputField } from '../../components/InputField/InputField';
import { Button } from '../../components/Button/Button';
import styles from './Login.module.css';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to /account on submit
    navigate('/account');
  };

  return (
    <div className={`${styles.container} page-transition`}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.topSection}>
          <h1 className={styles.heading}>
            Signin to your<br />PopX account
          </h1>
          <p className={styles.subtitle}>
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>

          <div className={styles.inputGroup}>
            <InputField
              label="Email Address"
              required
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <InputField
              label="Password"
              required
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
        </div>

        <div className={styles.bottomSection}>
          <Button
            type="submit"
            backgroundColor="var(--border)"
            textColor="var(--white)"
          >
            Login
          </Button>
        </div>
      </form>
    </div>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../components/Button/Button';
import styles from './Welcome.module.css';

export const Welcome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} page-transition`}>
      <div className={styles.content}>
        <div className={styles.textGroup}>
          <h1 className={styles.heading}>Welcome to PopX</h1>
          <p className={styles.subtitle}>
            Lorem ipsum dolor sit amet,<br />
            consectetur adipiscing elit,
          </p>
        </div>
        <div className={styles.buttonGroup}>
          <Button
            backgroundColor="var(--purple)"
            textColor="var(--white)"
            onClick={() => navigate('/register')}
          >
            Create Account
          </Button>
          <Button
            backgroundColor="var(--light-purple)"
            textColor="var(--dark)"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

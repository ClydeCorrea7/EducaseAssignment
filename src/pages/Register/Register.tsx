import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputField } from '../../components/InputField/InputField';
import { Radio } from '../../components/Radio/Radio';
import { Button } from '../../components/Button/Button';
import styles from './Register.module.css';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [isAgency, setIsAgency] = useState<string>('no');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application we would validate and save, here we just navigate to /account
    navigate('/account');
  };

  return (
    <div className={`${styles.container} page-transition`}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.topSection}>
          <h1 className={styles.heading}>
            Create your<br />PopX account
          </h1>

          <div className={styles.inputGroup}>
            <InputField
              label="Full Name"
              required
              id="fullName"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <InputField
              label="Phone number"
              required
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <InputField
              label="Email address"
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
            <InputField
              label="Company name"
              id="companyName"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </div>

          <div className={styles.agencySection}>
            <p className={styles.agencyLabel}>
              Are you an Agency?<span className={styles.asterisk}>*</span>
            </p>
            <div className={styles.radioGroup}>
              <Radio
                label="Yes"
                name="agency"
                checked={isAgency === 'yes'}
                onChange={() => setIsAgency('yes')}
              />
              <Radio
                label="No"
                name="agency"
                checked={isAgency === 'no'}
                onChange={() => setIsAgency('no')}
              />
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <Button
            type="submit"
            backgroundColor="var(--purple)"
            textColor="var(--white)"
          >
            Create Account
          </Button>
        </div>
      </form>
    </div>
  );
};

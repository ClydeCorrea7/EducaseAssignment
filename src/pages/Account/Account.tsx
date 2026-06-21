import React from 'react';
import { useNavigate } from 'react-router-dom';
import avatarImg from '../../assets/avatar.svg';
import { Button } from '../../components/Button/Button';
import styles from './Account.module.css';

export const Account: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={`${styles.container} page-transition`}>
      {/* Top Header */}
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>Account Settings</h1>
      </header>

      {/* Main Body */}
      <main className={styles.body}>
        {/* Profile Card */}
        <div className={styles.profileCard}>
          <div className={styles.avatarWrapper}>
            <img src={avatarImg} alt="Marry Doe" className={styles.avatar} />
            <div className={styles.cameraBadge}>
              <svg
                width="11"
                height="10"
                viewBox="0 0 14 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12.8333 10.5H1.16667C0.845 10.5 0.583333 10.2383 0.583333 9.91667V3.5C0.583333 3.17833 0.845 2.91667 1.16667 2.91667H3.5L4.55 1.34167C4.69583 1.12583 4.94083 1 5.20333 1H8.79667C9.05917 1 9.30417 1.12583 9.45 1.34167L10.5 2.91667H12.8333C13.155 2.91667 13.4167 3.17833 13.4167 3.5V9.91667C13.4167 10.2383 13.155 10.5 12.8333 10.5Z"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 8.16667C8.19662 8.16667 9.16667 7.19662 9.16667 6C9.16667 4.80338 8.19662 3.83333 7 3.83333C5.80338 3.83333 4.83333 4.80338 4.83333 6C4.83333 7.19662 5.80338 8.16667 7 8.16667Z"
                  stroke="white"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <div className={styles.profileInfo}>
            <h2 className={styles.profileName}>Marry Doe</h2>
            <p className={styles.profileEmail}>Marry@Gmail.Com</p>
          </div>
        </div>

        {/* Description Text */}
        <p className={styles.description}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor Invidunt Ut
          Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>

        {/* Separator */}
        <div className={styles.separator} />

        {/* Interactive Logout / Navigation Option for testing */}
        <div className={styles.navBack}>
          <Button
            backgroundColor="var(--light-purple)"
            textColor="var(--dark)"
            onClick={() => navigate('/')}
          >
            Logout / Back to Welcome
          </Button>
        </div>
      </main>
    </div>
  );
};

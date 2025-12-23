import React from 'react';
import styles from './Header.module.css';

const Header: React.FC = () => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>Дополнительные услуги</h1>
      <p className={styles.subtitle}>Выберите дополнительные услуги для вашего путешествия</p>
    </header>
  );
};

export default Header;
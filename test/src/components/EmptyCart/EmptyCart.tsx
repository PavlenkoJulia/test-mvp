import React from 'react';
import styles from './EmptyCart.module.css';

const EmptyCart: React.FC = () => {
    return (
        <div className={styles.emptyCart}>
            <p>Вы еще не выбрали услуги</p>
            <p>Добавьте услуги из списка</p>
        </div>
    );
};

export default EmptyCart;
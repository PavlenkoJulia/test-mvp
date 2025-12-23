import React from 'react';
import type { SelectedService, RemoveServiceHandler, RemoveAllServiceHandler } from '../../types';
import styles from './SelectedServiceItem.module.css';

interface SelectedServiceItemProps {
    service: SelectedService;
    onRemove: RemoveServiceHandler;
    onRemoveAll: RemoveAllServiceHandler;
}

const SelectedServiceItem: React.FC<SelectedServiceItemProps> = ({
    service,
    onRemoveAll
}) => {
    return (
        <div className={styles.item}>
            <div className={styles.info}>
                <span className={styles.name}>{service.name}</span>
                <span className={styles.quantity}>×{service.quantity}</span>
            </div>
            <div className={styles.controls}>
                <span className={styles.price}>
                    {service.price * service.quantity} ₽
                </span>
                <div className={styles.buttons}>
                    <button
                        className={styles.removeButton}
                        onClick={() => onRemoveAll(service.id)}
                        aria-label="Удалить услугу"
                    >
                        ×
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SelectedServiceItem;
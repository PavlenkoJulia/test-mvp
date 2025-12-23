import React from 'react';
import type { Service, AddServiceHandler } from '../../types';
import styles from './ServiceCard.module.css';

interface ServiceCardProps {
  service: Service;
  onAdd: AddServiceHandler;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onAdd }) => {
    return (
        <div className={styles.card}>
            <div className={styles.info}>
                <h3 className={styles.name}>{service.name}</h3>
                    {service.description && (
                        <p className={styles.description}>{service.description}</p>
                    )}
                <div className={styles.price}>{service.price} ₽</div>
            </div>
            <button
                className={styles.addButton}
                onClick={() => onAdd(service)}
                aria-label={`Добавить ${service.name}`}
            >
                Добавить
            </button>
        </div>
    );
};

export default ServiceCard;
import React from 'react';
import type { Service, AddServiceHandler } from '../../types';
import ServiceCard from '../ServiceCard/ServiceCard';
import styles from './ServicesList.module.css';

interface ServicesListProps {
    services: Service[];
    onAddService: AddServiceHandler;
}

const ServicesList: React.FC<ServicesListProps> = ({ services, onAddService }) => {
    return (
        <section className={styles.section}>
            <h2 className={styles.title}>Доступные услуги</h2>
            <div className={styles.grid}>
                {services.map(service => (
                    <ServiceCard
                        key={service.id}
                        service={service}
                        onAdd={onAddService}
                    />
                ))}
            </div>
        </section>
    );
};

export default ServicesList;
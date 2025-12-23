import React from 'react';
import type { SelectedService, RemoveServiceHandler, RemoveAllServiceHandler } from '../../types';
import SelectedServiceItem from '../SelectedServiceItem/SelectedServiceItem';
import EmptyCart from '../EmptyCart/EmptyCart';
import styles from './OrderSummary.module.css';

interface OrderSummaryProps {
    selectedServices: SelectedService[];
    total: number;
    onRemoveService: RemoveServiceHandler;
    onRemoveAllService: RemoveAllServiceHandler;
    onCheckout: () => void;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
    selectedServices,
    total,
    onRemoveService,
    onRemoveAllService,
    onCheckout,
}) => {
    return (
        <aside className={styles.summary}>
            <h2 className={styles.title}>Ваш заказ</h2>
            
            {selectedServices.length === 0 ? (
                <EmptyCart />
            ) : (
                <>
                <div className={styles.servicesList}>
                    {selectedServices.map(service => (
                        <SelectedServiceItem
                            key={service.id}
                            service={service}
                            onRemove={onRemoveService}
                            onRemoveAll={onRemoveAllService}
                        />
                    ))}
                </div>
                
                <div className={styles.totalSection}>
                    <div className={styles.totalRow}>
                        <span>Итого:</span>
                        <span className={styles.totalPrice}>{total} ₽</span>
                    </div>
                    
                    <button
                        className={styles.checkoutButton}
                        onClick={onCheckout}
                    >
                        Оформить заказ
                    </button>
                </div>
                </>
            )}
        </aside>
    );
};

export default OrderSummary;
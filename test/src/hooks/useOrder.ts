import { useState } from 'react';
import type { Service, SelectedService } from '../types';

export const useOrder = () => {
    const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);

    const handleAddService = (service: Service) => {
        setSelectedServices(prev => {
        const existingService = prev.find(item => item.id === service.id);
        
        if (existingService) {
            return prev.map(item =>
            item.id === service.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            );
        } else {
            return [...prev, { ...service, quantity: 1 }];
        }
        });
    };

    const handleRemoveService = (id: number) => {
        setSelectedServices(prev =>
        prev.map(item =>
            item.id === id && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ).filter(item => item.quantity > 0)
        );
    };

    const handleRemoveAllService = (id: number) => {
        setSelectedServices(prev => prev.filter(item => item.id !== id));
    };

    const calculateTotal = () => {
        return selectedServices.reduce((total, service) => {
        return total + (service.price * service.quantity);
        }, 0);
    };

    const handleCheckout = () => {
        alert(`Заказ оформлен! Общая сумма: ${calculateTotal()} ₽`);
    };

    return {
        selectedServices,
        handleAddService,
        handleRemoveService,
        handleRemoveAllService,
        calculateTotal,
        handleCheckout,
    };
};
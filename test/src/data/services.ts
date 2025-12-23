import type { Service } from '../types';

export const mockServices: Service[] = [
    { 
        id: 1, 
        name: 'Повышенная комфортность', 
        price: 2500, 
        description: 'Дополнительное пространство для ног' 
    },
    { 
        id: 2, 
        name: 'Премиум-питание', 
        price: 1200, 
        description: 'Расширенное меню от шеф-повара' 
    },
    { 
        id: 3, 
        name: 'Дополнительный багаж', 
        price: 1800, 
        description: '+10 кг к норме провоза багажа' 
    },
    {
        id: 4, 
        name: 'Приоритетная посадка', 
        price: 600, 
        description: 'Выход на посадку в первой группе' 
    },
    { 
        id: 5, 
        name: 'Страхование путешествия', 
        price: 2100, 
        description: 'Полное страхование на время поездки' 
    },
    { 
        id: 6, 
        name: 'Комната отдыха', 
        price: 3500, 
        description: 'Доступ в бизнес-зал аэропорта' 
    },
];
import React from 'react';
import { mockServices } from './data/services';
import { useOrder } from './hooks/useOrder';
import Header from './components/Header/Header';
import ServicesList from './components/ServicesList/ServicesList';
import OrderSummary from './components/OrderSummary/OrderSummary';
import './App.css';

const App: React.FC = () => {
  const {
    selectedServices,
    handleAddService,
    handleRemoveService,
    handleRemoveAllService,
    calculateTotal,
    handleCheckout,
  } = useOrder();

  return (
    <div className="app">
      <Header />
      
      <div className="main-content">
        <ServicesList
          services={mockServices}
          onAddService={handleAddService}
        />
        
        <OrderSummary
          selectedServices={selectedServices}
          total={calculateTotal()}
          onRemoveService={handleRemoveService}
          onRemoveAllService={handleRemoveAllService}
          onCheckout={handleCheckout}
        />
      </div>
    </div>
  );
};

export default App;
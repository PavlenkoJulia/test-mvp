export interface Service {
  id: number;
  name: string;
  price: number;
  description?: string;
}

export interface SelectedService extends Service {
  quantity: number;
}

export type AddServiceHandler = (service: Service) => void;
export type RemoveServiceHandler = (id: number) => void;
export type RemoveAllServiceHandler = (id: number) => void;
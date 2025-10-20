import { WebshopOrder } from '../components/model/WebshopOrder';
import { WSORderInDTO } from '../components/model/WSOrderInDTO';
import { wsOrderApi } from './myaxios';

export const getAllWSOrders: () => Promise<WebshopOrder[]> = async () => {
  try {
    const response = await wsOrderApi.get('');

    const orders = response.data;

    return orders;
  } catch {
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

export const getWSOrderById: (id: string) => Promise<WebshopOrder> = async (id: string) => {
  try {
    const response = await wsOrderApi.get(`/${id}`);

    const order = response.data as WebshopOrder;

    return order;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.response.data) {
      const errorMessage = err.response.data[0];
      throw new Error(errorMessage);
    }
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

export const addOrder = async (formData: WSORderInDTO): Promise<string> => {
  try {
    const orders = await wsOrderApi.post('', formData);
    return orders.data[orders.data.length - 1].id;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.response.data) {
      const errorMessage = err.response.data[0];
      throw new Error(errorMessage);
    }
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

export const updateOrder = async (formData: WSORderInDTO) => {
  try {
    await wsOrderApi.put(`/${formData.id}`, formData);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.response.data) {
      const errorMessage = err.response.data[0];
      throw new Error(errorMessage);
    }
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

export const removeOrder = async (id: number) => {
  try {
    await wsOrderApi.delete(`/${id}`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.response.data) {
      const errorMessage = err.response.data[0];
      throw new Error(errorMessage);
    }
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

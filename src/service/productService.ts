import { Product } from '../components/model/Product';
import { wsOrderApi } from './myaxios';

export const getProductsFromWSOrder: (id: string) => Promise<Product[]> = async (id: string) => {
  try {
    const response = await wsOrderApi.get(`/${id}/products`);

    const products = response.data;

    return products;
  } catch {
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

export const addProductToOrder = async (id: number, formData: Product): Promise<string> => {
  try {
    const products = await wsOrderApi.post(`/${id}/products`, formData);
    return products.data[products.data.length - 1].id;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.response.data) {
      const errorMessage = err.response.data[0];
      throw new Error(errorMessage);
    }
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

export const removeProductFromOrder = async (orderId: string, productId: number) => {
  try {
    await wsOrderApi.delete(`/${orderId}/products/${productId}`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    if (err.response.data) {
      const errorMessage = err.response.data[0];
      throw new Error(errorMessage);
    }
    throw new Error('An unexpected error occurred. Please try again.');
  }
};

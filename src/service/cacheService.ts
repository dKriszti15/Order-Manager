import { QueryClient, useQuery } from '@tanstack/react-query';
import { WebshopOrder } from '../components/model/WebshopOrder';
import { getAllWSOrders, getWSOrderById } from './webshoporderService';
import { Product } from '../components/model/Product';
import { getProductsFromWSOrder } from './productService';
import { getFromCache, saveToCache } from './indexedDb';

export const queryWSOrder = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 10000,
      refetchInterval: 30000,
    },
  },
});

export function useWebshopOrders() {
  return useQuery<WebshopOrder[], Error>({
    queryKey: ['webshopOrders'],
    queryFn: async () => {
      const cachedOrders = await getFromCache('webshopOrders');
      if (cachedOrders) {
        console.log('Loaded orders from cache.');
        return cachedOrders;
      }
      console.log('Loaded orders.');
      const data = await getAllWSOrders();
      await saveToCache('webshopOrders', data);
      return data;
    },
  });
}

export function useWebshopOrder(id: string) {
  return useQuery<WebshopOrder, Error>({
    queryKey: ['webshopOrder', id],
    queryFn: async () => {
      const cachedOrder = await getFromCache(`webshopOrder-${id}`);
      if (cachedOrder) {
        console.log('Loaded order from cache.');
        return cachedOrder;
      }
      console.log('Loaded order.');
      const data = await getWSOrderById(id);
      await saveToCache(`webshopOrder-${id}`, data);
      return data;
    },
  });
}

export function useWebshopOrderProducts(id: string) {
  return useQuery<Product[], Error>({
    queryKey: ['productsForOrder', id],
    queryFn: async () => {
      const cachedProducts = await getFromCache(`productsForOrder-${id}`);
      if (cachedProducts) {
        console.log('Loaded products from cache:', cachedProducts);
        return cachedProducts;
      }
      console.log('Fetching products from server...');
      const data = await getProductsFromWSOrder(id);
      await saveToCache(`productsForOrder-${id}`, data);
      console.log('Saved fetched products to cache:', data);
      return data;
    },
  });
}

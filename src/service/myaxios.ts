import axios from 'axios';

export const wsOrderApi = axios.create({
  baseURL: 'http://localhost:8080/webshopOrders',
  headers: {
    'Content-Type': 'application/json',
  },
});

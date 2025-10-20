import { useNavigate } from 'react-router-dom';
import { Box, TextField, Button, Alert } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Product } from './model/Product';
import { addProductToOrder } from '../service/productService';
import { getFromCache, saveToCache } from '../service/indexedDb';
import { queryWSOrder, useWebshopOrderProducts } from '../service/cacheService';

interface ProductFormProps {
  orderId: number;
}

export default function ProductForm({ orderId }: ProductFormProps) {
  const [formData, setFormData] = useState<Product>({
    name: '',
    price: 0,
    stock: true,
    orderId,
  });
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { refetch } = useWebshopOrderProducts(orderId.toString());

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || formData.price <= 0) {
      setError('Product name and price are required.');
      return;
    }
    setError(null);

    try {
      formData.orderId = orderId;

      const newProduct = await addProductToOrder(orderId, formData);

      const existingProducts = await getFromCache(`productsForOrder-${orderId}`);

      const updatedProducts = existingProducts
        ? [...existingProducts, { id: newProduct, name: formData.name, price: formData.price, stock: formData.stock }]
        : [{ id: newProduct, name: formData.name, price: formData.price, stock: formData.stock }];

      await saveToCache(`productsForOrder-${orderId}`, updatedProducts);

      queryWSOrder.setQueryData(['productsForOrder', orderId], (oldProducts: Product[] | undefined) => {
        return oldProducts ? [...oldProducts, newProduct] : [newProduct];
      });

      refetch();

      navigate(`/webshopOrders/${orderId}`);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    }
  };

  return (
    <>
      <Box component="form" onSubmit={handleSubmit} style={{ maxWidth: 400, margin: 'auto', padding: 16 }}>
        {error && (
          <Alert sx={{ marginBottom: 5 }} severity="error">
            {error}
          </Alert>
        )}

        <div style={{ marginBottom: 16 }}>
          <TextField
            label={`${t('productName')}`}
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <TextField
            label={`${t('price')}`}
            name="price"
            value={formData.price}
            type="number"
            onChange={handleChange}
            fullWidth
            required
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <TextField
            label={`${t('stock')}`}
            name="stock"
            type="text"
            value={formData.stock ? t('true') : t('false')}
            fullWidth
            disabled
          />
        </div>
        <Button type="submit" variant="contained" color="primary" fullWidth>
          {t('submit')}
        </Button>
      </Box>
    </>
  );
}

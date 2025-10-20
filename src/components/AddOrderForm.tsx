import { Alert, Box, Button, TextField } from '@mui/material';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { WSORderInDTO } from './model/WSOrderInDTO';
import { addOrder, updateOrder } from '../service/webshoporderService';
import { deleteFromCache, getFromCache, saveToCache } from '../service/indexedDb';
import { queryWSOrder, useWebshopOrders } from '../service/cacheService';

interface AddOrderFormProps {
  initialData?: WSORderInDTO;
}

function AddOrderForm({ initialData = undefined }: AddOrderFormProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<WSORderInDTO>({
    customerName: '',
    address: '',
    amountPaid: '',
    status: '',
  });
  const [error, setError] = useState<string | null>(null);
  let { id } = useParams();
  const { t } = useTranslation();
  const { refetch } = useWebshopOrders();

  useEffect(() => {
    if (initialData) {
      setFormData({
        customerName: initialData.customerName,
        address: initialData.address,
        amountPaid: initialData.amountPaid,
        status: initialData.status,
      });
    }
  }, [initialData]);

  const handleChange = (e: { target: { name: string; value: string } }) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    setError(null);

    try {
      if (!initialData) {
        id = await addOrder(formData);
      } else {
        formData.id = id;
        await updateOrder(formData);
      }

      let existingOrders = await getFromCache('webshopOrders');

      const numericId = Number(id);

      existingOrders = existingOrders?.filter((order: WSORderInDTO) => order.id !== numericId);

      const newOrder: WSORderInDTO = {
        id: numericId,
        customerName: formData.customerName,
        address: formData.address,
        amountPaid: formData.amountPaid,
        status: formData.status,
      };

      const updatedOrders = existingOrders ? [...existingOrders, newOrder] : [newOrder];

      await deleteFromCache('webshopOrders');

      await deleteFromCache(`webshopOrders-${id}`);

      queryWSOrder.setQueryData(['webshopOrders'], updatedOrders);
      queryWSOrder.setQueryData(['webshopOrder', id], newOrder);

      await saveToCache(`webshopOrder-${id}`, newOrder);
      await saveToCache('webshopOrders', updatedOrders);

      refetch();

      navigate(`/webshopOrders/${id}`);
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
            label={`${t('customerName')}`}
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            fullWidth
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <TextField label="Address" name="address" value={formData.address} onChange={handleChange} fullWidth />
        </div>
        <div style={{ marginBottom: 16 }}>
          <TextField
            label={`${t('amountPaid')}`}
            name="amountPaid"
            value={formData.amountPaid}
            type="number"
            onChange={handleChange}
            fullWidth
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <TextField label={`${t('status')}`} name="status" value={formData.status} onChange={handleChange} fullWidth />
        </div>
        <Button type="submit" variant="contained" color="primary" fullWidth>
          {t('submit')}
        </Button>
      </Box>
    </>
  );
}

export default AddOrderForm;

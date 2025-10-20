import { useEffect, useState } from 'react';
import { CircularProgress, Paper } from '@mui/material';
import { useParams } from 'react-router-dom';
import AddOrderForm from '../components/AddOrderForm';
import { getWSOrderById } from '../service/webshoporderService';
import { WebshopOrder } from '../components/model/WebshopOrder';

function AddOrEditOrderPage() {
  const { id } = useParams();
  const [initialData, setInitialData] = useState<WebshopOrder | null>(null);

  useEffect(() => {
    if (id) {
      getWSOrderById(id).then((data) => {
        setInitialData(data);
      });
    }
  }, [id]);

  if (id) {
    return (
      <>
        {initialData ? (
          <Paper>
            <AddOrderForm initialData={initialData} />
          </Paper>
        ) : (
          <CircularProgress />
        )}
      </>
    );
  }
  return (
    <Paper>
      <AddOrderForm />
    </Paper>
  );
}

export default AddOrEditOrderPage;

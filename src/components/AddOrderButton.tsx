import { Button } from '@mui/material';
import { t } from 'i18next';
import { Link } from 'react-router-dom';

function AddOrderButton() {
  return (
    <>
      <Button variant="contained" sx={{ margin: 5 }}>
        <Link to="/webshopOrders/add" style={{ color: 'inherit' }}>
          {t('addOrder')}
        </Link>
      </Button>
    </>
  );
}

export default AddOrderButton;

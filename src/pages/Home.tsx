import { Button, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

function Home() {
  const { t } = useTranslation();
  return (
    <>
      <Typography variant="h1">{t('homepage')}</Typography>
      <Button variant="contained">
        <Link to="/webshopOrders" style={{ color: 'white' }}>
          {t('seeOrders')}
        </Link>
      </Button>
    </>
  );
}

export default Home;

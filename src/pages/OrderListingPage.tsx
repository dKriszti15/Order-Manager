import { useEffect } from 'react';
import { Button, Card, CardContent, CircularProgress, Grid, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { styled } from '@mui/system';
import { useWebshopOrders } from '../service/cacheService';
import useRefetch from '../context/useRefetch';
import AddOrderButton from '../components/AddOrderButton';

const HoverableCard = styled(Card)({
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'scale(1.05)',
    boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.2)',
  },
});

function OrderListingPage() {
  const { data: orders, isError, isLoading, refetch } = useWebshopOrders();
  const { setRefetchFn } = useRefetch();
  const { t } = useTranslation();

  useEffect(() => {
    setRefetchFn(() => refetch);
  }, [refetch, setRefetchFn]);

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError) {
    return <p>{t('failedToLoadOrders')}</p>;
  }

  if (!orders || orders.length === 0) {
    return (
      <>
        <AddOrderButton />
        <p>{t('noOrders')}</p>
      </>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4">{t('currentOrders')}</Typography>
      <AddOrderButton />
      <Grid container spacing={3}>
        {orders.map((order) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={order.id}>
            <HoverableCard>
              <CardContent>
                <Typography variant="h6">
                  {t('id')}: {order.id}
                </Typography>
                <Typography variant="body1">
                  <strong>{t('address')}:</strong> {order.address}
                </Typography>
                <Typography variant="body1">
                  <strong>{t('status')}:</strong> {t(`${order.status}`)}
                </Typography>
                <Button>
                  <Link to={`/webshopOrders/${order.id}`}>{t('details')}</Link>
                </Button>
              </CardContent>
            </HoverableCard>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

export default OrderListingPage;

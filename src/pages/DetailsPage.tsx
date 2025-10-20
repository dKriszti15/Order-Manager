import { Link, useNavigate, useParams } from 'react-router-dom';
import { Button, Card, CardContent, CircularProgress, Typography } from '@mui/material';
import ModeEditIcon from '@mui/icons-material/ModeEdit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useTranslation } from 'react-i18next';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { queryWSOrder, useWebshopOrder, useWebshopOrders } from '../service/cacheService';
import { removeOrder } from '../service/webshoporderService';
import keycloak from '../utils/keycloak';
import ProductList from '../components/ProductList';
import { deleteFromCache, saveToCache } from '../service/indexedDb';

function DetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: order, isError, isLoading } = useWebshopOrder(id ?? '');
  const { data: orders, refetch } = useWebshopOrders();
  const { t } = useTranslation();

  if (!id) {
    return <p>{t('failedToLoadOrders')}</p>;
  }

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError) {
    return <p>{t('failedToLoadOrders')}</p>;
  }

  if (!order) {
    return <Typography variant="h6">{t('noOrders')}</Typography>;
  }

  const handleRemove = async (orderId: number) => {
    await removeOrder(orderId);

    await deleteFromCache(`webshopOrder-${orderId}`);

    const remainingOrders = orders?.filter((orderr) => orderr.id !== orderId);

    await saveToCache('webshopOrders', remainingOrders);

    queryWSOrder.invalidateQueries({ queryKey: ['webshopOrder', orderId] });
    queryWSOrder.setQueryData(['webshopOrders'], remainingOrders);

    refetch();

    navigate('/webshopOrders');
  };

  return (
    <>
      <Card>
        <CardContent>
          <Typography variant="h6">
            {t('id')}: {order.id}
          </Typography>
          <Typography variant="body1">
            <strong>{t('orderDate')}:</strong> {order.orderDate}
          </Typography>
          <Typography variant="body1">
            <strong>{t('customerName')}:</strong> {order.customerName}
          </Typography>
          <Typography variant="body1">
            <strong>{t('address')}:</strong> {order.address}
          </Typography>
          <Typography variant="body1">
            <strong>{t('amountPaid')}:</strong> ${order.amountPaid}
          </Typography>
          <Typography variant="body1">
            <strong>{t('status')}:</strong> {t(`${order.status}`)}
          </Typography>
          {keycloak.tokenParsed?.realm_access?.roles.includes('admin') && (
            <>
              <Button>
                <Link to={`/webshopOrders/update/${order.id}`}>
                  <ModeEditIcon />
                </Link>
              </Button>
              <Button onClick={() => handleRemove(order.id)}>
                <DeleteIcon />
              </Button>
              <Button>
                <Link to={`/webshopOrders/${order.id}/products`}>
                  <AddIcon />
                </Link>
              </Button>
            </>
          )}

          <Button>
            <Link to="/webshopOrders">
              <ArrowBackIcon />
            </Link>
          </Button>
        </CardContent>
      </Card>
      <Typography variant="h4">{t('products')}</Typography>

      <ProductList orderId={`${order.id}`} />
    </>
  );
}

export default DetailsPage;

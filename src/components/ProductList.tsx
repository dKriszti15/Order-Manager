import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import { useKeycloak } from '@react-keycloak/web';
import { Button, Card, CardContent, CircularProgress, Grid, Typography } from '@mui/material';
import useRefetch from '../context/useRefetch';
import { queryWSOrder, useWebshopOrderProducts } from '../service/cacheService';
import { removeProductFromOrder } from '../service/productService';
import { deleteFromCache } from '../service/indexedDb';

interface ProductListProps {
  orderId: string;
}

function ProductList({ orderId }: ProductListProps) {
  const { t } = useTranslation();
  const { data: products, isError, isLoading, refetch } = useWebshopOrderProducts(orderId);
  const { setRefetchFn } = useRefetch();
  const { keycloak } = useKeycloak();

  useEffect(() => {
    setRefetchFn(() => refetch);
  }, [setRefetchFn]);

  if (isLoading) {
    return <CircularProgress />;
  }

  if (isError) {
    return <p>{t('failedToLoadProducts')}</p>;
  }

  if (!products || products.length === 0) {
    return <p>{t('noProducts')}</p>;
  }

  const handleRemove = async (productId: number) => {
    try {
      const updatedProducts = products?.filter((product) => product.id !== productId);
      queryWSOrder.setQueryData(['productsForOrder', orderId], updatedProducts);

      await removeProductFromOrder(orderId, productId);
      await deleteFromCache(`productsForOrder-${orderId}`);

      refetch();
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  };

  return (
    <>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card sx={{ width: 300, height: 250 }}>
              <CardContent>
                <Typography variant="h6">
                  {t('id')}: {product.id}
                </Typography>
                <Typography variant="body1">
                  <strong>{t('productName')}:</strong> {product.name}
                </Typography>
                <Typography variant="body1">
                  <strong>{t('price')}:</strong> {product.price}
                </Typography>
                <Typography variant="body1">
                  <strong>{t('stock')}:</strong> {t(`${product.stock}`)}
                </Typography>
              </CardContent>
              {keycloak.tokenParsed?.realm_access?.roles.includes('admin') && (
                <Button onClick={() => handleRemove(product.id as number)}>
                  <DeleteIcon />
                </Button>
              )}
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
}

export default ProductList;

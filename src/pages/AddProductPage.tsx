import { useParams } from 'react-router-dom';
import AddProductForm from '../components/AddProductForm';

function AddProductPage() {
  const { orderId } = useParams();

  return <AddProductForm orderId={Number(orderId)} />;
}

export default AddProductPage;

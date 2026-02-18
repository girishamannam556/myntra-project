import { useParams, useNavigate } from 'react-router-dom';
import productsList from '../ProductList/ProductList';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = productsList.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div>
      <h2>Product Details</h2>
      <p>Category: {product.category}</p>
      <p>Price: ₹{product.price}</p>
      <p>Size: {product.Size}</p>
      <p>Color: {product.color}</p>

      <button onClick={() => navigate('/products')}>
        Back to Products
      </button>
    </div>
  );
}

export default ProductDetails;

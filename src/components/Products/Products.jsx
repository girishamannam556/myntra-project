import './Products.css';
import { Link } from 'react-router-dom';
import productsList from '../ProductList/ProductList';
function Products() {
    
    return (
    <div className="products-container">
      <h2>Products Page</h2>

      {productsList.map((product) => (
        <div key={product.id}>
          <Link to={`/product/${product.id}`}>
            {product.category}
          </Link>
        </div>
      ))}
    </div>
  );
}
export default Products 
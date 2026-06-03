import { Button, Card, Col } from "react-bootstrap"
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../redux/cartSlice";

function ProductCard({product}) {

  const dispatch = useDispatch();


  const handleAddToCart = ()=>{
    // count++;
    dispatch(addToCart(product))
    // console.log("count------------>", count);
    
  }

  return (
    <Col md={3}>
    <Card >
      <Link to={`/product/${product.id}`}>
        <Card.Img variant="top"  className="w-100" src={product?.productPhoto ?? null} />
      </Link>
      <Card.Body>
        <Card.Title>
            {product?.productName}
        </Card.Title>
        <Card.Text>
          {product?.productDescription}
        </Card.Text>
        <Button variant="primary" onClick={handleAddToCart}>Add To Cart</Button>
      </Card.Body>
    </Card>
    </Col>
  )
}

export default ProductCard
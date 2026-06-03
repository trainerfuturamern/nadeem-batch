import { Col, Container, Row } from "react-bootstrap"
import ProductCard from "../components/ProductCard"
import { useSelector } from "react-redux"

const Home = ()=>{    

    const {products} = useSelector((state) => state.cartState);

    return(
        <Container className="mt-4">
            <Row>
                {products.map((product, index)=>(
                    <ProductCard key={index} product={product}  />
                ))}
                
            </Row>
        </Container>
    )
}

export default Home;
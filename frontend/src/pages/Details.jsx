import React from 'react'
import { Col, Container, Image, ListGroup, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const Details = () => {

    const { id } = useParams(); //params  {id:2}
    const {products} = useSelector((state) => state.cartState);

    const product = products.find((pr) => pr.id === Number(id));


    return (
        <Container className='mt-4'>
            <Row>
                <Col md={5}>
                    <Image className='img-fluid' src={product?.productPhoto ?? null} alt={product?.productName ?? ''} />
                </Col>
                <Col md={7}>
                    <ListGroup variant="flush">
                        <ListGroup.Item>
                            <h4>
                                {product?.productName ?? ''}
                            </h4>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            <h5>
                                ₹{product?.productPrice ?? 0}
                            </h5>
                        </ListGroup.Item>
                        <ListGroup.Item>
                            {product?.productDescription ?? ''}
                        </ListGroup.Item>
                    </ListGroup>
                </Col>
            </Row>
        </Container>
    )
}

export default Details
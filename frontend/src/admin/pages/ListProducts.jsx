import React, { useState } from 'react'
import { Button, Col, Container, Image, Modal, Row, Table } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import "./ListProducts.css";
import { FaEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { deleteProduct } from '../../redux/cartSlice';
import { toast } from 'react-toastify';

const ListProducts = () => {

    const dispatch = useDispatch();
    const [show, setShow] = useState(false);
    const [deleteProductId, setDeleteProductId] = useState(null);


    const { products } = useSelector((satate) => satate.cartState);

    const handleClose = () => {
        setShow(false);
        setDeleteProductId(null);
    }

    const handleShow = (productId) => {
        setDeleteProductId(productId);
        setShow(true);
    }

    const handleProductDelete = () => {
        dispatch(deleteProduct(deleteProductId));
        setShow(false);
        setDeleteProductId(null);
        toast.success("Product deleted!");
    }

    return (
        <Container className='mt-4'>
            <Row>
                <Col>
                    <h4>List Products</h4>
                </Col>
            </Row>
            <Row>
                <Col>
                    {products.length > 0 ? (
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>product Photo</th>
                                    <th>Product Name</th>
                                    <th>Product Price</th>
                                    <th>Edit</th>
                                    <th>Delete </th>

                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product, i) => (
                                    <tr key={i}>
                                        <td> {i + 1}</td>
                                        <td>
                                            <Image className='product-img' src={product.productPhoto} />
                                        </td>
                                        <td>
                                            {product?.productName}
                                        </td>
                                        <td>
                                            {product.productPrice}
                                        </td>
                                        <td>
                                            <Link to={`/admin/edit-product/${product.id}`} >
                                                <FaEdit size={20} />
                                            </Link>
                                        </td>
                                        <td>
                                            <button onClick={()=>handleShow(product.id)}>
                                                <MdDelete size={20} />
                                            </button>


                                        </td>
                                    </tr>
                                ))}


                            </tbody>
                        </Table>
                    ) : (
                        <h4>Products not found</h4>
                    )}

                </Col>
            </Row>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Delete product</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you sure you want to delete this product?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="danger" onClick={handleProductDelete}>
                        Delete
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    )
}

export default ListProducts
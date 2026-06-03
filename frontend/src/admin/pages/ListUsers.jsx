import React, { useState } from 'react'
import { Button, Col, Container, Form, Image, Modal, Row, Table } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import "./ListProducts.css";
import { FaEdit } from 'react-icons/fa';
import { MdDelete } from 'react-icons/md';
import { Link } from 'react-router-dom';
import { deleteProduct } from '../../redux/cartSlice';
import { toast } from 'react-toastify';
import { changeUserRole } from '../../redux/authSlice';

const ListUsers = () => {

    const dispatch = useDispatch();
    const [show, setShow] = useState(false);
    const [deleteProductId, setDeleteProductId] = useState(null);


    const { users } = useSelector((satate) => satate.authState);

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

    const handleRoleChange = (e, userId) => {
        const userData = { id: userId, role: e.target.value }
        dispatch(changeUserRole(userData));

    }

    const handleStatusChange = ()=>{

    }

    return (
        <Container className='mt-4'>
            <Row>
                <Col>
                    <h4>List Users</h4>
                </Col>
            </Row>
            <Row>
                <Col>
                    {users.length > 0 ? (
                        <Table striped bordered hover>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Fullname</th>
                                    <th>Email</th>
                                    <th>Status</th>
                                    <th>Role</th>
                                    <th>Edit</th>
                                    <th>Delete </th>

                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user, i) => (
                                    <tr key={i}>
                                        <td> {i + 1}</td>
                                        <td>
                                            {user?.fullName}
                                        </td>
                                        <td>
                                            {user?.email}
                                        </td>
                                        <td>
                                            <Form.Check // prettier-ignore
                                                type="switch"
                                                id="custom-switch"
                                                label={user?.status ? "Active" : "Inactive"}
                                                defaultChecked={user?.status ?? false}
                                                onChange={handleStatusChange}
                                            />
                                        </td>
                                        <td>

                                            <Form.Select
                                                defaultValue={user?.role}
                                                onChange={(event) => handleRoleChange(event, user.id)}
                                            >
                                                <option value={"admin"}>Admin</option>
                                                <option value={"seller"}>Seller</option>
                                                <option value={"user"}>User</option>
                                            </Form.Select>

                                        </td>
                                        <td>
                                            <Link to={`/admin/edit-product/${user.id}`} >
                                                <FaEdit size={20} />
                                            </Link>
                                        </td>
                                        <td>
                                            <button onClick={() => handleShow(user.id)}>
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

export default ListUsers
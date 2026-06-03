import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { Link, useNavigate, useParams, } from 'react-router-dom';
import * as formik from 'formik';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import {toast} from "react-toastify";
import { addProduct, editProduct } from '../../redux/cartSlice';


function EditProduct() {

    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const {id} = useParams();
    const {products} = useSelector((state) => state.cartState);
    const product = products.find((pr) => pr.id === Number(id));    

    const schema = yup.object().shape({
        productName: yup.string().required("Please enter product name"),
        productPrice: yup.number("Product price should be a number").required("Please enter price"),
        productDescription: yup.string().required("Please enter description"),
        productPhoto: yup.string().required("Please add photo"),

    });

    const handleEditProduct = (values) => { // values = { fullName:"", email:"", password:''}
       
      
       
        values.id = Number(id);
        dispatch(editProduct(values));
        
        
        toast.success("Product added successfully!");
        navigate("/");

    }

    return (
        <Container className='mt-3'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>
                            <h4>Edit Product</h4>
                        </Col>
                    </Row>
                    {product && (
                           <Row className='mb-3'>
                        <Formik
                            validationSchema={schema}
                            onSubmit={handleEditProduct}
                            initialValues={{
                                productName: product.productName,
                                productPrice: product.productPrice,
                                productDescription: product.productDescription,
                                productPhoto:product.productPhoto,

                            }}
                        >
                            {({ handleSubmit, handleChange, values, touched, errors }) => (  // errors = {fullname:"please enter full"}
                                <Form noValidate onSubmit={handleSubmit}>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} controlId="validationCustom01">
                                            <Form.Label>Product Name</Form.Label>
                                            <Form.Control
                                                name='productName'
                                                type="text"
                                                placeholder="Enter product name"
                                                onChange={handleChange}
                                                value={values.productName}
                                                isValid={touched.productName && !errors.productName}
                                                isInvalid={!!errors.productName}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.productName}
                                            </Form.Control.Feedback>

                                        </Form.Group>
                                    </Row>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} controlId="validationCustom01">
                                            <Form.Label>Product Price</Form.Label>
                                            <Form.Control
                                                name='productPrice'
                                                type="number"
                                                placeholder="Enter price"
                                               onChange={handleChange}
                                                value={values.productPrice}
                                                isValid={touched.productPrice && !errors.productPrice}
                                                isInvalid={!!errors.productPrice}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.productPrice}
                                            </Form.Control.Feedback>

                                        </Form.Group>
                                    </Row>
                                    <Row className='mb-3'>
                                        <Form.Group as={Col} controlId="validationCustom02">
                                            <Form.Label>Product Description</Form.Label>
                                            <Form.Control
                                                name='productDescription'
                                                as="textarea"
                                                rows={5}
                                                placeholder="Enter product description"
                                                onChange={handleChange}
                                                value={values.productDescription}
                                                isValid={touched.productDescription && !errors.productDescription}
                                                isInvalid={!!errors.productDescription}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.productDescription}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                    </Row>
                                    <Row className='mb-3'>
                                        <Form.Group as={Col} controlId="validationCustom02">
                                            <Form.Label>Product Photo</Form.Label>
                                            <Form.Control
                                                name='productPhoto'
                                                type="text"
                                                placeholder="Enter product photo"
                                                onChange={handleChange}
                                                value={values.productPhoto}
                                                isValid={touched.productPhoto && !errors.productPhoto}
                                                isInvalid={!!errors.productPhoto}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.productPhoto}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                    </Row>

                                    <div className='d-grid' >
                                        <Button type="submit">Add Product</Button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </Row>
                    )}
                 
                   
                </Col>
            </Row>
        </Container>
    );
}

export default EditProduct;
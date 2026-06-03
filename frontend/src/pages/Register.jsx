import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { Link, useNavigate, } from 'react-router-dom';
import * as formik from 'formik';
import * as yup from 'yup';
import { useDispatch } from 'react-redux';
import { registerUser } from '../redux/authSlice';
import {toast} from "react-toastify";
import instance from '../axios';


function Register() {

    const { Formik } = formik;
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const schema = yup.object().shape({
        fullName: yup.string().required("Please enter fullname")
            .min(2, "Fullname should contain min 2 characters"),
        email: yup.string().required("Please enter email").email("Enter a valid email"),
        password: yup.string().required("Please enter password"),

    });

    const handleRegister = async(values) => { // values = { fullName:"", email:"", password:''}

        values.id = Date.now();
        values.role = "user";
        values.status = true;

        try {
            const {data} = await instance.post("/user/register", values);            
            // dispatch(registerUser(data?.user));
             toast.success(data?.message);
             navigate("/login");
        } catch (error) {            
            toast.error(error?.response?.data?.message || error?.message);
        }
         

    }

    return (
        <Container className='mt-3'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>
                            <h4>Register</h4>
                        </Col>
                    </Row>
                    <Row className='mb-3'>
                        <Formik
                            validationSchema={schema}
                            onSubmit={handleRegister}
                            initialValues={{
                                fullName: '',
                                email: '',
                                password: '',

                            }}
                        >
                            {({ handleSubmit, handleChange, values, touched, errors }) => (  // errors = {fullname:"please enter full"}
                                <Form noValidate onSubmit={handleSubmit}>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} controlId="validationCustom01">
                                            <Form.Label>Fullname</Form.Label>
                                            <Form.Control
                                                name='fullName'
                                                type="text"
                                                placeholder="Enter fullname"
                                                onChange={handleChange}
                                                value={values.fullName}
                                                isValid={touched.fullName && !errors.fullName}
                                                isInvalid={!!errors.fullName}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.fullName}
                                            </Form.Control.Feedback>

                                        </Form.Group>
                                    </Row>
                                    <Row className="mb-3">
                                        <Form.Group as={Col} controlId="validationCustom01">
                                            <Form.Label>Email</Form.Label>
                                            <Form.Control
                                                name='email'
                                                type="email"
                                                placeholder="Enter email"
                                               onChange={handleChange}
                                                value={values.email}
                                                isValid={touched.email && !errors.email}
                                                isInvalid={!!errors.email}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.email}
                                            </Form.Control.Feedback>

                                        </Form.Group>
                                    </Row>
                                    <Row className='mb-3'>
                                        <Form.Group as={Col} controlId="validationCustom02">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control
                                                name='password'
                                                type="password"
                                                placeholder="Enter password"
                                                onChange={handleChange}
                                                value={values.password}
                                                isValid={touched.password && !errors.password}
                                                isInvalid={!!errors.password}
                                            />
                                            <Form.Control.Feedback type='invalid'>
                                                {errors.password}
                                            </Form.Control.Feedback>
                                        </Form.Group>

                                    </Row>

                                    <div className='d-grid' >
                                        <Button type="submit">Register</Button>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </Row>
                    <Row>
                        <Col className='text-center'>
                            If you already have an account, <Link to={"/login"}> Login now </Link>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Container>
    );
}

export default Register;
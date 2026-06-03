import { useState } from 'react';
import { Container } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Row from 'react-bootstrap/Row';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userLogin } from '../redux/authSlice';

function Login() {

    const [validated, setValidated] = useState(false);
    const {users} = useSelector((state) => state.authState);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    console.log("users---------->", users);
    

    const [loginData, setLoginData] = useState({
        email:'',
        password:''
    })

    const handleSubmit = (event) => {
        const form = event.currentTarget;
         event.preventDefault();
        if (form.checkValidity() === false) {
            event.stopPropagation();
            setValidated(true);
            return;
        }

        const user = users.find((u) => u.email === loginData.email);

        if(!user){
            toast.error("User not found!");
            return;
        }

        if(user.password !==  loginData.password){
            toast.error("Invalid credentials!");
            return;
        }

        dispatch(userLogin(user));

        toast.success("User logged successfully!");

        navigate("/");
        
    };

    const handleChange = (event)=>{

        setLoginData((prev)=>{
            const updatedData = {...prev, [event.target.name]: event.target.value};
            return updatedData;
        });

    }


    

    return (
        <Container className='mt-3'>
            <Row className='justify-content-center'>
                <Col md={4}>
                    <Row>
                        <Col>
                            <h4>Login</h4>
                        </Col>
                    </Row>
                    <Row className='mb-3'>
                        <Form noValidate validated={validated} onSubmit={handleSubmit}>
                            <Row className="mb-3">
                                <Form.Group as={Col} controlId="validationCustom01">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        name='email'
                                        required
                                        type="email"
                                        placeholder="Enter email"
                                        onChange={handleChange}
                                    />
                                    <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
                                     <Form.Control.Feedback type='invalid'>
                                        Please enter email
                                     </Form.Control.Feedback>

                                </Form.Group>
                                </Row>
                                <Row className='mb-3'>
                                <Form.Group as={Col} controlId="validationCustom02">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        name='password'
                                        required
                                        type="password"
                                        placeholder="Enter password"
                                        onChange={handleChange}
                                    />
                                    <Form.Control.Feedback type='invalid'>
                                        Please enter password
                                    </Form.Control.Feedback>
                                </Form.Group>
                             
                            </Row>
                    
                            <div className='d-grid' >
                                <Button type="submit">Login</Button>
                            </div>
                        </Form>
                    </Row>
                    <Row>
                        <Col className='text-center'>
                            If you don't have account, <Link to={"/register"}> Sign up now </Link>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Container>
    );
}

export default Login;
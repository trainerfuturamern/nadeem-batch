import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
import "./Header.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userLogout } from "../redux/authSlice";
import { toast } from "react-toastify";
import { CiShoppingCart } from "react-icons/ci";


function Header() {

  const { user, isAuthenticated } = useSelector((state) => state.authState);
  const {cartItems} = useSelector((state) => state.cartState);
  const isAdmin = user?.role === "admin" ? true : false ;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = ()=>{
    dispatch(userLogout());
    toast.success("User logged out successfully!");
    navigate("/login");
  } 

  return (
    <Navbar expand="lg" className="header-bg">
      <Container>
        <Navbar.Brand as={Link} to="/">
          ShoperKart
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>

          </Nav>

          <Nav className="ms-auto">
            {!isAuthenticated && (
              <Nav.Link as={Link} to="/login" >
                Login


              </Nav.Link>
            )}

            <Nav.Link as={Link} to="#home" className="position-relative">
              <CiShoppingCart size={25}/>

              <span className="cart-count">
                {cartItems.length}
              </span>

            </Nav.Link>
            {isAuthenticated && (
              <NavDropdown title="Profile" id="basic-nav-dropdown">
                <NavDropdown.Item as={Link} to="/profile">
                  Profile
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/add-product">
                  Add Product
                </NavDropdown.Item>
                <NavDropdown.Item as={Link} to="/admin/list-products">
                  List Products
                </NavDropdown.Item>
                {/* {isAdmin && ( */}
                   <NavDropdown.Item as={Link} to="/admin/list-users">
                  List Users
                </NavDropdown.Item>
                {/* )} */}
               
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout} as={Link} to="#action/3.4">
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header;
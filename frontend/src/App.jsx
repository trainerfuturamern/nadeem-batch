import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Home from './pages/Home';
import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from './pages/About';
import Products from './pages/Products';
import Details from './pages/Details';
import Login from './pages/Login';
import Register from './pages/Register';
import {ToastContainer} from "react-toastify";
import Profile from './pages/Profile';
import ProtectedRoute from './utils/ProtectedRoute';
import AddProduct from './admin/pages/AddProduct';
import ListProducts from './admin/pages/ListProducts';
import EditProduct from './admin/pages/EditProduct';
import ListUsers from './admin/pages/ListUsers';

function App() {

  // let products = [
  //   {
  //     id:1,
  //     productName: "Sample 01",
  //     productPhoto: 'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/g/u/c/-original-imahhdvguz822ftz.jpeg?q=70',
  //     productPrice: 100,
  //     productDescription: "Sample 01 description"
  //   },
  //   {
  //     id:2,
  //     productName: "Sample 02",
  //     productPhoto: 'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/m/w/t/-original-imahhc4czn6fswwz.jpeg?q=70',
  //     productPrice: 200,
  //     productDescription: "Sample 02 description"
  //   },
  //   {
  //     id:3,
  //     productName: "Sample 03",
  //     productPhoto: 'https://rukminim2.flixcart.com/image/312/312/xif0q/mobile/j/t/n/-original-imahkkjrwzbwgf76.jpeg?q=70',
  //     productPrice: 300,
  //     productDescription: "Sample 03 description"
  //   }
  // ]

  return (
    <Router>
      <Header  />
      <ToastContainer position='top-right' autoClose={2000} />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/products' element={<Products />} />
        <Route path='/product/:id' element={<Details />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route path='/profile' element={<ProtectedRoute>
          <Profile />
        </ProtectedRoute>} />

        <Route path='/admin/add-product' element={<ProtectedRoute>
          <AddProduct/>
        </ProtectedRoute>} />

        <Route path='/admin/list-products' element={<ProtectedRoute requiredRole={["admin", "seller"]}>
          <ListProducts/>
        </ProtectedRoute>} />

        <Route path='/admin/list-users' element={<ProtectedRoute >
          <ListUsers/>
        </ProtectedRoute>} />

        <Route path='/admin/edit-product/:id' element={<ProtectedRoute>
          <EditProduct/>
        </ProtectedRoute>} />

      </Routes>

    </Router>
  )
}

export default App


import { Route, Routes } from 'react-router';
import Home from '../pages/Home';
import MainLayout from '../Layouts/MainLayout';
import About from '../pages/About';
import Shop from '../pages/Shop';
import Login from '../pages/Login';
import Register from '../pages/Register';


const AppRoutes = () => {
    return <Routes>
                <Route element={<MainLayout></MainLayout>}>
                    <Route path='/' element={<Home></Home>}></Route>
                    <Route path='about' element={<About></About>
                    }></Route>
                    <Route path='shop' element={<Shop></Shop>}></Route>
                    <Route path='login' element={<Login></Login>}></Route>
                    <Route path='register' element={<Register></Register>}></Route>
                </Route>
            </Routes>
};

export default AppRoutes;
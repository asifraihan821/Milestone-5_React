
import { Route, Routes } from 'react-router';
import Home from '../pages/Home/Home';
import Product from '../pages/Products/Product';
import About from '../pages/About';
import MainLayout from '../Layouts/MainLayout';
import Resources from '../Dashboard/Resources';
import Settings from '../Dashboard/Settings';

const AppRoutes = () => {
    return <Routes>
                {/* <Route index element={<Home></Home>}></Route>
                <Route path='about' element={<About></About>}></Route> */}

                {/* <Route element={<MainLayout></MainLayout>}>
                    <Route path='/' element={<Home></Home>}></Route>
                    <Route path='products' element={<Product></Product>}></Route>
                    <Route path='about' element={<About></About>}></Route>
                </Route> */}

                <Route element={<MainLayout></MainLayout>}>
                    <Route path='/' element={<Home></Home>}></Route>
                    <Route path='products' element={<Product></Product>}></Route>
                    <Route  path='about' element={<About></About>}></Route>
                    <Route path='resources' element={<Resources></Resources>}></Route>
                    <Route path='settings' element={<Settings></Settings>}></Route>
                </Route>
            </Routes>
};

export default AppRoutes;
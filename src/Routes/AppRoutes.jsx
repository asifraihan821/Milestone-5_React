
import { Route, Routes } from 'react-router';
import Home from '../pages/Home/Home';
import MainLayout from '../Layouts/MainLayout';
import About from '../pages/About';


const AppRoutes = () => {
    return <Routes>
                <Route element={<MainLayout></MainLayout>}>
                    <Route path='/' element={<Home/>}></Route>
                    <Route path='about' element={<About></About>
                    }></Route>
                </Route>
            </Routes>
};

export default AppRoutes;
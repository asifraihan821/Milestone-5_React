
import Navbar from '../Layouts/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Layouts/Footer';

const Dashboard = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Dashboard;
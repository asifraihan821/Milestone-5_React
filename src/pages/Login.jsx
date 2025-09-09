import useAuthContext from '../Hooks/useAuthContext';

const Login = () => {
    const {loginUser} = useAuthContext();
    return (
        <div>
            <h1>this is login page</h1>
            <button 
            onClick={() => loginUser("admin@gmail.com", "1234")}
            className='px-1 py-1 bg-secondary rounded text-white'
            >Click to login</button>
        </div>
    );
};

export default Login;
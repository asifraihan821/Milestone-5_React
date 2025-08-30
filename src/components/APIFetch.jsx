import axios from 'axios';
import React, { useEffect, useState } from 'react';

const APIFetch = () => {
    const [users, setUsers] = useState([]);

    // useEffect(() => {
    //     fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json())
    //     .then((data) => setUsers(data));
    // }, []);

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
        .then((data) => setUsers(data.data))
        .catch((err) => console.log(err));
    }, [])
    return (
        <div>
            <ul className='m-3 list-disc'>
                {
                    users.map((user) =>(
                        <li key={user.id}>{user.name}
                        <p>{user.email}</p>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
};

export default APIFetch;
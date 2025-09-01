import { useState } from 'react';

const Person = () => {
    const personObj = {
        firstName : "afs",
        lastName : "asdf",
        email : "mail@example.com",
        address:{
            city:'mirpur',
            state: 'Dhaka'
        }
    }
    const [person, setPerson] = useState(personObj);
    // state variables stores data serially not in block 


    const handleClick = () => {
        const newPerson = {
            ...person,firstName:'John',
            lastName: 'Doe',
            address: {
                ...person.address, city: 'dhanmondi'
            }
        };
        setPerson(newPerson)
    }
    return (
        <div>
            <h1>{person.firstName}
                {person.lastName}
                {person.email}
            </h1>
            <p>{person.address.city} {person.address.state}</p>
            <button onClick={handleClick} className='px-3 py-2 bg-blue-500 text-whhite rounded-sm m-5'>Click Me</button>
        </div>
    );
};

export default Person;
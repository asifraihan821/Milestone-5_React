import React, { useState } from 'react';

const FormState = () => {

    const personObj = {name:'', age:''}
    const [person, setPerson] = useState(personObj)

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log(person );

    }
    return (
        <div className='w-1/2'>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="block text-gray-500 font-bold mb-3" htmlFor="name">Name:</label>
                    <input
                    onChange={
                        (event) => setPerson({...person, name:event.target.value})
                    } 
                    value={person.name}
                    id="name" 
                    className="px-3 py-2 w-full border border-gray-300 rounded-md focus:ring-4" type="text" />
                </div>
                <div className="mb-3">
                    <label className="block text-gray-500 font-bold mb-3" htmlFor="age">Age:</label>
                    <input 
                    onChange={
                        (event) => setPerson({...person, age:event.target.value})
                        } 
                        value={person.age}
                        id="age" 
                        className="px-3 py-2 w-full border border-gray-300 rounded-md focus:ring-4" type="text" />
                </div>
                <button className="px-3 py-2 bg-blue-500 rounded-md text-white">Submit</button>
            </form>
        </div>
    );
};
export default FormState;
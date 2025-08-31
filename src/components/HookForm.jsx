import React from 'react';
import { useForm } from 'react-hook-form';

const HookForm = () => {
const personObj = {name:'', age:''}
    const {register, handleSubmit} = useForm();

    const onSubmit = (data) => {
        console.log(data)
    }

    return (
        <div className='w-1/2'>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                    <label className="block text-gray-500 font-bold mb-3" htmlFor="name">Name:</label>
                    <input
                    {...register('name')} 
                    id="name" 
                    className="px-3 py-2 w-full border border-gray-300 rounded-md focus:ring-4" type="text" />
                </div>
                <div className="mb-3">
                    <label className="block text-gray-500 font-bold mb-3" htmlFor="age">Age:</label>
                    <input 
                        {...register('age')}
                        id="age" 
                        className="px-3 py-2 w-full border border-gray-300 rounded-md focus:ring-4" type="text" />
                </div>
                <button className="px-3 py-2 bg-blue-500 rounded-md text-white">Submit</button>
            </form>
        </div>
    );
};

export default HookForm;
import { useState } from 'react';

const Employee = () => {
    const employeeArr = [
        {name:'John', age:40},
        {name: 'asif', age: 20}
    ];

    const [employee, setEmployee] = useState(employeeArr);

    const handleClick = () => {
        setEmployee(employee.map((emp) => emp.name == 'John'? {...emp,age:60}:emp));
    }

    return (
        <div>
            <ul className='m-5'>
                {employee.map((emp, index) => (
                    <li key={index}>Name: {emp.name} age: {emp.age}</li>
                ))}
            </ul>
            <button onClick={handleClick} className='bg-blue-500 text-white px-3 py-2 rounded-sm'>click to change Age</button>
        </div>
    );
};

export default Employee;
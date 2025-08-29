import React, { useState } from 'react';

const Person = () => {
    const [person, setPerson] = useState("");
    const [visible, setVisible] = useState(false);
    // state variables stores data serially not in block 


    const handleClick = () => {
        setPerson("Asif");
        // console.log(person);
    }
    console.log(person)
    return (
        <div>
            <button onClick={handleClick} className='px-3 py-2 bg-blue-500 text-whhite rounded-sm m-5'>Click Me</button>
        </div>
    );
};

export default Person;

import { useState } from 'react';
import Alert from './Alert';
import Button from "./button";

const PlayWithButthon = () => {
    // const handleclick = () => console.log('button Clicked');
    const [alertvisible, setAlertVisible] = useState(false)
    return (
        <div>
            {alertvisible && (
                <Alert color="success" onClose={() => setAlertVisible(false)}>You have clicked the button</Alert>
            )}
            <Button className='font-bold text-red' handleclick={setAlertVisible}>Click Me</Button>
        </div>
    );
};

export default PlayWithButthon;
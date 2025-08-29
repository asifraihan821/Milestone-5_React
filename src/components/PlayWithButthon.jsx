
import { useState } from 'react';
import Alert from './Alert';
import Button from "./button";

const PlayWithButthon = () => {
    // const handleclick = () => console.log('button Clicked');
    const [alervisible, setAlerVisible] = useState(false)
    return (
        <div>
            {alervisible && (
                <Alert color="success">You have clicked the button</Alert>
            )}
            <Button handleclick={setAlerVisible}>Click Me</Button>
        </div>
    );
};

export default PlayWithButthon;
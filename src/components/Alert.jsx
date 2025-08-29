import { CircleX } from 'lucide-react';

// eslint-disable-next-line react/prop-types
const Alert = ({color="info", children, onClose}) => {
    

    const AlertStyles = {
        success : "bg-green-100 text-green-700 border-green-500",
        error : "bg-red-100 text-red-700 border-red-500",
        warning : "bg-yellow-100 text-yellow-700 border-yellow-500",
        info : "bg-sky-100 text-sky-700 border-sky-500",
    }

    return (
        <div className={`flex item-center justify-between rounded-sm  px-4 py-2 mb-5 ${AlertStyles[color]}`}>
            <span>{children}</span>
            <button onClick={() => onClose()} >
                <CircleX className='text-red-500 hover:text-red-200'/>
            </button>
        </div>
    );
};

export default Alert;
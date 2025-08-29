import {useState } from "react";

// eslint-disable-next-line react/prop-types
const Alert = ({color="info", children}) => {
    const [visible, setVisible] = useState(true);

    const AlerStyles = {
        success : "bg-green-100 text-green-700 border-green-500",
        error : "bg-red-100 text-red-700 border-red-500",
        warning : "bg-yellow-100 text-yellow-700 border-yellow-500",
        info : "bg-sky-100 text-sky-700 border-sky-500",
    }

    if (!visible) return null;

    return (
        <div className={`flex item-center justify-between rounded-sm  px-4 py-2 mb-5 ${AlerStyles[color]}`}>
            <span>{children}</span>
            <button onClick={() => setVisible(false)} className="px-4 py-2 rounded-3xl bg-green-300">x</button>
        </div>
    );
};

export default Alert;
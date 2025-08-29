

const button = ({handleclick, children, color = "primary", className}) => {
    const BtnColors = {
    primary: 'bg-blue-500',
    success: 'bg-green-500',
    info: 'bg-sky-500',
    danger: 'bg-red-500',
    warning: 'bg-yellow-500',
  }
    return (
        <button onClick={handleclick} className={`px-3 py-2 bg-blue-600 rounded-sm text-white ${BtnColors[color]} ${className}`}>{children}</button>
    );
};

export default button;

const Form = () => {
    const handleSubmit = (event) => {
        event.preventDefault();
        console.log('submitted');
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="block text-gray-500 font-bold mb-3" htmlFor="name">Name:</label>
                    <input id="name" className="px-3 py-2 w-full border border-gray-300 rounded-md focus:ring-4" type="text" />
                </div>
                <div className="mb-3">
                    <label className="block text-gray-500 font-bold mb-3" htmlFor="age">Age:</label>
                    <input id="age" className="px-3 py-2 w-full border border-gray-300 rounded-md focus:ring-4" type="text" />
                </div>
                <button className="px-3 py-2 bg-blue-500 rounded-md text-white">Submit</button>
            </form>
        </div>
    );
};

export default Form;
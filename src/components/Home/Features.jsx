import { FaShoppingCart } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { FaTags } from "react-icons/fa";
import { BsShieldLock } from "react-icons/bs";





const Features = () => {
    const features = [
        {
            icon :<FaShoppingCart className="text-red-400 text-4xl"></FaShoppingCart>,
            title:"Free Delivery",
            Description : 'Get your orders delivered at no extra cost, fast and hasle-free .'
        },
        {
            icon :<MdVerified  className="text-red-400 text-4xl"></MdVerified >,
            title:"Quality Guarantee",
            Description : 'We ensure top-notch quality for every product you purchase.'
        },
        {
            icon :<FaTags  className="text-red-400 text-4xl"></FaTags >,
            title:"Daily offers",
            Description : 'Exclusive discounts and special deals available every day.'
        },
        {
            icon :<BsShieldLock  className="text-red-400 text-4xl"></BsShieldLock >,
            title:"100% Secure Payment",
            Description : 'Your payment information is encrypted and completely secure.'
        },
    ]
    return (
        <section className='px-8 py-15'>
            <div className="grid grod-cols-1 md:grid-cols-4 gap-10">
                {
                    features.map((feature,index) => (
                    <div key={index} className="flex flex-col items-center text-center">
                    {feature.icon};
                    <h3 className="text-lg font-semibold mt-2">{feature.title}</h3>
                    <p className="text-gray-500 text-sm">{feature.Description}</p>
                </div>
                    )) 
                }
            </div>
            
        </section>
    );
};

export default Features;
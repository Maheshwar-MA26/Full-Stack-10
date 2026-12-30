import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../config/AxiosConfig";

const ProductDetails = () => {
    const productId = useParams().id;

    const [product, setProduct] = useState({});

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchProductDetails = async (productId) => {
        try {
            const res = await api.get(`/products/${productId}`);
            setProduct(res.data);
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProductDetails(productId);
    }, []);

    return (
        <>
            {loading ? (
                <div className="w-full h-[90vh] flex justify-center items-center">
                    <div className="text-6xl">
                        <AiOutlineLoading className="animate-spin text-blue-500" />
                    </div>
                </div>
            ) : error ? (
                <div className="w-full h-[90vh] flex justify-center items-center">
                    <div className="flex flex-col gap-4 items-center justify-center">
                        <VscErrorCompact className=" text-red-500 text-6xl" />
                        {error}
                    </div>
                </div>
            ) : (
                <div className="min-h-screen bg-gray-100 p-6">

                    <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-8">

                        <h1 className="text-3xl font-bold mb-8">
                            Product Details
                        </h1>

                        <div className="gap-10">

                            <div className="flex justify-center items-center bg-gray-100 rounded-xl p-6">
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-80 object-contain"
                                />
                            </div>

                            <div className="flex flex-col gap-4">

                                <span className="text-sm text-blue-600 uppercase font-semibold">
                                    {product.category}
                                </span>

                                <h2 className="text-2xl font-bold text-gray-800">
                                    {product.title}
                                </h2>

                                <p className="text-gray-600 leading-relaxed">
                                    {product.description}
                                </p>

                                <h3 className="text-3xl font-bold text-green-600">
                                    ${product.price}
                                </h3>
                                <p className="text-sm text-gray-400">
                                    Product ID: {product.id}
                                </p>

                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductDetails;
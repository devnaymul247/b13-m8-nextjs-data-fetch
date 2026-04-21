import SingleProduct from "@/components/product/page";

const getProducts = async ()=>{
    const res = await fetch('http://localhost:3004/products', {cache: 'no-store'});
    return await res.json();
}

const ProductPage = async () => {
    const products = await getProducts();

    return (
        <div>
            <h3 className="text-center">Products: {products.length}</h3>
            <div className="flex gap-4 flex-wrap justify-center mt-8"> 
                {products.map(product => <SingleProduct product={product} key={product.id}></SingleProduct>)}
            </div>
        </div>
    );
};

export default ProductPage;
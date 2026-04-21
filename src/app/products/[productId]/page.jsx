

const productPage = async ({params}) => {
    const {productId} = await params;

    const res = await fetch(`http://localhost:3004/products/${productId}`)
    const {name, price, description}= await res.json();
    return (
        <div className='text-center'>
            <h3 className='text-center'> Product page: {productId}</h3>
            <h1>Name: {name}</h1>
            <p>Description: {description}</p>
            <small>Price: {price}</small>
        </div>
    );
};

export default productPage;
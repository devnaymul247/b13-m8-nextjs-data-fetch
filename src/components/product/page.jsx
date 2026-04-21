import Link from 'next/link';
import React from 'react';

const SingleProduct = ({product}) => {
    const {id, name, price, description} = product;
    return (
        <div className="card w-96 bg-base-100 card-md shadow-sm">
            <div className="card-body">
                <h2 className="card-title">{name}</h2>
                <p>{description}</p>
                <div className="justify-end card-actions">
                    
                    <Link href={`/products/${product.id}`}>
                    <button className="btn btn-primary">Buy Now</button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SingleProduct;
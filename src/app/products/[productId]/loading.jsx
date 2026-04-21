

const productLoading = () => {
    return (
        <div className='flex flex-col gap-8 justify-center items-center'>
            <h3>Product loading...</h3>
            <span className="loading loading-spinner text-primary"></span>
        </div>
    );
};

export default productLoading;
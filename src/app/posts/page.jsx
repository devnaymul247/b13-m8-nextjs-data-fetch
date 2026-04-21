const getPosts = async () => {
    try{
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        return res.json();
    }
    catch(err){
        throw new Error ('Failed to fetch error')
    }
}

const PostsPage = async () => {
    // const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    // const posts = await res.json();

    const posts = await getPosts();

    return (
        <div>
            <h3 className="text-center">Posts are comming soon: {posts.length}</h3>
        </div>
    );
};

export default PostsPage;
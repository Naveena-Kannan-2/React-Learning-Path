// Welcome Message

// 1. Static Message
function Message () {
    // 1. Static Message
    // return <h1>Welcome to my React Learning Path</h1>;

    // 2. Dynamic Message
    const name = 'Naveena';
    return (
        <div className='welcome-message'>
            <h1>Hey {name}! ✨ </h1>
            <p>From Hello World to Real World, My React Journey Begins!</p>
        </div>
    );
}

export default Message;
import { useState } from "react";

const Counter = () => {
    const [count, setCount] = useState(0);
    const handleCount = () => {
        setCount(count + 1);
    }
    const [rCount, setRCount] = useState(20);
    const handleRCount = () => {
        setRCount(rCount - 1);
    }
    return (
        <div>
            <h1>Counter : {count}</h1>
            <button onClick={handleCount}>Update Counter</button>
            <h1>RCounter : {rCount}</h1>
            <button onClick={handleRCount}>Update RCounter</button>
        </div>
    )
}

export default Counter;
import { useState } from "react";

function Greeting() {

    const [name, setName] = useState("");

    const greetUser = () => {
        return `Hello ${name}`;
    };

    return (
        <section>
            <h2>Welcome To React</h2>
            <div className="counter">
                <input 
                    type="text" 
                    placeholder="Enter your name" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                />
            </div>
            {greetUser()}
        </section>
    );
}

export default Greeting;
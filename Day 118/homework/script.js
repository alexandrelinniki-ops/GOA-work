// 1. რა არის useEffect React-ში და რისთვის ვიყენებთ მას?

// useEffect არის React-ის Hook, რომელიც გამოიყენება დამატებითი მოქმედებების შესასრულებლად


// 2. რა განსხვავებაა useEffect-ის ცარიელ dependency array-სა და dependency array-ის გარეშე გამოყენებას შორის?

// array-თ სრულდება მხოლოდ კომპონენტის პირველად გამოჩენისას.
// array-ის გარეშე სრულდება ყოველი რენდერის შემდეგ.


// 3. შექმენი Counter კომპონენტი, რომელიც useState-ის გამოყენებით შეინახავს რიცხვს. 
// useEffect-ის გამოყენებით კონსოლში გამოიტანე რიცხვის მიმდინარე მნიშვნელობა ყოველი ცვლილებისას.

import { useState, useEffect } from "react";

export default function Counter() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log(count);
    }, [count]);

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}


// 4. შექმენი Timer კომპონენტი, რომელიც useState-ის გამოყენებით შეინახავს წამების რაოდენობას. 
// useEffect-ის გამოყენებით ყოველ წამს გაზარდე რიცხვი 1-ით.

import { useState, useEffect } from "react";

export default function Timer() {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => prev + 1);
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            <h1>{seconds} seconds</h1>
        </div>
    );
}


// 5. შექმენი Products კომპონენტი, რომელიც useEffect-ის გამოყენებით წამოიღებს პროდუქტებს შემდეგი API-დან: 
// https://fakestoreapi.com/products. გამოიყენე useState პროდუქტების შესანახად და გამოიტანე ეკრანზე თითოეული პროდუქტის სახელი და ფასი.

import { useState, useEffect } from "react";

export default function Products() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then(res => res.json())
            .then(data => setProducts(data));
    }, []);

    return (
        <div>
            <h1>Products</h1>

            {products.map(product => (
                <div key={product.id}>
                    <h2>{product.title}</h2>
                    <p>Price: ${product.price}</p>
                </div>
            ))}
        </div>
    );
}
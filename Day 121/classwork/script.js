// 0) კომენტარებით ახსენით, რატომ ვამატებთ array dependecyს useEffectში, 
// რა უარყოფითი შედეგი შეიძლება მოიტანოს apiიდან ინფორმაციის ხშირად წამოღებამ უაზროდ

// useEffect-ში Array Dependencies-ს ვიყენებთ იმისთვის, რომ ვაკონტროლოთ, როდის უნდა გაეშვას კონკრეტული კოდი.
// API-დან ინფორმაციის ხშირად და უაზროდ წამოღება ცუდია, 
// რადგან სერვერს ზედმეტად ტვირთავს, ზედმეტად იყენებს ინტერნენტს და შეიძლება მისი ლიმიტიც უეცრად ამოგვეწუროს.

// 1) გააკეთეთ პროექტი codecademyის სექციაში

// image1.png


// 2) შექმენით react აპლიკაცია, სადაც გამოიყენებთ ქვემოთ მოცემულ fake store apiს. 
// წამოიღეთ ინფორმაცია useState და useEffect hookების გამოყენებით და საიტზე გამოიიტანეთ ყველა პროდუქტის ფოტო, სახელი ფასი და მოკლე აღწერა

import { useState, useEffect } from 'react'

export default function App() {
  const [products, setProducts] = useState([])
  const [load, setLoad] = useState([])

  useEffect(() => {
    fetch("https://fakestoreapi.com/products").then((res) => res.json()).then((data) => {
      setProducts(data)
      setLoad(false)
    }).catch((err) => {
      console.error(err)

      setLoad(false)
    })

    if(load) {
      return <h1>Loading ...</h1>
    }
  }, [])

  return (
    <div>
      <h1>Products</h1>

      {products.map((product) => (
        <div key = {product.id}>
          <img src={product.image} alt={product.title} />

          <h2>{product.title}</h2>
          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>
          <p>{product.description}</p>
        </div>
      ))}
    </div>
  )
}
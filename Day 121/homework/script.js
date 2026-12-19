// 1. რა არის Fetch და რისთვის ვიყენებთ მას React-ში?

// Fetch არის ფუნქცია, რომლის საშუალებითაც შეგვიძლია API-დან მონაცემების წამოღება ან სერვერზე მონაცემების გაგზავნა.


// 2. რა განსხვავებაა then() და async/await სინტაქსებს შორის მონაცემების წამოღებისას?

// ორივე გამოიყენება ასინქრონული ოპერაციების შესასრულებლად
// then() იყენებს Promise-ს და მოქმედებებს ერთმანეთთან აკავშირებს.
// async/await საშუალებას გვაძლევს ასინქრონული კოდი უფრო მარტივად და წაკითხვადად დავწეროთ.


// 3. შექმენი Users კომპონენტი, რომელიც useEffect-ისა და fetch()-ის გამოყენებით წამოიღებს მომხმარებლებს შემდეგი API-დან: https://jsonplaceholder.typicode.com/users. გამოიტანე ეკრანზე თითოეული მომხმარებლის სახელი და ელფოსტა.

import { useState, useEffect } from "react";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(response => response.json())
      .then(data => {
        setUsers(data);
      });
  }, []);

  return (
    <div>
      <h1>Users</h1>

      {users.map(user => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
}


// 4. შექმენი Posts კომპონენტი, რომელიც useEffect-ისა და fetch()-ის გამოყენებით წამოიღებს პოსტებს შემდეგი API-დან: https://jsonplaceholder.typicode.com/posts. გამოიტანე ეკრანზე თითოეული პოსტის სათაური და აღწერა.

import { useState, useEffect } from "react";

export default function Posts() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(response => response.json())
      .then(data => {
        setPosts(data);
      });
  }, []);

  return (
    <div>
      <h1>Posts</h1>

      {posts.map(post => (
        <div key={post.id}>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
}

// 5. შექმენი Products კომპონენტი, რომელიც useEffect-ისა და fetch()-ის გამოყენებით წამოიღებს პროდუქტებს შემდეგი API-დან: https://fakestoreapi.com/products. დაამატე საძიებო ველი, რომლის საშუალებითაც შეძლებ პროდუქტების სახელების მიხედვით გაფილტვრას.

import { useState, useEffect } from "react";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(data => {
        setProducts(data);
      });
  }, []);

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Products</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {filteredProducts.map(product => (
        <div key={product.id}>
          <h2>{product.title}</h2>
          <p>{product.price}$</p>
          <img
            src={product.image}
            alt={product.title}
            width="100"
          />
        </div>
      ))}
    </div>
  );
}
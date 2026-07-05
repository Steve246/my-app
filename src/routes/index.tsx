import { NameCard } from '#/components/name-card'
import { ProductCard } from '#/components/product-card';
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react';

// export const Route = createFileRoute('/')({ component: Home })

// function Home() {
//   return (
//     <div className="p-8">
//       <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
//       <p className="mt-4 text-lg">
//         Edit <code>src/routes/index.tsx</code> to get started.
//       </p>
//     </div>
//   )
// }

// function Home() {
//   return (
//     <div>
//       <NameCard name="Reza" age={24} />
//       <NameCard name="Ambar" age={32} />
//     </div>
//   )
// }


// iterasi 

// const Users = [
//   { name: "Reza", age: 24 , gender: "male"},
//   { name: "Ambar", age: 32 , gender: "female"},
//   { name: "Arap", age: 24 , gender: "male"},
// ]

// function Home() {
//   return (
//     <div>
//       {user.map((user) => (
//         <NameCard 
//         key={user.name}
//          name={user.name} 
//          age={user.age}
//          gender={user.gender} />
//       ))}
//     </div>
//   )
// }

// function Home() {
//   return (
//     <div>
//      {Users.map((user) => {
//         return <NameCard key={user.name} name={user.name} age={user.age} gender={user.gender} />
//      })}
//     </div>
//   )
// }

// state --> rereunder

// function Home() {
//   // let counter = 0;
//   const [counter, setCounter] = useState(0);
//   return (
//     <div>
//       <div> Counter: {counter} </div>
//       <button onClick={() => setCounter(counter + 1)} className="bg-blue-500 text-white p-2 rounded-md">
//         Increment
//       </button>
//     </div>
//   )
// }

// re-redner user feedback

// function Home() {
//   // let counter = 0;
//   const [topic, setTopic] = useState(0);
//   return (
//     <div>
//       <h1> Research Topic</h1>
//       <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} />
//       <div> Topic: {topic} </div>
//     </div>
//   )
// }

// fetching data from backend


interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
}


export const Route = createFileRoute('/')({ 
  component: Home,
  // tanstack router harus pake ini
  loader: async () => {
    const response = await fetch('https://fakestoreapi.com/products');
    const products = await response.json();
    return products as Product[];
  }
})

function Home() {
  const products = Route.useLoaderData();
  return (
    <div>
      {products.map((product) => (
        <ProductCard key={product.id} {...product} />
      ))}
    </div>
  )
}
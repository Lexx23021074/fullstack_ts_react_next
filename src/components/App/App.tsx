import Product from "../Product";
import Mailbox from "../Mailbox";
import Unread from "../Unread";
import Book from "../Book";
import Button from "../Button";

export default function App() {
  return (
    <>
      <Button
        variant="primary"
        text="Login"
      />
      <Button
        variant="secondary"
        text="Follow"
      />
      <h1>Best selling</h1>
      <Product
        name="Tacos With Lime"
        imgUrl="https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?w=640"
        price={10.99}
      />
      <Product
        name="Fries and Burger"
        imgUrl="https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?w=640"
        price={14.29}
      />
      <h2>Mailbox</h2>
      <Mailbox
        username="Goo-Ga-Ga-Ga"
        messages={["one", "two", "three"]}
      />
      <h2>Mailbox</h2>
      <Unread
        username="Goo-Ga-Ga-Ga"
        unreadMessages={["one-one", "two-two", "three-3"]}
      />
      <h1> Books </h1>
      <Book />
    </>
  );
}
// function Product() {
//   return (
//     <div>
//       <h2>Cookies</h2>
//       <p>Price: 999 credits</p>
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <>
//       <h1>Products</h1>

//       <Product />
//       <Product />
//       <Product />
//     </>
//   );
// }

//+++++++++++++++++Teachers Lesson++++++++++++++++++++
// import Header from "../Header/Header";
// import Footer from "../Footer/Footer";
// import cats from "../../cats.json";
// import CatInfo from "../CatInfo/CatInfo";
// import CatsList from "../CatsList/CatsList";
// // console.log(cats);

// const data = cats[0];
// const data1 = cats[1];

// // console.log(cat);

// export default function App() {
//   return (
//     <>
//       <Header />
//       <main>
//         <CatsList cats={cats} />
//         {/* <CatInfo cat={data} />
//         <CatInfo cat={data1} /> */}
//         {/* <ul>
//           {cats.map((cat) => (
//             <li key={cat.id}>
//               <p>{cat.name}</p>
//               <p>Age: {cat.age}</p>
//             </li>
//           ))}
//         </ul> */}
//         {/* <div>
//           <h3>{cat.name}</h3>
//           <p>Age: {cat.age}</p>
//           <p>Email: {cat.email}</p>
//         </div>
//         <div>
//           <h3>{cat1.name}</h3>
//           <p>Age: {cat1.age}</p>
//           <p>Email: {cat1.email}</p>
//         </div> */}
//       </main>
//       <Footer />
//     </>
//   );
// }

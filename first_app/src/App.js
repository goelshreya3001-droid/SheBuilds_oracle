
import './App.css';
import Navbar from './Navbar';
import Home from './Home';
import Footer from './Footer';
import Student from './Student';
import Product from './Product';
import Eventdemo from './Eventdemo';
import Counter from './components/Counter';
import Counterwithclass from './components/Counterwithclass';
import Parent from './components/Parent';
import Child from './components/Child';
import Employee from './components/Employee';
import Employee2 from './components/Employee2';

function App() {
//   const products = [
//   {
//     pname: "iPhone 15",
//     price: 65000,
//     soldBy: "Apple Store"
//   },
//   {
//     pname: "Samsung Galaxy S24",
//     price: 55000,
//     soldBy: "Samsung"
//   },
//   {
//     pname: "HP Laptop",
//     price: 72000,
//     soldBy: "HP Store"
//   },
//   {
//     pname: "Boat Headphones",
//     price: 2000,
//     soldBy: "Boat"
//   },
//   {
//     pname: "Sony TV",
//     price: 45000,
//     soldBy: "Sony Center"
//   }
// ];
// const sortedProducts = [...products].sort(
//   (a, b) => a.price - b.price
// );
  return (
    <div className="App">
{/* //       <Navbar />
//       <Home />
//        <Student */}
{/* //   name="Shreya"
//   course="B.Tech CSE"
//   college="AKTU" */}
{/* // /> */}


{/* /* {sortedProducts
.map((p, index) => (
  <Product
    key={index}
    pname={p.pname}
    price={p.price}
    
    soldBy={p.soldBy}
    id={index+1}
  />
))}

      <Footer />
      <Eventdemo/> */}
      {/* <Counter/> */}
      {/* <Counterwithclass/> */} 
      {/* <Child/>
      <Parent/> */}
      <Employee/>
      {/* <Employee2/> */}
      
    </div>
  );
}

export default App;

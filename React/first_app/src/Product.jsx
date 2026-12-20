
function Product({id, pname, price, soldBy }) {
  return (
    <div>
        <h3>Product_Id:{id}</h3>
      <h3>{pname}</h3>
      <p>Price: ₹{price}</p>
      <p>Sold By: {soldBy}</p>
      {price>50000?<p>Premium product</p>:price>10000 && price<50000?<p>Mid-range Product</p>:<p>Affordable Product</p>}
      
    </div>
  );
}

export default Product;

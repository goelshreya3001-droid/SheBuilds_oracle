import React, { Component } from 'react'

export default class ProductClass extends Component {
  render() {
    return (
      <div>
           <h3>Product_Id:{this.propid}</h3>
      <h3>{pname}</h3>
      <p>Price: ₹{price}</p>
      <p>Sold By: {soldBy}</p>
      </div>
    )
  }
}

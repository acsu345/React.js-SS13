import React, { Component } from 'react'
interface Product{
    id: number;
    name: string;
    price: number;
    quantity: number;
}

interface ChildrenProps{
    product: Product;
}
export default class Children_Comp extends Component<ChildrenProps> {
  render() {
     const { id, name, price, quantity } = this.props.product;
    return (
      <div>
        <p>Id: {id}</p>
        <p>Product name: {name}</p>
        <p>Price: {price} đ</p>
        <p>Quantity: {quantity}</p>
      </div>
    );
  }
}

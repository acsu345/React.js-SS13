import React, { Component } from 'react'
import Children_Comp from './Children_Comp'

interface Product{
    id: number;
    name: string;
    price: number;
    quantity: number;
}
export default class Parent_Comp extends Component {
    state: {product: Product} = {
        product:{
            id: 1,
            name: "Bánh Danisa",
            price: 120000,
            quantity: 20,
        },
    };
  render() {
    return (
      <div>
        <Children_Comp product={this.state.product}/>
      </div>
    )
  }
}

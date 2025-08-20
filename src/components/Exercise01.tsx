import React, { Component } from 'react'

type PropTypes = {
    age: number
};
type StateType ={
    name: string;
}
export default class Exercise01 extends Component<PropTypes,StateType> {
    constructor(prop: PropTypes){
        super(prop);
        
        this.state = {
            name:"Nguyễn Hoàng Phúc"
        }
    }
    render() {
    return (
      <div>
        <h2>Họ và tên: {this.state.name}</h2>
      </div>
    )
  }
}

import React, { Component } from 'react'
import ChildrenComponent from './ChildrenComponent';

export default class ParentComponent extends Component {
   state = {
    name: " Nguyễn Văn Nam "
   } 
  render() {
    return (
      <div><h3>Họ và tên bên component cha: {this.state.name}</h3> 
      <ChildrenComponent name = {this.state.name}/></div>
     
    )
  }
}

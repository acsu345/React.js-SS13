import React, { Component } from 'react'

export default class Exercise02 extends Component {
  state = {
    id: 1,
    name: "Nguyễn Văn Sơn",
    dob: "20/12/2023",
    address: "Thanh Xuân, Hà Nội",
  };
    render() {
        const { id, name, dob, address } = this.state;

    return (
      <div style={{ fontFamily: "Arial, sans-serif", lineHeight: "1.8" }}>
      <h2>Thông tin cá nhân</h2>
      <p><strong>id:</strong> {id}</p>
      <p><strong>Tên:</strong> {name}</p>
      <p><strong>Ngày sinh:</strong> {dob}</p>
      <p> <strong>Địa chỉ:</strong> {address}</p>
    </div>
    )
  }
}

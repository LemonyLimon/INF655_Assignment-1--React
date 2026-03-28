import React from 'react';

class UserInfo extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      luckyNumber: Math.floor(Math.random() * 100) + 1
    };
  }

  generateLuckyNumber = () => {
    this.setState({ luckyNumber: Math.floor(Math.random() * 100) + 1 });
  };

  render() {
    return (
      <div className="component-box">
        <p>Name: {this.props.name}</p>
        <p>Profession: {this.props.profession}</p>
        <p>Your lucky number is: {this.state.luckyNumber}</p>
        <button onClick={this.generateLuckyNumber}>Generate New Lucky Number</button>
      </div>
    );
  }
}

export default UserInfo;
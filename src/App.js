import React, { Component } from 'react';
import './App.css';
import tahaPic from './Taha.jpg';

class App extends Component {
  state = {
    person: {
      fullName: "Taha Alaimi",
      bio: "I love coding and music!",
      imgSrc: "myPicture.jpg",
      profession: "Software Developer and a DJ"
    },
    shows: false,
    timer: 0
  };
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({ timer: this.state.timer + 1 });
    }, 1000); // 1 second
  }
  componentWillUnmount() {
    clearInterval(this.interval);
  }


  render() {
    return (
      <div className="App">
        <h1>Hello React Class Component!</h1>
        <button onClick={() => this.setState({ shows: !this.state.shows })}>
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>

        <p>Time since mounted: {this.state.timer} seconds</p>

        {this.state.shows && (
          <div className="profile">
            <h2>{this.state.person.fullName}</h2>
            <p>{this.state.person.bio}</p>
            <p>{this.state.person.profession}</p>
            <img src={tahaPic} alt="Taha" width="200" />
          </div>
        )}
        


      </div>
    );
  }
}

export default App;

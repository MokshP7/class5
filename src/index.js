import React from 'react';
import { createRoot } from 'react-dom/client';
import './App.css';

class MyStyling extends React.Component {
   render() {
    const myheaderstyle = {
      color:"green",
      backgroundColor: "skyblue",
      fontFamily: "Arial",
      padding: "5px"
    };

    const mystyle = {
      color: "blue",
      backgroundColor: "pink",
      fontFamily: "Times New Roman",
      padding: "10px"
    };

    return(
      <div>
        <h1 style={myheaderstyle}>Hi moksh</h1>
        <p style={mystyle}>How are you</p>
        <h2 className="newstyle">Welcome buddy</h2>
      </div>
    );
  }
}


const root = createRoot(document.getElementById('root'));
root.render(<MyStyling />);
 
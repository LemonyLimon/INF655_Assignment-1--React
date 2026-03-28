import React, { useState } from 'react';

const Greeting = ({ username }) => {
  const [isFormal, setIsFormal] = useState(true);
  const date = new Date().toLocaleDateString();

  return (
    <div className="component-box">
      <h1>{isFormal ? `Hello, ${username}!` : `Welcome back, ${username}!`}</h1>
      <p>Today's date: {date}</p>
      <button onClick={() => setIsFormal(!isFormal)}>Change Greeting</button>
    </div>
  );
};

export default Greeting;
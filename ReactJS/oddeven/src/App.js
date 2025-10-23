import React from 'react';

function App() {
  return (
    <div>
      <h1>Odd or Even</h1>
      <Oddeven num={15} />
      <Oddeven num={22} />
    </div>
  );
}

function Oddeven({ num }) {
  const res = num % 2 === 0 ? 'Even' : 'Odd';
  return <h2>{num} is {res}</h2>;
}

export default App;
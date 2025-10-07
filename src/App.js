import "./styles.css";
import { useState } from 'react';
import Profile from "./Profile";
import MyButton from "./MyButton";

export default function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <div>
      <Profile />
      <h1>Counters that update together</h1>
      <MyButton count={count} onClick={handleClick} myName={'John'} />
      <MyButton count={count} onClick={handleClick} myName={'Jane'} />
    </div>
  );
}

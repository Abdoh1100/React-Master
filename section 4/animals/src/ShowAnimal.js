import { useState } from "react";
const ShowAnimal = ({ name }) => {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
  };
  return (
    <>
      <button onClick={handleClick}>click</button>
      <div>Counter:{count}</div>
    </>
  );
};

export default ShowAnimal;

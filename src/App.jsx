import { useState } from "react";
import Counter from "./components/Counter";
import ThemeSwitcher from "./components/ThemeSwitcher";
import UserAge from "./components/UserAge";
import UserName from "./components/UserName";
import AnotherUserAge from "./components/AnotherUserAge";

const App = () => {
  const [test, setTest] = useState(0);

  return (
    <div>
      <div>
        <p>{test}</p>
        <button onClick={() => setTest(test + 1)}>Test</button>
      </div>
      <ThemeSwitcher />
      <Counter />
      <UserName />
      <UserAge />
      <AnotherUserAge />
    </div>
  );
};

export default App;

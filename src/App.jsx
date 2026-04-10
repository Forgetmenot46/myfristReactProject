import { useEffect, useState } from "react";
import Header from "./components/header.jsx";
import PersonList from "./components/personList.jsx";
import AddForm from "./components/AddForm.jsx";
import "./App.css";

function App() {
  const [data, setData] = useState([
    { id: 1, name: "อรรถชัย สิงห์ทอง", gender: "Male" },
    { id: 2, name: "ติวเตอร์", gender: "Female" },
    { id: 3, name: "ออม", gender: "Female" },
    { id: 4, name: "เร็ม", gender: "Female" },
  ]);

  const [theme, setTheme] = useState(localStorage.getItem("mode") || "light");

  function deleteUser(id) {
    const result = data.filter((user) => user.id !== id);
    setData(result);
  }

  useEffect(() => {
    localStorage.setItem("mode", theme);
  }, [theme]);
  return (
    <div className={theme}>
      <div className="app">
        <Header title="MyApp" theme={theme} setTheme={setTheme} />
        <main>
          <AddForm data={data} setData={setData} />
          <PersonList data={data} deleteUser={deleteUser} />
        </main>
      </div>
    </div>
  );
}

export default App;

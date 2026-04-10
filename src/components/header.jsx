import "./header.css";
import { MdWbSunny } from "react-icons/md";
import { BsFillMoonFill } from "react-icons/bs";

const Header = ({ title, theme, setTheme }) => {
  function toggleTheme() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }
  return (
    <nav>
      <h1>{title}</h1>
      <span onClick={toggleTheme}>
        {theme === "light" ? (
          <MdWbSunny size={25} />
        ) : (
          <BsFillMoonFill size={25} />
        )}
      </span>
    </nav>
  );
};
export default Header;

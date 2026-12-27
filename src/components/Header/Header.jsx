import Navbar from "./Navbar";
import LangSelector from "./LangSelector";
import "./Header.css";

function Header() {
  return (
    <header className="app-header">
      <Navbar />
      <LangSelector />
    </header>
  );
}

export default Header;
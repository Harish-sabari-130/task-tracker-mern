import { FiClipboard } from "react-icons/fi";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-content">

        <div className="logo">

          <FiClipboard className="logo-icon"/>

          <div>

            <h1>Task Tracker</h1>

            <p>Organize your daily work efficiently</p>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;
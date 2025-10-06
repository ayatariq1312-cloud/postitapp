import logo from "../Images/logo-t.png";
import { Navbar, Nav, NavItem, NavLink } from "reactstrap";
import { Link } from "react-router-dom";
const Header = () => {
  return (
    <div>
      <Navbar className="header">
        <Nav>
          <NavItem>
            <img src={logo} />
          </NavItem>
          <NavItem>
            <NavLink active href="#">
              <Link to="/Login">Home</Link>
            </NavLink>
          </NavItem>

          <NavItem>
            <NavLink href="#">Profile</NavLink>
          </NavItem>

          <NavItem>
            <NavLink href="#">Logout</NavLink>
          </NavItem>
        </Nav>
      </Navbar>
    </div>
  );
};

export default Header;

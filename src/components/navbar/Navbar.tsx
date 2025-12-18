import "./navbar.scss";
const Navbar = () => {
  return (
    <div className="navbar">
      <div className="logo">
        <img src="/logo.svg" alt="Logo" />
        <span>Logo</span>
      </div>
      <div className="icon">
        <img src="/search.svg" alt="Icon" className="icon" />
        <img src="/app.svg" alt="Icon" className="icon" />
        <img src="/expand.svg" alt="Icon" className="icon" />
        <div className="notification">
          <img src="/notifications.svg" alt="Icon" className="icon" />
          <span>1</span>
        </div>
        <div className="user">
          <img src="/noavatar.png" alt="User" />
          <span>John</span>
        </div>
        <img src="/setting.svg" alt="Icon" className="icon" />
      </div>
    </div>
  );
};

export default Navbar;

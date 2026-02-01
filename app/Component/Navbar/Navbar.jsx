import { Link } from "react-router-dom";
import x from '../../src/assets/logo-GdqARQRt.png'

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
      <div className="container">

        <div className="d-flex">
          <img src={x} alt="logo" className="im" />
          <div className="d-flex flex-column">
            <h3>عدسة</h3>
            <h6 className="or fs-6">عالم التصوير الفوتوجرافي</h6>
          </div>
        </div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
          <ul className="navbar-nav">

            <li className="nav-item">
              <Link className="nav-link" to="/">الرئيسية</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/bloge">المدونة</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">من نحن</Link>
            </li>

          </ul>
        </div>

        <button className="btn orn p-3">ابدأ القراءة</button>
      </div>
    </nav>
  );
}

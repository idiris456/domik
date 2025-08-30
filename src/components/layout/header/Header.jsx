import "./Header.scss";
import logo from "../../../assets/images/logo.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { CiHeart } from "react-icons/ci";
import { GoSearch } from "react-icons/go";
import { CiUser } from "react-icons/ci";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { useSelector } from "react-redux";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

const Header = () => {
  const { product } = useSelector((s) => s.domikReducer);
  const [search, setSearch] = useState("");
  function searchProduct(item) {
    product.find((el) =>
      el.title === item.title ? console.log("success") : console.log("error")
    );
  }

  console.log(product);

  const nav = useNavigate();
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <div className="header--logo">
            <img src={logo} alt="img" onClick={() => nav("/")} />
            <button>Каталог</button>
          </div>
          <div className="header--nav">
            <NavLink to={"/"}>Частые вопросы</NavLink>
            <NavLink to={"/"}>Сотрудничество</NavLink>
          </div>
          <div className="header--contact">
            <a onClick={() => nav("/auth")}>
              <CiUser />
            </a>
            <a onClick={() => nav("/admin")}>
              <MdOutlineAdminPanelSettings />
            </a>
            <a onClick={() => nav("/favorite")}>
              <CiHeart />
            </a>
            <div className="header--contact__form">
              <input type="text" onChange={(e) => setSearch(e.target.value)} />
              <a onClick={() => searchProduct()}>
                <GoSearch />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

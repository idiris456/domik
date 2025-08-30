import React from "react";
import "./Favorite.scss";
import { useSelector } from "react-redux";
import ProductCard from "../../ui/productCard/ProductCard";

const Favorite = () => {
  const { favorite } = useSelector((s) => s.favoriteReducer);
  return (
    <div id="favorite">
      <div className="container">
        <h1>Избранное</h1>
        <div className="favorite">
          {favorite.map((el) => (
            <ProductCard el={el} key={el._id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Favorite;

import "./PopularProduct.scss";
import ProductCard from "../../../ui/productCard/ProductCard";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getAllProduct } from "../../../../toolkit/mainDomikSlice";
import { useSelector } from "react-redux";

const PopularProduct = () => {
  const dispatch = useDispatch();
  const { product } = useSelector((s) => s.domikReducer);
  const getProduct = async () => {
    let res = await axios.get(
      `https://api-crud.elcho.dev/api/v1/94a22-fa1f7-910b4/domik`
    );
    let { data } = res.data;
    dispatch(getAllProduct(data));
  };
  useEffect(() => {
    getProduct();
  }, []);
  return (
    <div id="popular">
      <div className="container">
        <h1>Популярное в каталоге</h1>
        <div className="popular">
          {product.map((el) => (
            <ProductCard el={el} key={el._id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopularProduct;

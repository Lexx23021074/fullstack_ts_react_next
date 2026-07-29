import clsx from "clsx";
import css from "./Product.module.css";
import { HiUser } from "react-icons/hi";

interface ProductProps {
  name: string;
  imgUrl: string;
  price: number;
  type?: "success" | "error";
}

export default function Product({ name, imgUrl, price, type }: ProductProps) {
  return (
    <>
      <h2 className={clsx(css.product, type && css[type])}>
        {" "}
        <HiUser
          className={css.icon}
          size={24}
        />
        {name}
      </h2>
      <img
        src={imgUrl}
        alt={name}
        width="320"
      />
      <p>Price: {price} credits</p>
    </>
  );
}

import { useId } from "react";
interface OrderFormProps {
  onSubmit: (value: string) => void;
}
export default function OrderForm({ onSubmit }: OrderFormProps) {
  // 1. Перша форма (ім'я)
  const handleSubmit = (formData: FormData) => {
    const username = formData.get("username") as string;
    onSubmit(username);
  };
  // 2. Друга форма (доставка) радіокнопки
  const handleOrder = (formData: FormData) => {
    const delivery = formData.get("delivery") as string;
    console.log("Delivery:", delivery);
  };
  // 3. Третя форма (чекбокси)
  const handleRestrictions = (formData: FormData) => {
    const restrictions = formData.getAll("restrictions") as string[];
    console.log("Dietary restrictions:", restrictions);
  };
  // 4.Випадаючий список
  const selectId = useId();

  const handleDelivery = (formData: FormData) => {
    const deliveryTime = formData.get("deliveryTime") as string;
    console.log("Preferred delivery time:", deliveryTime);
  };

  return (
    <>
      {/* // 1. Перша форма (ім'я) */}
      <form action={handleSubmit}>
        <input
          type="text"
          name="username"
        />
        <button type="submit">Place order</button>
      </form>
      {/* // 2. Друга форма (доставка) радіокнопки */}
      <form action={handleOrder}>
        <fieldset>
          <legend>Delivery method:</legend>
          <label>
            <input
              type="radio"
              name="delivery"
              value="pickup"
              defaultChecked
            />
            Pickup
          </label>
          <label>
            <input
              type="radio"
              name="delivery"
              value="courier"
            />
            Courier
          </label>
          <label>
            <input
              type="radio"
              name="delivery"
              value="drone"
            />
            Drone delivery
          </label>
        </fieldset>

        <button type="submit">Select delivery</button>
      </form>
      {/* // 3. Третя форма (чекбокси) */}
      <form action={handleRestrictions}>
        <fieldset>
          <legend>Dietary restrictions:</legend>
          <label>
            <input
              type="checkbox"
              name="restrictions"
              value="vegan"
            />
            Vegan
          </label>
          <label>
            <input
              type="checkbox"
              name="restrictions"
              value="gluten-free"
            />
            Gluten-free
          </label>
          <label>
            <input
              type="checkbox"
              name="restrictions"
              value="nut-free"
            />
            Nut-free
          </label>
        </fieldset>

        <button type="submit">Submit restrictions</button>
      </form>
      {/* // 4.Випадаючий список */}
      <form action={handleDelivery}>
        <label htmlFor={selectId}>Preferred delivery time</label>
        <select
          name="deliveryTime"
          id={selectId}
          defaultValue=""
        >
          <option value="">-- Choose delivery time --</option>
          <option value="morning">Morning (8:00–12:00)</option>
          <option value="afternoon">Afternoon (12:00–16:00)</option>
          <option value="evening">Evening (16:00–20:00)</option>
        </select>

        <button type="submit">Place order</button>
      </form>
    </>
  );
}

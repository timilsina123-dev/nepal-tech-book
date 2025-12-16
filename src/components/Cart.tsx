import { useEffect } from "react";
import { useData } from "../context/DataContext";
import { MoveLeft, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

function Cart() {
  const { cart, setCart } = useData();
  const tax = 7.6;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const cartLength = cart.length;

  return (
    <div className="container mx-auto mt-14 px-4">
      <div className="flex flex-col gap-2">
        <Link to="/">
          <button className="flex w-fit items-center gap-3 rounded-full bg-[#D9D9D9] px-4 py-1.5 text-[#4B5563]">
            <MoveLeft className="h-4 w-4" />
            Continue Shopping
          </button>
        </Link>

        <h1 className="mt-5 text-xl font-semibold">Your Cart</h1>
        <p className="text-[#4B5563]">{cartLength} items in your cart</p>
      </div>

      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
        <div className="">
          {cart.map((el, i) => (
            <div
              key={i}
              className="relative mt-5 flex items-start gap-6 rounded border-2 px-4 py-2 shadow-lg"
            >
              <div className="self-start bg-red-300">
                <img
                  src={el.image}
                  alt="courses icon"
                  className="h-20 w-32 object-cover"
                />
              </div>

              <div className="absolute right-2 top-2">
                <Trash2
                  className="cursor-pointer"
                  onClick={() =>
                    setCart(cart.filter((_, index) => index !== i))
                  }
                />
              </div>

              <div className="flex flex-col gap-2 px-3">
                <h1 className="font-semibold">{el.title}</h1>

                <span className="w-fit rounded bg-[#BBF7D0] px-3 py-0.5 text-[#15803D]">
                  Excel
                </span>

                <h1 className="text-[#4B5563]">
                  Automated grade sheet for schools
                </h1>

                <div className="flex justify-between">
                  <div className="flex gap-4">
                    <h1 className="text-[#4B5563]">Qty:</h1>

                    <select
                      className="rounded-md border px-6 py-1 outline-none"
                      value={el.quantity ?? 1}
                      onChange={(e) => {
                        const updatedCart = [...cart];
                        updatedCart[i] = {
                          ...updatedCart[i],
                          quantity: Number(e.target.value),
                        };
                        setCart(updatedCart);
                      }}
                    >
                      {Array.from({ length: 10 }, (_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  <h1 className="absolute bottom-2 right-3 font-semibold">
                    RS {Number(el.price) * (el.quantity ?? 1)}
                  </h1>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* second grid */}
        <div className="flex justify-end">
          <div className="flex w-full flex-col items-center gap-4 rounded border px-6 py-5 sm:w-fit">
            <h1 className="text-xl font-semibold">Order Summary</h1>

            <div className="flex flex-col gap-3">
              <label htmlFor="code" className="text-[#4B5563]">
                Discount Code
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Enter code"
                  id="code"
                  className="w-full rounded-md border px-6 py-1 outline-none"
                />
                <button className="rounded bg-[#9CA3AF] px-4 py-1">
                  Apply
                </button>
              </div>
            </div>

            <div className="flex w-full justify-between">
              <h1>Subtotal</h1>
              <h1>
                RS{" "}
                {cart.reduce(
                  (sum, item) =>
                    sum + Number(item.price) * (item.quantity ?? 1),
                  0
                )}
              </h1>
            </div>

            <div className="flex w-full justify-between">
              <h1>Tax</h1>
              <h1>RS {tax}</h1>
            </div>

            <hr />

            <div className="flex w-full justify-between text-[1.1rem] font-semibold">
              <h1>Total</h1>
              <h1>
                RS{" "}
                {cart
                  .reduce(
                    (sum, item) =>
                      sum + Number(item.price) * (item.quantity ?? 1) + tax,
                    0
                  )
                  .toFixed(2)}
              </h1>
            </div>

            <Link to="/billing" className="w-full">
              <button className="mt-3 w-full rounded bg-[#111827] py-2 text-white">
                Proceed to Checkout
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;

import { useEffect } from "react";
import { useData } from "../context/DataContext";
import QR from "./../assets/QR code.svg";
import PaymentIcon from "./../assets/Payment.svg";
function Billing() {
  const { cart } = useData();
  const tax = 7.6;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container mx-auto mt-10 px-4 sm:mt-14">
      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
        <div className="rounded border px-4 py-4">
          <div className="">
            <h1 className="text-xl font-semibold">Billing information </h1>
            <form className="mt-5 flex flex-col gap-3">
              <div className="flex gap-4">
                <div className="flex w-1/2 flex-col gap-3">
                  <label>First Name*</label>
                  <input
                    type="text"
                    className="w-full rounded border-2 px-3 py-1 outline-none"
                  />
                </div>
                <div className="flex w-1/2 flex-col gap-3">
                  <label>Last Name*</label>
                  <input
                    type="text"
                    className="rounded border-2 px-3 py-1 outline-none"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-3">
                <label>Email Address*</label>
                <input
                  type="email"
                  className="rounded border-2 px-3 py-1 outline-none"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label>Phone Number*</label>
                <input
                  type="email"
                  className="rounded border-2 px-3 py-1 outline-none"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label>Address*</label>
                <input
                  type="email"
                  className="rounded border-2 px-3 py-1 outline-none"
                />
              </div>
            </form>
            <div className="mt-7 flex flex-col gap-6">
              <div className="flex gap-2 text-xl">
                <img src={PaymentIcon} alt="Payment icon" className="h-7 w-7" />
                <h1>Payment details</h1>
              </div>
              <div className="flex flex-col gap-3">
                <label>Account Holder Name</label>
                <input
                  type="email"
                  className="rounded border-2 px-3 py-1 outline-none"
                />
              </div>
              <div className="flex flex-col gap-3">
                <label>TRX No.</label>
                <input
                  type="email"
                  className="rounded border-2 px-3 py-1 outline-none"
                  placeholder="1234 5678 9012 3456"
                />
              </div>
            </div>
          </div>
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

            <button className="mt-3 w-full rounded bg-[#111827] py-2 text-white">
              Place Order
            </button>
            <div className="flex flex-col items-center gap-3">
              <h1 className="text-center text-[0.9rem] text-[#4B5563]">
                By placing your order, you agree to our Terms of Service <br />{" "}
                and Privacy Policy
              </h1>
              <img src={QR} alt="QR code scanner" className="h-48 w-auto" />
            </div>
            <div className="flex gap-7">
              <h1 className="rounded border px-6 py-1 font-semibold text-[#15803D]">
                Esewa
              </h1>
              <h1 className="rounded border bg-[#FEF2F2] px-6 py-1 font-semibold">
                +977 980005656
              </h1>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Billing;

import Choose2 from "./../assets/chooseus2.png";
function ChooseUs() {
  return (
    <div className="w-full">
      <h1 className="mt-8 text-center text-xl font-semibold sm:text-2xl">
        Why Choose <span className="text-[#E8421C]">us ?</span>
      </h1>

      <div className="mt-6 flex w-full justify-center rounded">
        <img
          src={Choose2}
          alt="Why choose us?"
          className="w-[90%] rounded-md object-cover sm:w-[80%]"
        />
      </div>
    </div>
  );
}

export default ChooseUs;

import FooterLogo from "./../assets/footer.svg";

import InstagramIcon from "./../assets/InstagramIcon.svg";
import Youtube from "./../assets/Youtube.svg";
import Facebook from "./../assets/facebookIcon.webp";
function Footer() {
  return (
    <div className="bg-[#F6EBEB] py-4">
      <div className="relative mt-4 grid grid-cols-3 gap-4 px-6 py-2 text-center lg:flex lg:justify-evenly">
        <div>
          <img
            src={FooterLogo}
            alt="Footer"
            className="h-auto w-36 max-lg:w-44"
          />
          <p className="font-semibold text-[#767676] max-sm:text-[0.7rem]">
            Technology For Smarter Education
          </p>
        </div>
        <div className="flex flex-col sm:gap-1">
          <h1 className="font-semibold">Quick Links</h1>
          <h1 className="">About Us</h1>
          <h1>Contact Us</h1>
          <h1>Delivery</h1>
          <h1>Downloads Fonts</h1>
        </div>
        <div className="flex flex-col sm:gap-1">
          <h1 className="font-semibold">Categories</h1>
          <h1>School</h1>
          <h1>Office</h1>
          <h1>Delivery</h1>
          <h1>Business</h1>
        </div>
        <div className="flex flex-col sm:gap-1">
          <h1 className="font-semibold">Contact</h1>
          <h1 className="max-sm:text-[0.7rem]">+977 980088808</h1>
          <h1 className="max-sm:text-[0.7rem]">info@example.com</h1>
        </div>

        <div className="flex flex-col gap-3 max-lg:absolute max-lg:bottom-3 max-lg:right-7">
          <h1 className="font-semibold">Social links</h1>

          <div className="flex justify-center gap-4">
            <img
              src={Facebook}
              alt="Facebook icon"
              className="h-auto w-9 cursor-pointer rounded-full object-cover"
            />
            <img
              src={Youtube}
              alt="Youtube icon"
              className="h-auto w-9 cursor-pointer rounded object-cover"
            />
            <img
              src={InstagramIcon}
              alt="Instagram icon"
              className="h-auto w-9 cursor-pointer object-cover"
            />
          </div>
        </div>
      </div>

      <div className="container flex justify-end gap-6 px-6 max-sm:text-[0.7rem]">
        <h1>Terms of Service</h1>
        <h1>Privacy Policy</h1>
        <h1>Refund Policy</h1>
      </div>
      <div className="mt-5 px-4 text-center max-sm:text-[0.7rem]">
        <h1>
          &copy;2025 All copyrights reserved to 
          <span className="font-semibold">Nepali Tech Book</span> Design
          Developed By <span className="font-semibold">Anurag Shroff</span>
        </h1>
      </div>
    </div>
  );
}

export default Footer;

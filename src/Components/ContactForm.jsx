import React from "react";
import Button from "./Button";
import { MdMessage } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { HiMail } from "react-icons/hi";

const ContactForm = () => {
  return (
    <section className="ml-4 md:ml-30 overflow-hidden mt-1 px-4 md:px-0">
      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 md:gap-5 -mt-0">
        <Button
          icon={<MdMessage fontSize="18px" />}
          text="VIA SUPPORT CHAT"
          className="p-4 w-full sm:w-[225px] rounded-xs flex items-center justify-center gap-2 cursor-pointer hover:text-amber-200 h-9 bg-black text-white"
        />
        <Button
          text="VIA CALL"
          icon={<FaPhoneAlt fontSize="18px" />}
          className="p-4 w-full sm:w-[225px] rounded-xs flex items-center justify-center gap-2 cursor-pointer hover:text-amber-200 h-9 bg-black text-white"
        />
      </div>

      {/* Email Button */}
      <div className="mt-3">
        <Button
          text="VIA EMAIL FORM"
          icon={<HiMail fontSize="18px" />}
          className="flex justify-center items-center gap-2 bg-white text-black border border-black rounded-md hover:text-amber-600 h-9 w-full sm:w-[472px]"
        />
      </div>

      {/* Form + Image */}
      <div className="flex flex-col md:flex-row mt-2 items-center md:items-start">
        {/* Form */}
        <form className="mt-2 w-full md:w-[472px]">
          <div className="flex flex-col space-y-6">
            {/* Name */}
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                placeholder=" "
                className="peer border border-black rounded-md h-12 w-full px-3 pt-4 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 placeholder-transparent"
              />
              <label
                htmlFor="name"
                className="absolute text-black text-sm left-3 top-3 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-amber-600 bg-white px-1"
              >
                Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                placeholder=" "
                className="peer border border-black rounded-md h-12 w-full px-3 pt-4 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 placeholder-transparent"
              />
              <label
                htmlFor="email"
                className="absolute text-black text-sm left-3 top-3 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-amber-600 bg-white px-1"
              >
                E-Mail
              </label>
            </div>

            {/* Message */}
            <div className="relative">
              <textarea
                id="message"
                name="message"
                placeholder=" "
                rows="5"
                className="peer border border-black rounded-md w-full px-3 pt-5 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 placeholder-transparent resize-none"
              />
              <label
                htmlFor="message"
                className="absolute text-black text-sm left-3 top-3 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-amber-600 bg-white px-1"
              >
                Message
              </label>
            </div>

            {/* Submit */}
            <div className="flex justify-end">
              <Button
                text="SUBMIT"
                className="p-4 w-[150px] sm:w-[180px] rounded-md flex items-center justify-center gap-2 cursor-pointer hover:text-amber-600 h-9 bg-black text-white -mt-7"
              />
            </div>
          </div>
        </form>

        {/* Image */}
        <div className="mt-14 md:mt-0 md:ml-[100px] flex justify-center md:justify-end relative">
          <img
            className="w-[260px] sm:w-[400px] md:w-[350px] h-auto md:h-[300px] object-contain 
               md:translate-x-10 md:-translate-y-6"
            src="a.svg"
            alt="Contact Image"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactForm;

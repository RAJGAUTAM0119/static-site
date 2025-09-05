import React from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/instagram-color-round-logo-png.jpg";
const Nav = () => {
  return (
    <div>
      <div className="m-auto w-[1365px]">
        <header>
          <nav className="flex justify-between  bg-amber-500 pr-8 pl-8">
            <div>
              <Image src={logo} alt="logo" width={50} height={50}></Image>
            </div>
            <div>
              <ul className="flex items-center gap-10 justify-end-safe pl-2.5 ">
                <li className="flex items-center">
                  <Link
                    href="/"
                    className=" text-2xl font-semibold text-[#000000] pb-1.5 pt-1.5  "
                  >
                    Home
                  </Link>
                </li>
                <li className="flex items-center">
                  <Link
                    href="/about"
                    className=" text-2xl font-semibold text-[#000000] pb-1.5 pt-1.5  "
                  >
                    About Us
                  </Link>
                </li>
                <li className="flex items-center">
                  <Link
                    href="/contact"
                    className=" text-2xl font-semibold text-[#000000] pb-1.5 pt-1.5  "
                  >
                    Contact Us
                  </Link>
                </li>
                <li className="flex items-center">
                  <Link
                    href="/news"
                    className=" text-2xl font-semibold text-[#000000] pb-1.5 pt-1.5  "
                  >
                    News
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </header>
      </div>
    </div>
  );
};

export default Nav;

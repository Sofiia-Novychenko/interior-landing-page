import React from "react";
import Button from "../Button/Button";

function Footer() {
  return (
    <footer className="flex flex-col pt-12 px-25 pb-9.5 w-full border-t border-[rgba(0,0,0,0.17)] gap-20.75">
      <div className="flex flex-row  border-b border-[rgba(0,0,0,0.17)] justify-between">
        <div>
          <h3 className="font-bold text-2xl mb-12.5">Funiro.</h3>
          <p className="w-71.25">
            400 University Drive Suite 200 Coral Gables, FL 33134 USA
          </p>
        </div>
        <div className="flex flex-row gap-36">
          <div>
            <p className="mb-13.75">Links</p>
            <ul className="flex flex-col gap-11.5">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">Shop</a>
              </li>
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="mb-13.75">Help</p>
            <ul className="flex flex-col gap-11.5">
              <li>
                <a href="">Payment Options</a>
              </li>
              <li>
                <a href="">Returns</a>
              </li>
              <li>
                <a href="">Privacy Policies</a>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <p className="pb-13.25">Newsletter</p>
          <form action="" className="">
            <input
              type="text"
              placeholder="Enter Your Email Address"
              className="underline underline-offset-8 mr-2.75"
            />
            <Button className=" underline uppercase underline-offset-8">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
      <p>2023 furino. All rights reverved</p>
    </footer>
  );
}

export default Footer;

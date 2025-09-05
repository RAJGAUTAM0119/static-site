"use client";
import React from "react";
import { notFound } from "next/navigation";
import Data from "../data/data";

const Page = ({ params }: { params: { pages: string } }) => {
  const { pages } = params;

  const pageExists = Data.some((item) => item.name === pages);

  if (!pageExists) {
    notFound();
  }

  return (
    <div>
      <div>
        {Data.map((items) => {
          return (
            items.name === pages && (
              <div key={items.name}>
                <div className="font-semibold font-sans text-3xl w-3xl pt-20 pl-20">
                  {items.heading}
                </div>
                <div className="font-light text-base font-sans w-4xl pt-2 pl-20 text-[20px]">
                  {items.para}
                </div>
              </div>
            )
            //    ( items.name != pages && (
            //         <div key={items.name}>
            //             <div>{Data[0].heading}</div>
            //             <div>{Data[0].para}</div>
            //         </div>
            //     ))
          );
        })}
      </div>
    </div>
  );
};

export default Page;

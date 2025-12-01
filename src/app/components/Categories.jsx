import React from "react";
import Link from "next/link";
export default function Categories() {
  return (
    <div className="h-16sm:px-8 md:px-12 lg:px-32 2xl:px-64">
      <div className="p-4 bg-white h-full">
        <ul className="flex justify-between gap-8 text-md font-medium  cursor-pointer">
          <li><Link href={'/'}>
          Home
          </Link></li>
          <li>State</li>
          <li>Country</li>
          <li>Cricket</li>
          <li>Entertainment</li>
          <li>Business</li>
          <li>Abroad</li>
        </ul>
      </div>
    </div>
  );
}

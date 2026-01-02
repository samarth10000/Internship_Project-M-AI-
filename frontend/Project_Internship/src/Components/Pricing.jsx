import React, { useState } from "react";

export default function PricingPlan() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className=" flex flex-col py-10 sm:py-20 items-center px-2 sm:px-6 bg-white">
      {/* Top Section */}
      <div className="mb-6 px-3 w-full max-w-5xl">
        <span className="px-4 py-1 bg-yellow-200 rounded-full text-gray-800 text-lg font-medium mb-3 block text-center w-fit mx-auto shadow">
          Our pricing
        </span>
        <h1 className="text-2xl sm:text-5xl font-sans font-medium leading-tight text-black text-center mt-4">
          Select the pricing plan that
          <br />
          best suits your needs.
        </h1>
        {/* Toggle Monthly/Yearly */}
        <div className="flex justify-center items-center gap-2 mt-8">
          <div className="flex items-center bg-white px-5 sm:px-7 py-3 rounded-full shadow">
            <button
              className={`${
                !yearly ? "font-bold" : "text-gray-400"
              } text-lg mr-2`}
              onClick={() => setYearly(false)}
            >
              Monthly
            </button>
            <div
              className="mx-2 w-12 h-6 flex items-center bg-gray-200 rounded-full cursor-pointer relative"
              onClick={() => setYearly(!yearly)}
            >
              <div
                className={`bg-black rounded-full w-5 h-5 transition-all duration-300 absolute top-0 ${
                  yearly ? "right-1" : "left-1"
                }`}
              ></div>
            </div>
            <button
              className={`${
                yearly ? "font-bold" : "text-gray-400"
              } text-lg ml-2`}
              onClick={() => setYearly(true)}
            >
              Yearly
            </button>
          </div>
          {yearly && (
            <span className="ml-2 bg-black text-white px-4 py-1 rounded-full text-xs font-semibold rotate-12">
              Save 40%
            </span>
          )}
        </div>
      </div>

      {/* Plans (responsive flex) */}
      <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 mt-10 sm:mt-16 w-full max-w-screen-lg">
        {/* Simplified Plan */}
        <div className="bg-white rounded-2xl w-full lg:w-1/3 shadow p-6 sm:p-8 flex flex-col">
          <h2 className="text-lg sm:text-xl font-medium mb-1 text-gray-900">
            Simplified
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            For individuals and small teams with unlimited trial access.
          </p>
          <div className="text-2xl sm:text-3xl font-semibold mb-0 text-gray-900">
            $19.00
          </div>
          <div className="text-gray-400 text-sm mb-4">Per Month</div>
          <button className="mb-6 border rounded-full py-3 text-base font-medium bg-white hover:bg-gray-100 transition shadow">
            Get started
          </button>
          <ul className="space-y-3 text-base">
            <li className="flex items-center text-black">
              <span className="text-xl mr-2">✔</span>Single Payment
            </li>
            <li className="flex items-center text-gray-400">
              <span className="text-xl mr-2">✔</span>Selling your own items
            </li>
            <li className="flex items-center text-gray-400">
              <span className="text-xl mr-2">✔</span>Powerful integration
            </li>
          </ul>
        </div>

        {/* Basic Plan */}
        <div
          className="bg-white rounded-2xl w-full lg:w-1/3 shadow p-6 sm:p-8 flex flex-col border-2 border-transparent"
          style={{
            boxShadow:
              "0 0 0 4px #dbeafe, 0 0 16px 2px #a7f3d0, 0 0 16px 2px #c7d2fe",
            borderImage: "linear-gradient(90deg, #86efac, #818cf8 60%) 1",
          }}
        >
          <h2 className="text-lg sm:text-xl font-medium mb-1 text-gray-900">
            Basic
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            For individuals and small teams with unlimited trial access.
          </p>
          <div className="text-2xl sm:text-3xl font-semibold mb-0 text-gray-900">
            $3342.00
          </div>
          <div className="text-gray-400 text-sm mb-4">Per Month</div>
          <button className="mb-6 rounded-full py-3 bg-black text-white text-base font-medium hover:bg-gray-900 transition shadow">
            Get started
          </button>
          <ul className="space-y-3 text-base">
            <li className="flex items-center text-black">
              <span className="text-xl mr-2">✔</span>Unlimited Bandwidth
            </li>
            <li className="flex items-center text-black">
              <span className="text-xl mr-2">✔</span>Promotional Tools
            </li>
            <li className="flex items-center text-black">
              <span className="text-xl mr-2">✔</span>Single Payment
            </li>
            <li className="flex items-center text-black">
              <span className="text-xl mr-2">✔</span>Single Payment
            </li>
            <li className="flex items-center text-gray-400">
              <span className="text-xl mr-2">✔</span>Selling your own items
            </li>
            <li className="flex items-center text-gray-400">
              <span className="text-xl mr-2">✔</span>Powerful integration
            </li>
          </ul>
        </div>

        {/* Enhanced Plan */}
        <div className="bg-white rounded-2xl w-full lg:w-1/3 shadow p-6 sm:p-8 flex flex-col">
          <h2 className="text-lg sm:text-xl font-medium mb-1 text-gray-900">
            Enhanced
          </h2>
          <p className="text-gray-400 text-sm mb-6">
            For individuals and small teams with unlimited trial access.
          </p>
          <div className="text-2xl sm:text-3xl font-semibold mb-0 text-gray-900">
            $4800.00
          </div>
          <div className="text-gray-400 text-sm mb-4">Per Month</div>
          <button className="mb-6 border rounded-full py-3 text-base font-medium bg-white hover:bg-gray-100 transition shadow">
            Get started
          </button>
          <ul className="space-y-3 text-base">
            <li className="flex items-center text-black">
              <span className="text-xl mr-2">✔</span>Selling on your own
              conditions
            </li>
            <li className="flex items-center text-gray-400">
              <span className="text-xl mr-2">✔</span>Seamless integrations
            </li>
            <li className="flex items-center text-gray-400">
              <span className="text-xl mr-2">✔</span>Real-time streaming
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

"use client";

import { decrement, increment } from "../redux/counterslice";
import { useAppDispatch, useAppSelector } from "../redux/hooks";

export default function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="bg-pink-300 flex justify-center items-center h-screen">
      <div className="flex flex-col items-center gap-2.5">
        <svg
          onClick={() => dispatch(increment())}
          width="80px"
          height="80px"
          viewBox="0 0 102.4 102.4"
          className="icon"
        >
          <path d="M50.993 38.716c0.724 -0.799 1.758 -0.79 2.478 0.033l27.057 30.922c0.776 0.887 2.124 0.977 3.01 0.201s0.977 -2.124 0.201 -3.01L56.682 35.94c-2.4 -2.743 -6.413 -2.779 -8.851 -0.089L19.753 66.834c-0.791 0.873 -0.725 2.222 0.148 3.013s2.222 0.725 3.013 -0.148z" />
        </svg>

        <div className="w-40 h-40 bg-yellow-100 -500 rounded-3xl shadow-2xl flex items-center justify-center">
          <h1 className="text-6xl font-bold text-gray-800">{count}</h1>
        </div>

        <svg
          onClick={() => dispatch(decrement())}
          className="rotate-180"
          width="80px"
          height="80px"
          viewBox="0 0 102.4 102.4"
        >
          <path d="M50.993 38.716c0.724 -0.799 1.758 -0.79 2.478 0.033l27.057 30.922c0.776 0.887 2.124 0.977 3.01 0.201s0.977 -2.124 0.201 -3.01L56.682 35.94c-2.4 -2.743 -6.413 -2.779 -8.851 -0.089L19.753 66.834c-0.791 0.873 -0.725 2.222 0.148 3.013s2.222 0.725 3.013 -0.148z" />
        </svg>
      </div>
    </div>
  );
}
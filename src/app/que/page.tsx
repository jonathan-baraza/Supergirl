"use client";
import React, { useState } from "react";
import { useWindowSize } from "react-use";
import Confetti from "react-confetti";
import Image from "next/image";

const Que = () => {
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [noCount, setNoCount] = useState<Number>(0);
  const { width, height } = useWindowSize();
  const [noText, setNoText] = useState<Array<String> | null>([
    "Wacha niassume hio ni kibahati mbaya, ...usifinye hio tena 🙄... ",
    "Alaaa, oneni huyu 😂... ",
    "Sisemi tena😂... ",
    "Wewe ni kama kichwa yako imekua mfupa... 😏",
    "Umeamua kusumbua sindio? 🧐 ",
    "Haiya, jaribu tena tuone nani mnoma 😈 ",
    "Naishaaaa 😂, finya bas!",
  ]);
  const handleResponse = (response: boolean) => {
    setAnswer(response);
    if (response === false) {
      setNoCount(Number(noCount) + 1);
    } else {
      setNoCount(0);
    }
  };
  return (
    <div className="h-screen flex items-center w-full justify-center bg-pink-200 flex-col space-y-14">
      {Number(noCount) > 0 && (
        <span className="absolute top-4 text-sm text-center mx-auto w-[50%] lg:text-xl font-serif">
          {noText && noText[Number(noCount) - 1]}
        </span>
      )}
      {answer ? (
        <div className="w-full  h-screen flex items-center justify-center overflow-hidden p-6 ">
          <Confetti width={width} height={height} />
          <div className="font-bold text-2xl lg:text-5xl text-center lg:leading-[70px] -mt-16 lg:mt-2">
            ❤️ Yaaaaaayyy!!!!!❤️ <br />
            Save date
          </div>

          <Image
            height="150"
            width="150"
            alt="Yaaay!"
            src="/nyamz/Yes/1.webp"
            className="absolute w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px] right-2 lg:right-10 top-10 lg:top-10"
          />
          <Image
            height="150"
            width="150"
            alt="Yaaay!"
            src="/nyamz/Yes/2.webp"
            className="absolute bottom-16 lg:bottom-4 left-2 lg:left-[20vw] w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px]"
          />
          <Image
            height="150"
            width="150"
            alt="Yaaay!"
            src="/nyamz/Yes/5.webp"
            className="absolute top-[10vh] lg:top-[20vh] left-[2vw] lg:left-[5vw]  w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px]  "
          />
          <Image
            height="200"
            width="200"
            alt="Yaaay!"
            src="/nyamz/Yes/4.webp"
            className="absolute top-[15vh] lg:top-[10vh] left-[30vw] lg:left-[25vw]  w-[150px]  lg:w-[200px] h-[150px] lg:h-[200px]  "
          />
          <Image
            height="150"
            width="150"
            alt="Yaaay!"
            src="/nyamz/Yes/3.webp"
            className="absolute top-[55vh] lg:top-[30vh] right-[30vw] lg:right-[17vw]  w-[150px]  lg:w-[180px] h-[150px] lg:h-[200px]"
          />
          <Image
            height="150"
            width="150"
            alt="Yaaay!"
            src="/nyamz/Yes/6.webp"
            className="absolute bottom-8 lg:bottom-8 right-2 lg:right-20 w-[100px]  lg:w-[150px] h-[100px] lg:h-[150px]"
          />
        </div>
      ) : (
        <>
          {Number(noCount) > 0 && (
            <Image
              height="150"
              width="150"
              alt="Nkt!"
              src="/nyamz/No/1.webp"
              className="absolute w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px] right-2 lg:right-10 top-10 lg:top-10"
            />
          )}

          {Number(noCount) > 1 && (
            <Image
              height="150"
              width="150"
              alt="Nkt!"
              src="/nyamz/No/2.webp"
              className="absolute bottom-16 lg:bottom-4 left-2 lg:left-[20vw] w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px]"
            />
          )}
          {Number(noCount) > 2 && (
            <Image
              height="150"
              width="150"
              alt="Nkt!"
              src="/nyamz/No/5.webp"
              className="absolute top-[10vh] lg:top-[20vh] left-[2vw] lg:left-[5vw]  w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px] "
            />
          )}
          {Number(noCount) > 3 && (
            <Image
              height="200"
              width="200"
              alt="Nkt!"
              src="/nyamz/No/4.webp"
              className="absolute top-[15vh] lg:top-[1vh] left-[30vw] lg:left-[25vw]  w-[150px]  lg:w-[200px] h-[150px] lg:h-[200px] "
            />
          )}
          {Number(noCount) > 4 && (
            <Image
              height="150"
              width="150"
              alt="Nkt!"
              src="/nyamz/No/3.webp"
              className="absolute top-[65vh] lg:top-[30vh] right-[40vw] lg:right-[17vw]  w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px]"
            />
          )}
          {Number(noCount) > 5 && (
            <Image
              height="150"
              width="150"
              alt="Nkt!"
              src="/nyamz/No/6.webp"
              className="absolute top-[65vh] lg:top-[60vh] right-[6vw] lg:right-[10vw]  w-[80px]  lg:w-[150px] h-[80px] lg:h-[150px]"
            />
          )}

          <div className="font-bold text-2xl lg:text-5xl flex">
            <div className="animate__animated animate__backInLeft animate__slow">
              ❤️ Will you be my valentine
            </div>
            <div className="animate__animated animate__delay-2s animate__heartBeat animate__infinite animate__slow ml-2">
              ❓
            </div>
          </div>

          <div className="flex items-center gap-10 relative">
            <button
              onClick={() => handleResponse(true)}
              className="animate__animated animate__jackInTheBox animate__delay-2s animate__slow px-4 py-2 mt-8 lg:text-2xl bg-pink-500 text-white font-semibold  rounded-full shadow-lg transition-all duration-300 ease-in-out hover:bg-pink-600 hover:shadow-xl hover:scale-105 focus:ring-4 focus:ring-pink-300"
            >
              Yes, Ofcourse! 😍
            </button>
            {Number(noCount) < 7 ? (
              <button
                onClick={() => handleResponse(false)}
                className="animate__animated animate__jackInTheBox animate__delay-2s animate__slow px-4 py-2 mt-8 lg:text-2xl bg-gray-500 text-white font-semibold  rounded-full shadow-lg transition-all duration-300 ease-in-out hover:bg-gray-600 hover:shadow-xl hover:scale-105 focus:ring-4 focus:ring-pink-300"
              >
                No 💔
              </button>
            ) : (
              <Image
                height="150"
                width="150"
                alt="Patikana!"
                src="/nyamz/No/8.webp"
                className="m-0 -mt-6 w-[80px] lg:w-[150px] h-[80px] lg:h-[150px]"
              />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Que;

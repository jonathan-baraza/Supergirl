"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";
import { useEffect, useRef } from "react";

const Main = () => {
  const router = useRouter();
  const hasSent = useRef(false);
  const getVisitInfo = () => {
    //timestamp
    const timestamp = new Date().toLocaleString("en-GB", {
      timeZone: "Africa/Nairobi",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const ua = navigator.userAgent;

    //device type
    const deviceType = /tablet|ipad/i.test(ua)
      ? "Tablet"
      : /mobi|android/i.test(ua)
        ? "Mobile"
        : "Desktop";

    return {
      timestamp,
      deviceType,
    };
  };

  const handleSendMail = async () => {
    const { timestamp, deviceType } = getVisitInfo();

    //get location
    const res = await fetch("https://ipapi.co/json/");
    const data = await res.json();
    const location = data?.city || "";

    //send email
    var templateParams = {
      title: timestamp,
      name: timestamp,
      message: `${deviceType}, ${location}`,
    };

    // Init emailjs
    emailjs.init({
      publicKey: "xZblObiCVSO7BSAOv",
    });

    emailjs.send("service_obcyjog", "template_2qauhv9", templateParams);
  };

  useEffect(() => {
    if (hasSent.current) return;

    hasSent.current = true;
    try {
      handleSendMail();
    } catch (error) {}
  }, []);
  return (
    <div
      className="h-screen flex items-center justify-center  w-full flex-col text-[#e3b737] space-y-14 font-bold text-3xl lg:text-5xl"
      style={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}
    >
      <div className="-mt-12 lg:mt-0  relative bg-[url('/nyamz/three.jpeg')] bg-no-repeat bg-cover bg-top  h-[70vh] lg:h-[80vh] w-[90vw] lg:w-[40vw] boxy rounded-3xl">
        <span className="absolute -right-4 -top-4 lg:-right-12 lg:-top-8 z-50 scale-150 animate__animated animate__rollIn animate__slow text-5xl lg:text-8xl">
          <span className="scale-150">🎀</span>
        </span>
        <div
          className="absolute inset-0 flex items-center justify-center flex-col gap-12 px-6 rounded-3xl"
          style={{ backgroundColor: "rgba(0,0,0,0.65)" }}
        >
          <div className="animate__animated animate__slideInDown animate__slow text-center">
            Your mere presence makes my whole world disappear...❤️
          </div>
          <div className="animate__animated animate__slideInUp animate__slow text-center">
            I have one question for you
          </div>

          <button
            onClick={() => router.push("/que")}
            className="animate__animated animate__jackInTheBox animate__delay-5s animate__slow px-4 py-2 mt-8 text-base lg:text-2xl bg-pink-500 text-white font-semibold  rounded-full shadow-lg transition-all duration-300 ease-in-out hover:bg-pink-600 hover:shadow-xl hover:scale-105 focus:ring-4 focus:ring-pink-300"
          >
            Continue...
          </button>
        </div>
      </div>
    </div>
  );
};

export default Main;

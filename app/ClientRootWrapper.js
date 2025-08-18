"use client"

import { useEffect } from "react";
import { toast, ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ClientRootWrapper({ children }) {
  useEffect(() => {
    const handleError = (event) => {
      const error = event?.error || event?.reason || {};
      const message = error.message || error.toString();

      if (message.includes("statusCode: 401")) {
        toast.error("Payment unsuccessful because of bank internal KYC issue", {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "light",
          transition: Bounce,
        });
      }
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleError);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleError);
    };
  }, []);

  return (
    <>
      {children}
      <ToastContainer />
    </>
  );
}

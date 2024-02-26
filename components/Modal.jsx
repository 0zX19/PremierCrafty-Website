import React from "react";

const Modal = (props) => {
  return (
    <dialog id={props?.id} className="modal outline-none">
      <form
        method="dialog"
        className="absolute w-full h-full modal-backdrop backdrop-blur-sm outline-none drop-shadow-lg"
      >
      </form>
      {props?.children}
    </dialog>
  );
};

export default Modal;
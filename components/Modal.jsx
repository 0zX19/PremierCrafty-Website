import React from "react";

const Modal = (props) => {
  return (
    <dialog id={props?.id} className="modal outline-none">
      <form
        method="dialog"
        className="absolute w-full h-full modal-backdrop outline-none drop-shadow-lg"
      >
        <button>close</button>
      </form>
      {props?.children}
    </dialog>
  );
};

export default Modal;
import { useEffect, useRef, useState } from "react";
import { X } from "./Icon";

/**
 *
 * @param {React.DetailedHTMLProps<React.DialogHTMLAttributes<HTMLDialogElement>, HTMLDialogElement> & { onClose?: () => void, open: boolean, dialogClassName?: string, mainClassName?: string, buttonClassName?: string }} props
 * @returns
 */

const Modal = (props) => {
  const { onClose, dialogClassName, mainClassName, buttonClassName, open } =
    props;

  const selfRef = useRef(null);
  const opens = typeof open === "boolean" ? open : false;
  const [isOpen, setIsOpen] = useState(opens);

  useEffect(() => {
    setIsOpen(opens);
  }, [opens]);

  /**
   * @param {Event | undefined} e
   */
  const handleClose = (e) => {
    setIsOpen(false);
    onClose && e ? onClose(e) : onClose();
  };

  /**
   * @param {Event} e
   */
  const handleIsClose = (e) => {
    e.preventDefault();
    if (e.target === selfRef.current) {
      handleClose(e);
    }
  };

  return (
    <dialog
      {...props}
      id="modal"
      className={`modal outline-none ${dialogClassName || ""}`}
      onClose={handleIsClose}
      open={isOpen}
      onMouseDown={handleIsClose}
    >
      <form
        method="dialog"
        className={`modal-backdrop absolute h-full w-full outline-none drop-shadow-lg backdrop-blur-sm ${mainClassName || ""}`}
        ref={selfRef}
      />

      <div className={`rounded-lg bg-white p-8 lg:w-2/4 ${buttonClassName}`}>
        <div className="flex w-full justify-end">
          <button type="button" className="w-fit" onClick={handleClose}>
            <X className="h-7 w-7 text-red-500" />
          </button>
        </div>
        {props.children}
      </div>
    </dialog>
  );
};

export default Modal;

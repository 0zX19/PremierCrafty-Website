import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { X } from "./Icon";

/**
 *
 * @param {Omit<React.DetailedHTMLProps<React.DialogHTMLAttributes<HTMLDialogElement>, HTMLDialogElement>, "onClose"> & { setOpen?: (value: boolean) => void, onClose?: () => void, open: boolean, dialogClassName?: string, mainClassName?: string, buttonClassName?: string }} props
 */
const Modal = (props) => {
  const {
    onClose,
    dialogClassName,
    mainClassName,
    buttonClassName,
    open: eventOpen,
    setOpen: eventSetOpen,
  } = props;

  const selfRef = useRef(null);

  const [stateOpen, setStateOpen] = useState(true);

  const setOpen =
    typeof eventSetOpen === "function" ? eventSetOpen : setStateOpen;
  const open = typeof eventOpen === "boolean" ? eventOpen : stateOpen;

  useEffect(() => {
    setOpen(open);
  }, [open, setOpen]);

  /**
   * @param {Event | undefined} e
   */
  const handleClose = (e) => {
    setOpen(false);

    if (onClose) {
      if (e) {
        onClose(e);
      } else {
        onClose();
      }
    }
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
      id="modal"
      {...props}
      className={cn("modal outline-none", dialogClassName || "")}
      onClose={handleIsClose}
      open={open}
      onMouseDown={handleIsClose}
    >
      <form
        method="dialog"
        className={cn(
          "modal-backdrop absolute h-full w-full outline-none",
          mainClassName || "",
        )}
        ref={selfRef}
      />

      <div className={`rounded-lg bg-white p-8 lg:w-2/4 ${buttonClassName}`}>
        <div className="flex w-full justify-end">
          <button
            type="button"
            className="w-fit"
            onClick={handleClose}
          >
            <X className="h-7 w-7 text-red-500" />
          </button>
        </div>
        {props.children}
      </div>
    </dialog>
  );
};

export default Modal;

import Typewriter from "typewriter-effect";

function Type() {
  /**
   * @type {import("typewriter-effect").Options}
   */
  const options = {
    strings: [
      "Craft Your Creativity",
      "Cheap",
      "Choosen",
      "Accurately",
      "Quickly",
    ],
    autoStart: true,
    loop: true,
    deleteSpeed: 60,
    cursor: "_",
    cursorClassName: "cursor",
  };

  return <Typewriter options={{ ...options }} />;
}

export default Type;

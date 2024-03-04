import { animated } from "@react-spring/web";
import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  /**
   * @type {import("typewriter-effect").Options}
   */
  const options = {
    strings: ["Craft Your Creativity", "Cheap", "Choosen", "Accurately"],
    autoStart: true,
    loop: true,
    deleteSpeed: 60,
    cursor: "_",
  };

  return <Typewriter options={{ ...options }} />;
}

export default Type;

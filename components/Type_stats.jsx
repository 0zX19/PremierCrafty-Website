import { animated } from "@react-spring/web";
import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  /**
   * @type {import("typewriter-effect").Options}
   */
  const options = {
    strings: ["CRAFTING YOUR DREAM with PREMIER CRAFTY. SOLVING with HEART."],
    autoStart: true,
    loop: true,
    deleteSpeed: 70,
    cursor: "|",
  };

  return <Typewriter options={{ ...options }} />;
}

export default Type;

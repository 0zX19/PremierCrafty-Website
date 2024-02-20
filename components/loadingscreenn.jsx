import React from "react";
function loadingscreenn(props) {
  return <div id={props.load ? "preloader" : "loadingscreennloader-none"}></div>;
}

export default loadingscreenn;

import { Global } from "@emotion/react";

const Fonts = () => (
  <Global
    styles={`
      @font-face {
        font-family: "Hiragino Sans";
        src: url("./assets/font/Hiragino-Sans-GB-W6.ttf") format ("truetype");
        font-weight: bold
      }   
      @font-face {
        font-family: "Hiragino Maru Gothic ProN";
        src: url("./assets/font/Hiragino-Maru-Gothic-ProN-W4.otf") format ("truetype");
        font-weight: bold
      }       
      `}
  />
);

export default Fonts;

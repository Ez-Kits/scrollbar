import { defineDemo } from "ez-demo";
import "~/look.css";
import Article from "./connect-your-elements/Article";

export default defineDemo({
  tabs: [
    {
      title: "Your own elements",
      hint: "The track and the thumb are elements of the page. Drag the thumb, or scroll the text.",
      run: (stage) => void stage.mount(Article),
    },
  ],
});

import { defineDemo } from "ez-demo";
import "~/look.css";
import Article from "./place-it-yourself/Article";

export default defineDemo({
  tabs: [
    {
      title: "On the left",
      hint: "The scrollbar stands on the left. Drag it.",
      run: (stage) => void stage.mount(Article),
    },
  ],
});

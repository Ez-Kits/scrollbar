import { defineDemo } from "ez-demo";
import "~/look.css";
import Board from "./show-both/Board";
import Gallery from "./show-only-one-scrollbar/Gallery";

export default defineDemo({
  tabs: [
    {
      title: "Only one",
      hint: "Drag the scrollbar to move along the picture.",
      run: (stage) => void stage.mount(Gallery),
    },
    {
      title: "Both",
      hint: "This picture is too wide and too high, so it has two scrollbars.",
      run: (stage) => void stage.mount(Board),
    },
  ],
});

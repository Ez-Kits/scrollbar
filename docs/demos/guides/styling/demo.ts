import { defineDemo } from "ez-demo";
import "~/look.css";
import Article from "./installation/wrap-your-content/Article";

export default defineDemo({
  tabs: [
    {
      title: "Style the scrollbar",
      hint: "Point at the thumb, drag it, or make the text short enough to need no scrollbar.",
      run(stage) {
        const area = stage.mount(Article);
        const button = stage.button("Show 4 lines", () => {
          const few = area.classList.toggle("few");
          button.textContent = few ? "Show 50 lines" : "Show 4 lines";
        });
      },
    },
  ],
});

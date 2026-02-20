import "@company/ght-framework/ght-framework.css";
import { GHTAutoComplete, GHTPanel } from "@company/ght-framework";

const panel = new GHTPanel({
    title: "My Panel",
});

document.getElementById("my-button").addEventListener("click", () => {
    panel.toggle();
});
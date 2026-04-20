/**
 * GHTFeedback
 * -----------
 * Feedback system integrated with GHTPanel and GHTDropdown.
 *
 * PURPOSE:
 * - Provide structured feedback submission UI.
 * - Support issue reporting, feature suggestions, and generic feedback.
 * - Allow file uploads (multiple).
 * - Allow screenshot capture via Screen Capture API.
 *
 * DEPENDENCIES:
 * - GHTPanel
 * - GHTDropdown (window.GHT.dropdown)
 * - GHTLanguage (window.GHT.langHandler)
 *
 * CONFIG:
 * {
 *   selector: string,                  // Toggle button selector
 *   feedbackModes: string[],           // ["issue","feature","other"]
 *   onSubmited: function(payload),     // Callback on submit
 *   iframe: string|null,               // Optional iframe id
 *   selectorOnClick: function|null,
 *   optionsContainerSelector: string|null
 * }
 *
 * SUBMIT PAYLOAD FORMAT:
 * {
 *   type: "issue" | "feature" | "other",
 *   text: string,
 *   images: [
 *     {
 *       base64: string,
 *       name: string,
 *       extension: string
 *     }
 *   ]
 * }
 *
 * IMAGE STORAGE:
 * - Images are stored in memory arrays:
 *   imgIssueArray
 *   imgFeatureArray
 *   imgOtherArray
 *
 * SCREENSHOT:
 * - Uses navigator.mediaDevices.getDisplayMedia()
 * - Captures browser tab
 * - Returns PNG base64
 *
 * LIMITATIONS:
 * - No server submission logic included.
 * - No file size validation.
 * - No image type validation.
 * - No memory cleanup on panel close (unless manually cleared).
 *
 * IMPORTANT:
 * - onSubmited must handle server communication.
 * - clearPanel(type) should be called after successful submission.
 *
 */

import { ghtI18n } from "../i18n/index.js";
import { GHTPanel } from "./GHTPanel.js";
export class GHTFeedback {
  constructor({
    selector = ".ght-feedback-toggle",
    feedbackModes = ["issue", "feature", "other"],
    onSubmited = null,
    iframe = null,
    surveyContent = null,
    width = "350px",
  }) {
    this.feedbackModes = feedbackModes;
    this.selector = selector;
    this.onSubmited = onSubmited;
    this.iframe = iframe;
    this.feedbackPanel = null;
    this.defaultSelected = feedbackModes[0] || "issue";
    this.filesArray = [];
    this.surveyContent = surveyContent;
    this.width = width;
    this.maxFileSize = 5 * 1024 * 1024;
    this.init();
  }

  init() {
    var feedbackSelector = null;

    if (this.surveyContent) {
      this.surveyContent?.questions?.forEach((question) => {
        question.id = this.#generateUniqueId();
      });
    }

    if (this.iframe) {
      let _iframe = document.getElementById(this.iframe);
      let iframeDoc = _iframe.contentDocument || _iframe.contentWindow.document;
      feedbackSelector = iframeDoc.querySelector(this.selector);
    } else {
      feedbackSelector = document.querySelector(this.selector);
    }

    if (feedbackSelector) {
      this.feedbackPanel = new GHTPanel({
        width: this.width,
        title: ghtI18n.t("feedback"),
        contentHTML: "",
        blockUserInteraction: false,
        position: "right",
        keyboard: true,
        onClosed: () => {},
      });

      this.feedbackPanel.setContentHTML(this.#renderFeedback());
      this.feedbackPanel.setFooterHTML(this.#renderFeedbackFooter());

      feedbackSelector.addEventListener("click", (e) => {
        e.preventDefault();
        this.feedbackPanel.toggle();
      });
    }
  }

  #renderFeedback() {
    const container = document.createElement("div");
    const feedbackOptions = document.createElement("div");

    feedbackOptions.classList.add("ght-mb-12");

    const title = document.createElement("div");

    title.classList.add(
      "ght-display-flex",
      "ght-justify-center",
      "ght-display-direction-column",
      "ght-align-center",
      "ght-mb-12",
    );

    const body = document.createElement("div");

    title.innerHTML = `
      <span class="ght-mb-12 ght-feedback-title-btn-icon"> 
          <i class="ght-icons ght-icons-bug ght-title-icon"></i>  
      </span>

      <div class="ght-text-bold ght-feedback-title">
        Report an issue
      </div>
    `;

    feedbackOptions.innerHTML = `

      <div class="ght-select-wrapper">        
        <select class="ght-select">
          ${this.feedbackModes
            .map((mode) => {
              let selected = mode === this.defaultSelected ? "selected" : "";

              let icon = "";
              let label = "";
              switch (mode) {
                case "issue":
                  icon = "ght-icons-bug";
                  label = ghtI18n.t("report_issue");
                  break;
                case "feature":
                  icon = "ght-icons-tools";
                  label = ghtI18n.t("suggest_feature");
                  break;
                case "other":
                  icon = "ght-icons-feedback";
                  label = ghtI18n.t("my_feedback");
                  break;
                default:
                  break;
              }
              return `
                <option ${selected} value="${mode}">                
                  ${label}
                </option>
              `;
            })
            .join("")}
        </select>        
      </div>
    `;

    let surveyText = this.surveyContent?.exampleText;

    body.innerHTML = `

    <div class="ght-feedback-main-content">

      <div class="ght-row">       
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-textarea-wrapper">      
              <label class="ght-textarea-label">${ghtI18n.t(
                "issue",
              )}</label>
              <textarea maxlength="500" class="ght-textarea" style="height: 150px;"></textarea>
              <div class="ght-display-flex ght-justify-between">
                <div class="ght-display-flex ght-justify-right">
                </div>
                <div class="ght-display-flex ght-justify-right">
                  <label class="ght-textarea-counter">0/200</label>
                </div>  
              </div>
            </div>
          </div>
      </div>

      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-input-file-wrapper">
              <input type="file" accept="image/*, .gif, .pdf" class="ght-input-file ght-feedback-input-file" multiple>
            </div>
        </div>
      </div>

      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0 ght-display-flex ght-justify-center">
          <span>${ghtI18n.t("or")}</span>
        </div>
      </div>

      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <button type="button" class="ght-btn ght-btn-secondary ght-feedback-btn-screenshot">${ghtI18n.t(
            "take_screenshot",
          )}</button>
        </div>
      </div>

      <div class="ght-row ght-mt-20">
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-display-flex ght-justify-center ght-display-direction-column ght-gap-12 ght-feedback-img-preview">
          </div>
        </div>      
      </div>     

    </div>  
  
    <div class="ght-feedback-main-content-survey ght-hidden ght-width-100">

      <div class="ght-row ght-mt-20 ght-mb-20">
        <div class="ght-col-12 ght-spacing-0">
          <span class="ght-text-bold">${surveyText}</span>
        </div>
      </div>

      ${this.surveyContent?.questions
        .map((question, index) => {
          if (question?.type === "rating") {
            return `
            <div class="ght-row ght-mb-20">
              <div class="ght-col-12 ght-spacing-0">
                <label class="ght-textarea-label">${question.label}</label>
                <div data-question-id="${question.id}" class="ght-feedback-survey-rating-wrapper">
                  <span class="ght-feedback-survey-rating">1</span>
                  <span class="ght-feedback-survey-rating">2</span>
                  <span class="ght-feedback-survey-rating">3</span>
                  <span class="ght-feedback-survey-rating">4</span>
                  <span class="ght-feedback-survey-rating">5</span>
                </div>
              </div>
            </div>
          `;
          } else {
            return "";
          }
        })
        .join("")}  

    </div> 

    `;

    container.appendChild(title);
    container.appendChild(feedbackOptions);
    container.appendChild(body);

    const btnScreenshot = container.querySelector(
      ".ght-feedback-btn-screenshot",
    );
    const ghtFeedbackImgPreview = container.querySelector(
      ".ght-feedback-img-preview",
    );
    const selectType = container.querySelector(".ght-select");
    const inputFile = container.querySelector(".ght-input-file");
    const titleText = title.querySelector(".ght-feedback-title");
    const titleIcon = title.querySelector(".ght-title-icon");
    const label = body.querySelector(".ght-textarea-label");
    const mainContent = container.querySelector(".ght-feedback-main-content");
    const survey = container.querySelector(".ght-feedback-main-content-survey");
    const surveyRating = survey.querySelectorAll(".ght-feedback-survey-rating");

    inputFile.addEventListener("change", (event) => {
      const files = event.target.files;
      const file = files[0];

      if (file && file.size > this.maxFileSize) {
        alert(
          ghtI18n.t("file_size_exceeded") + " (5mb)",
        );
        inputFile.value = "";
        return;
      }

      if (files.length > 0) {
        Array.from(files).forEach((file) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            let id = this.#generateUniqueId();

            this.filesArray.push({
              base64: e.target.result,
              name: id,
              extension: file.name.split(".").pop(),
              text: file.name,
            });

            if (
              file.name.split(".").pop() === "png" ||
              file.name.split(".").pop() === "jpg" ||
              file.name.split(".").pop() === "jpeg" ||
              file.name.split(".").pop() === "gif"
            ) {
         
              const fileContainer = document.createElement("div");
              fileContainer.classList.add("ght-feedback-file-preview-item");
              const imgContainer = document.createElement("div");
              imgContainer.classList.add("ght-feedback-img-preview-item");
              const img = document.createElement("img");
              img.classList.add("ght-feedback-img");
              img.src = e.target.result;
              img.setAttribute("data-img-preview", "true");
              img.setAttribute("data-ght-feedback-img-id", id);
              imgContainer.appendChild(img);
              fileContainer.appendChild(imgContainer);
              const fileName = document.createElement("span");
              fileName.classList.add("ght-text-ellipsis", "ght-feedback-file-name");
              fileName.textContent = file.name;
              fileContainer.appendChild(fileName);
              const deleteFileContainer = document.createElement("div");
              const deleteIcon = document.createElement("i");
              deleteIcon.classList.add("ght-icons", "ght-icons-delete");
              deleteIcon.setAttribute("data-ght-feedback-img-id", id);
              deleteIcon.addEventListener("click", (event) => {
                const imgId = event.currentTarget.getAttribute(
                  "data-ght-feedback-img-id",
                );
                const imgIndex = this.filesArray.findIndex(
                  (img) => img.name === imgId,
                );
                if (imgIndex !== -1) {
                  this.filesArray.splice(imgIndex, 1);
                }
                ghtFeedbackImgPreview.removeChild(fileContainer);
              });

              deleteFileContainer.appendChild(deleteIcon);
              fileContainer.appendChild(deleteFileContainer);
              ghtFeedbackImgPreview.appendChild(fileContainer);

            } else {

              const fileContainer = document.createElement("div");
              fileContainer.classList.add("ght-feedback-file-preview-item");

              const fileIcon = document.createElement("i");
              fileIcon.classList.add(
                "ght-icons",
                "ght-icons-files",
                "ght-feedback-file-icon",
              );

                const fileName = document.createElement("span");

              fileName.classList.add("ght-text-ellipsis", "ght-feedback-file-name");
              fileName.textContent = file.name;

              const deleteFileContainer = document.createElement("div");
              const deleteIcon = document.createElement("i");
              deleteIcon.classList.add("ght-icons", "ght-icons-delete");
              deleteIcon.setAttribute("data-ght-feedback-img-id", id);
              deleteIcon.addEventListener("click", (event) => {
                const imgId = event.currentTarget.getAttribute(
                  "data-ght-feedback-img-id",
                );
                const imgIndex = this.filesArray.findIndex(
                  (img) => img.name === imgId,
                );
                if (imgIndex !== -1) {
                  this.filesArray.splice(imgIndex, 1);
                }
                ghtFeedbackImgPreview.removeChild(fileContainer);
              });

              deleteFileContainer.appendChild(deleteIcon);
              fileContainer.appendChild(fileIcon);
              fileContainer.appendChild(fileName);
              fileContainer.appendChild(deleteFileContainer);
              ghtFeedbackImgPreview.appendChild(fileContainer);             
            }
          };
          reader.readAsDataURL(file);
          inputFile.value = "";
        });
      }
    });

    btnScreenshot.addEventListener("click", () => {
      this.feedbackPanel.toggle();

      this.#takeScreenshot()
        .then((base64) => {
          this.feedbackPanel.toggle();

          let id = this.#generateUniqueId();
          let text = `screenshot-${new Date().toISOString()}.png`;

          this.filesArray.push({
            base64: base64,
            name: id,
            extension: "png",
            text: text,
          });

          const fileContainer = document.createElement("div");
          fileContainer.classList.add("ght-feedback-file-preview-item");
          const imgContainer = document.createElement("div");
          imgContainer.classList.add("ght-feedback-img-preview-item");
          const img = document.createElement("img");
          img.classList.add("ght-feedback-img");
          img.src = base64;
          img.setAttribute("data-img-preview", "true");
          img.setAttribute("data-ght-feedback-img-id", id);
          imgContainer.appendChild(img);
          fileContainer.appendChild(imgContainer);
          const fileName = document.createElement("span");
          fileName.classList.add("ght-text-ellipsis", "ght-feedback-file-name");
          fileName.textContent = text;
          fileContainer.appendChild(fileName);
          const deleteFileContainer = document.createElement("div");
          const deleteIcon = document.createElement("i");
          deleteIcon.classList.add("ght-icons", "ght-icons-delete");
          deleteIcon.setAttribute("data-ght-feedback-img-id", id);
          deleteIcon.addEventListener("click", (event) => {
            const imgId = event.currentTarget.getAttribute(
              "data-ght-feedback-img-id",
            );
            const imgIndex = this.filesArray.findIndex(
              (img) => img.name === imgId,
            );
            if (imgIndex !== -1) {
              this.filesArray.splice(imgIndex, 1);
            }
            ghtFeedbackImgPreview.removeChild(fileContainer);
          });

          deleteFileContainer.appendChild(deleteIcon);
          fileContainer.appendChild(deleteFileContainer);
          ghtFeedbackImgPreview.appendChild(fileContainer);

        })
        .catch((err) => {
          this.feedbackPanel.toggle();

          if (err.name !== "NotAllowedError") {
            console.error("Screenshot error:", err);
          }
        });
    });

    selectType.addEventListener("change", (event) => {
      this.defaultSelected = event.target.value;
      switch (this.defaultSelected) {
        case "issue":
          titleText.textContent =
            ghtI18n.t("report_issue");
          label.textContent = ghtI18n.t("issue");
          titleIcon.className = "ght-icons ght-icons-bug ght-title-icon";

          mainContent.classList.remove("ght-hidden");
          survey.classList.add("ght-hidden");

          break;
        case "feature":
          titleText.textContent =
            ghtI18n.t("suggest_feature");
          label.textContent = ghtI18n.t("feature");
          titleIcon.className = "ght-icons ght-icons-tools ght-title-icon";

          mainContent.classList.remove("ght-hidden");
          survey.classList.add("ght-hidden");

          break;
        case "other":
          titleText.textContent =
            ghtI18n.t("my_feedback");
          label.textContent = ghtI18n.t("other");
          titleIcon.className = "ght-icons ght-icons-feedback ght-title-icon";

          mainContent.classList.add("ght-hidden");
          survey.classList.remove("ght-hidden");

          break;
      }
    });

    surveyRating.forEach((rating) => {
      rating.addEventListener("click", (event) => {
        let parent = event.target.parentElement;
        let id = parent.getAttribute("data-question-id");

        parent.querySelectorAll(".ght-feedback-survey-rating").forEach((r) => {
          r.classList.remove("ght-selected");
        });

        this.surveyContent.questions = this.surveyContent.questions.map((q) => {
          if (q.id === id) {
            q.value = event.target.textContent;
          }
          return q;
        });

        event.currentTarget.classList.add("ght-selected");
      });
    });

    return container;
  }

  #renderFeedbackFooter() {
    const btnSubmit = document.createElement("button");
    btnSubmit.classList.add(
      "ght-btn",
      "ght-btn-primary",
      "ght-feedback-btn-submit",
    );
    btnSubmit.setAttribute("type", "button");
    btnSubmit.innerHTML = ghtI18n.t("submit");

    btnSubmit.addEventListener("click", () => {
      const text = this.feedbackPanel.content
        .querySelector("textarea")
        .value.trim();

      if (this.defaultSelected !== "other") {
        if (text.length === 0) {
          this.feedbackPanel.content
            .querySelector("textarea")
            .classList.add("ght-input-required");
          return;
        }
      }

      if (this.onSubmited) {
        this.onSubmited({
          type: this.defaultSelected,
          images: this.filesArray,
          text:
            this.defaultSelected === "other"
              ? JSON.stringify(this.surveyContent)
              : text,
        });
      }
    });

    return btnSubmit;
  }

  #takeScreenshot() {
    return new Promise((resolve, reject) => {
      if (navigator.mediaDevices?.getDisplayMedia) {
        navigator.mediaDevices
          .getDisplayMedia({
            video: {
              displaySurface: "browser",
              preferCurrentTab: true,
            },
          })
          .then((stream) => {
            const video = document.createElement("video");
            video.onloadedmetadata = () => {
              video.play();
              requestAnimationFrame(() => {
                const canvas = document.createElement("canvas");
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                canvas.getContext("2d").drawImage(video, 0, 0);
                stream.getTracks().forEach((track) => track.stop());          
                resolve(canvas.toDataURL("image/png"));
              });
            };
            video.srcObject = stream;
          })
          .catch(reject);
      } else {
        reject(new Error("Screen Capture API no soportada"));
      }
    });
  }

  #generateUniqueId() {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
      (
        c ^
        (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
      ).toString(16),
    );
  }

  close() {
    if (this.feedbackPanel) {
      this.feedbackPanel.hide();
    }
  }

  clear() {
    this.feedbackPanel.content.querySelector("textarea").value = "";
    this.filesArray = [];
    const imgPreview = this.feedbackPanel.content.querySelector(
      ".ght-feedback-img-preview",
    );
    imgPreview.innerHTML = "";

    const ratingElements = this.feedbackPanel.content.querySelectorAll(
      ".ght-feedback-survey-rating",
    );

    ratingElements.forEach((r) => r.classList.remove("ght-selected"));

    this.feedbackPanel.content.querySelector(".ght-feedback-input-file").value =
      "";
  }
}
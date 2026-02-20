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
export class GHTFeedback {
  constructor({
    selector = ".ght-feedback-toggle",
    feedbackModes = ["issue", "feature", "other", "survey"],
    onSubmited = null,
    iframe = null,
    selectorOnClick = null,
    optionsContainerSelector = null,
  }) {
    this.imgIssueArray = [];
    this.imgFeatureArray = [];
    this.imgOtherArray = [];
    this.feedbackModes = feedbackModes;
    this.selector = selector;
    this.issuePanel = null;
    this.featurePanel = null;
    this.otherPanel = null;
    this.onSubmited = onSubmited;
    this.iframe = iframe;
    this.selectorOnClick = selectorOnClick;
    this.optionsContainerSelector = optionsContainerSelector;
    this.init();
  }

  init() {
    var feedbackSelector = null;

    if (this.iframe) {
      let _iframe = document.getElementById(this.iframe);
      let iframeDoc = _iframe.contentDocument || _iframe.contentWindow.document;
      feedbackSelector = iframeDoc.querySelector(this.selector);
    } else {
      feedbackSelector = document.querySelector(this.selector);
    }

    if (feedbackSelector) {
      const dropdownMenu = document.createElement("div");
      dropdownMenu.classList.add("ght-dropdown-menu");

      this.feedbackModes.forEach((mode) => {
        if (mode === "issue") {
          const dropdownIssueItem = document.createElement("div");
          dropdownIssueItem.classList.add("ght-dropdown-item");
          dropdownIssueItem.innerHTML = `
            <i class="ght-icons ght-icons-bug"></i>
            ${window.GHT.langHandler.translate("report_issue")}
          `;

          this.issuePanel = new GHTPanel({
            width: "300px",
            title: window.GHT.langHandler.translate("report_issue"),
            contentHTML: "",
            blockUserInteraction: false,
            position: "right",
            keyboard: true,
            onClosed: () => {},
          });

          this.issuePanel.setContentHTML(this._renderIssuePanel());
          const btnIssueSubmit = document.createElement("button");
          btnIssueSubmit.classList.add(
            "ght-btn",
            "ght-btn-primary",
            "ght-feedback-btn-submit",
          );
          btnIssueSubmit.setAttribute("type", "button");
          btnIssueSubmit.innerHTML =
            window.GHT.langHandler.translate("submit_issue");

          btnIssueSubmit.addEventListener("click", () => {
            const issueText = this.issuePanel.content
              .querySelector("textarea")
              .value.trim();

            if (issueText.length === 0) {
              this.issuePanel.content
                .querySelector("textarea")
                .classList.add("ght-input-required");
              return;
            }

            if (this.onSubmited) {
              this.onSubmited({
                type: "issue",
                images: this.imgIssueArray,
                text: issueText,
              });
            }
          });

          this.issuePanel.setFooterHTML(btnIssueSubmit);

          dropdownIssueItem.addEventListener("click", () => {
            if (this.featurePanel) {
              this.featurePanel.hide();
            }

            if (this.otherPanel) {
              this.otherPanel.hide();
            }

            this.issuePanel.toggle();
            dropdownMenu.style.display = "none";
          });
          dropdownMenu.appendChild(dropdownIssueItem);
        }

        if (mode === "feature") {
          const dropdownFeatureItem = document.createElement("div");
          dropdownFeatureItem.classList.add("ght-dropdown-item");
          dropdownFeatureItem.innerHTML = `
            <i class="ght-icons ght-icons-tools"></i>
            ${window.GHT.langHandler.translate("suggest_feature")}
          `;

          this.featurePanel = new GHTPanel({
            width: "300px",
            title: window.GHT.langHandler.translate("suggest_feature"),
            contentHTML: "",
            blockUserInteraction: false,
            position: "right",
            keyboard: true,
            onClosed: () => {},
          });

          this.featurePanel.setContentHTML(this._renderFeaturePanel());

          const btnFeatureSubmit = document.createElement("button");
          btnFeatureSubmit.classList.add(
            "ght-btn",
            "ght-btn-primary",
            "ght-feedback-btn-submit",
          );
          btnFeatureSubmit.setAttribute("type", "button");
          btnFeatureSubmit.innerHTML =
            window.GHT.langHandler.translate("submit_suggestion");

          btnFeatureSubmit.addEventListener("click", () => {
            const featureText = this.featurePanel.content
              .querySelector("textarea")
              .value.trim();

            if (featureText.length === 0) {
              this.featurePanel.content
                .querySelector("textarea")
                .classList.add("ght-input-required");
              return;
            }

            if (this.onSubmited) {
              this.onSubmited({
                type: "feature",
                images: this.imgFeatureArray,
                text: featureText,
              });
            }
          });

          this.featurePanel.setFooterHTML(btnFeatureSubmit);

          dropdownFeatureItem.addEventListener("click", () => {
            if (this.issuePanel) {
              this.issuePanel.hide();
            }

            if (this.otherPanel) {
              this.otherPanel.hide();
            }

            this.featurePanel.toggle();
            dropdownMenu.style.display = "none";
          });

          dropdownMenu.appendChild(dropdownFeatureItem);
        }

        if (mode === "other") {
          const dropdownOtherItem = document.createElement("div");
          dropdownOtherItem.classList.add("ght-dropdown-item");
          dropdownOtherItem.innerHTML = `
            <i class="ght-icons ght-icons-feedback"></i>
            ${window.GHT.langHandler.translate("my_feedback")}
          `;

          this.otherPanel = new GHTPanel({
            width: "300px",
            title: window.GHT.langHandler.translate("my_feedback"),
            contentHTML: "",
            blockUserInteraction: false,
            position: "right",
            keyboard: true,
            onClosed: () => {},
          });

          const btnOtherSubmit = document.createElement("button");
          btnOtherSubmit.classList.add(
            "ght-btn",
            "ght-btn-primary",
            "ght-feedback-btn-submit",
          );
          btnOtherSubmit.setAttribute("type", "button");
          btnOtherSubmit.innerHTML =
            window.GHT.langHandler.translate("submit_feedback");

          btnOtherSubmit.addEventListener("click", () => {
            const otherText = this.otherPanel.content
              .querySelector("textarea")
              .value.trim();

            if (otherText.length === 0) {
              this.otherPanel.content
                .querySelector("textarea")
                .classList.add("ght-input-required");
              return;
            }

            if (this.onSubmited) {
              this.onSubmited({
                type: "other",
                images: this.imgOtherArray,
                text: otherText,
              });
            }
          });

          this.otherPanel.setFooterHTML(btnOtherSubmit);
          this.otherPanel.setContentHTML(this._renderOtherPanel());

          dropdownOtherItem.addEventListener("click", () => {
            if (this.issuePanel) {
              this.issuePanel.hide();
            }

            if (this.featurePanel) {
              this.featurePanel.hide();
            }

            this.otherPanel.toggle();
            dropdownMenu.style.display = "none";
          });

          dropdownMenu.appendChild(dropdownOtherItem);
        }
      });

      if (this.iframe) {
        document
          .querySelector(this.optionsContainerSelector)
          .appendChild(dropdownMenu);

        if (this.selectorOnClick) {
          feedbackSelector.addEventListener("click", () => {
            this.selectorOnClick(feedbackSelector);
          });
        }
      } else {
        feedbackSelector.setAttribute("data-ght-toggle", "ght-dropdown-menu");
        feedbackSelector.insertAdjacentElement("afterend", dropdownMenu);
        window.GHT.dropdown.registerDropdown(feedbackSelector);
      }
    }
  }

  _renderIssuePanel() {
    const content = document.createElement("div");
    content.innerHTML = `
      <p>
         ${window.GHT.langHandler.translate("describe_issue")}
      </p>
      <div class="ght-row">        
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-textarea-wrapper">
              <label class="ght-textarea-label">${window.GHT.langHandler.translate(
                "issue",
              )}</label>
              <textarea maxlength="500" class="ght-textarea" placeholder="${window.GHT.langHandler.translate(
                "describe_issue",
              )}" style="height: 150px;"></textarea>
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
              <input type="file" class="ght-input-file" multiple>
            </div>
        </div>
      </div>
       <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0 ght-display-flex ght-justify-center">
          <span>${window.GHT.langHandler.translate("or")}</span>
        </div>
      </div>
      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <button type="button" class="ght-btn ght-btn-secondary ght-feedback-btn-screenshot">${window.GHT.langHandler.translate(
            "take_screenshot",
          )}</button>
        </div>
      </div>
      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-display-flex ght-justify-center ght-display-direction-column ght-gap-12 ght-feedback-img-preview">
           </div>
        </div>
      </div>     
    `;

    const btnScreenshot = content.querySelector(".ght-feedback-btn-screenshot");
    const ghtFeedbackImgPreview = content.querySelector(
      ".ght-feedback-img-preview",
    );
    const inputFile = content.querySelector(".ght-input-file");

    inputFile.addEventListener("change", (event) => {
      const files = event.target.files;
      if (files.length > 0) {
        Array.from(files).forEach((file) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            let id = this._generateUniqueId();
            this.imgIssueArray.push({
              base64: e.target.result,
              name: id,
              extension: file.name.split(".").pop(),
            });
            const imgContainer = document.createElement("div");
            imgContainer.classList.add("ght-feedback-img-preview-item");
            const img = document.createElement("img");
            img.src = e.target.result;
            img.setAttribute("data-img-preview", "true");
            img.setAttribute("ght-image-preview-editable", "true");
            img.setAttribute("data-ght-feedback-img-id", id);
            const deleteImgContainer = document.createElement("span");
            deleteImgContainer.setAttribute("data-ght-feedback-img-id", id);
            deleteImgContainer.classList.add("ght-feeback-img-delete");
            const deleteImg = document.createElement("i");
            deleteImg.classList.add("ght-icons", "ght-icons-delete");
            deleteImgContainer.addEventListener("click", (event) => {
              const imgId = event.currentTarget.getAttribute(
                "data-ght-feedback-img-id",
              );
              const imgIndex = this.imgIssueArray.findIndex(
                (img) => img.name === imgId,
              );
              if (imgIndex !== -1) {
                this.imgIssueArray.splice(imgIndex, 1);
              }
              ghtFeedbackImgPreview.removeChild(imgContainer);
            });
            deleteImgContainer.appendChild(deleteImg);
            imgContainer.appendChild(deleteImgContainer);
            imgContainer.appendChild(img);
            ghtFeedbackImgPreview.appendChild(imgContainer);
          };
          reader.readAsDataURL(file);
        });
      }
    });

    btnScreenshot.addEventListener("click", () => {
      this._takeScreenshot()
        .then((base64) => {
          let id = this._generateUniqueId();
          this.imgIssueArray.push({
            base64: base64,
            name: id,
            extension: "png",
          });
          const imgContainer = document.createElement("div");
          imgContainer.classList.add("ght-feedback-img-preview-item");
          const img = document.createElement("img");
          img.src = base64;
          img.setAttribute("data-img-preview", "true");
          img.setAttribute("ght-image-preview-editable", "true");
          img.setAttribute("data-ght-feedback-img-id", id);
          const deleteImgContainer = document.createElement("span");
          deleteImgContainer.setAttribute("data-ght-feedback-img-id", id);
          deleteImgContainer.classList.add("ght-feeback-img-delete");
          const deleteImg = document.createElement("i");
          deleteImg.classList.add("ght-icons", "ght-icons-delete");
          deleteImgContainer.addEventListener("click", (event) => {
            const imgId = event.currentTarget.getAttribute(
              "data-ght-feedback-img-id",
            );
            const imgIndex = this.imgIssueArray.findIndex(
              (img) => img.name === imgId,
            );
            if (imgIndex !== -1) {
              this.imgIssueArray.splice(imgIndex, 1);
            }
            ghtFeedbackImgPreview.removeChild(imgContainer);
          });
          deleteImgContainer.appendChild(deleteImg);
          imgContainer.appendChild(deleteImgContainer);
          imgContainer.appendChild(img);
          ghtFeedbackImgPreview.appendChild(imgContainer);
        })
        .catch((err) => console.error("Error:", err));
    });

    return content;
  }

  _renderFeaturePanel() {
    const content = document.createElement("div");
    content.innerHTML = `
      <p>
         ${window.GHT.langHandler.translate("suggest_feature_desc")}
      </p>
      <div class="ght-row">        
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-textarea-wrapper">
              <label class="ght-textarea-label">${window.GHT.langHandler.translate(
                "feature",
              )}</label>
              <textarea maxlength="500" class="ght-textarea" placeholder="${window.GHT.langHandler.translate(
                "suggest_feature",
              )}" style="height: 150px;"></textarea>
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
              <input type="file" class="ght-input-file" multiple>
            </div>
        </div>
      </div>
       <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0 ght-display-flex ght-justify-center">
          <span>${window.GHT.langHandler.translate("or")}</span>
        </div>
      </div>
      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <button type="button" class="ght-btn ght-btn-secondary ght-feedback-btn-screenshot">${window.GHT.langHandler.translate(
            "take_screenshot",
          )}</button>
        </div>
      </div>
      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-display-flex ght-justify-center ght-display-direction-column ght-gap-12 ght-feedback-img-preview">
           </div>
        </div>
      </div>
    `;

    const btnScreenshot = content.querySelector(".ght-feedback-btn-screenshot");
    const ghtFeedbackImgPreview = content.querySelector(
      ".ght-feedback-img-preview",
    );
    const inputFile = content.querySelector(".ght-input-file");

    inputFile.addEventListener("change", (event) => {
      const files = event.target.files;
      if (files.length > 0) {
        Array.from(files).forEach((file) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            let id = this._generateUniqueId();
            this.imgFeatureArray.push({
              base64: e.target.result,
              name: id,
              extension: file.name.split(".").pop(),
            });
            const imgContainer = document.createElement("div");
            imgContainer.classList.add("ght-feedback-img-preview-item");
            const img = document.createElement("img");
            img.src = e.target.result;
            img.setAttribute("data-img-preview", "true");
            img.setAttribute("ght-image-preview-editable", "true");
            img.setAttribute("data-ght-feedback-img-id", id);
            const deleteImgContainer = document.createElement("span");
            deleteImgContainer.setAttribute("data-ght-feedback-img-id", id);
            deleteImgContainer.classList.add("ght-feeback-img-delete");
            const deleteImg = document.createElement("i");
            deleteImg.classList.add("ght-icons", "ght-icons-delete");
            deleteImgContainer.addEventListener("click", (event) => {
              const imgId = event.currentTarget.getAttribute(
                "data-ght-feedback-img-id",
              );
              const imgIndex = this.imgFeatureArray.findIndex(
                (img) => img.name === imgId,
              );
              if (imgIndex !== -1) {
                this.imgFeatureArray.splice(imgIndex, 1);
              }
              ghtFeedbackImgPreview.removeChild(imgContainer);
            });
            deleteImgContainer.appendChild(deleteImg);
            imgContainer.appendChild(deleteImgContainer);
            imgContainer.appendChild(img);
            ghtFeedbackImgPreview.appendChild(imgContainer);
          };
          reader.readAsDataURL(file);
        });
      }
    });

    btnScreenshot.addEventListener("click", () => {
      this._takeScreenshot()
        .then((base64) => {
          let id = this._generateUniqueId();
          this.imgFeatureArray.push({
            base64: base64,
            name: id,
            extension: "png",
          });
          const imgContainer = document.createElement("div");
          imgContainer.classList.add("ght-feedback-img-preview-item");
          const img = document.createElement("img");
          img.src = base64;
          img.setAttribute("data-img-preview", "true");
          img.setAttribute("ght-image-preview-editable", "true");
          img.setAttribute("data-ght-feedback-img-id", id);
          const deleteImgContainer = document.createElement("span");
          deleteImgContainer.setAttribute("data-ght-feedback-img-id", id);
          deleteImgContainer.classList.add("ght-feeback-img-delete");
          const deleteImg = document.createElement("i");
          deleteImg.classList.add("ght-icons", "ght-icons-delete");
          deleteImgContainer.addEventListener("click", (event) => {
            const imgId = event.currentTarget.getAttribute(
              "data-ght-feedback-img-id",
            );
            const imgIndex = this.imgFeatureArray.findIndex(
              (img) => img.name === imgId,
            );
            if (imgIndex !== -1) {
              this.imgFeatureArray.splice(imgIndex, 1);
            }
            ghtFeedbackImgPreview.removeChild(imgContainer);
          });
          deleteImgContainer.appendChild(deleteImg);
          imgContainer.appendChild(deleteImgContainer);
          imgContainer.appendChild(img);
          ghtFeedbackImgPreview.appendChild(imgContainer);
        })
        .catch((err) => console.error("Error:", err));
    });

    return content;
  }

  _renderOtherPanel() {
    const content = document.createElement("div");
    content.innerHTML = `
      <p>
         ${window.GHT.langHandler.translate("your_feedback_help")}      
      </p>
      <div class="ght-row">        
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-textarea-wrapper">
              <label class="ght-textarea-label">${window.GHT.langHandler.translate(
                "feedback",
              )}</label>
              <textarea maxlength="500" class="ght-textarea" placeholder="${window.GHT.langHandler.translate(
                "your_feedback",
              )}" style="height: 150px;"></textarea>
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
              <input type="file" class="ght-input-file" multiple>
            </div>
        </div>
      </div>
       <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0 ght-display-flex ght-justify-center">
          <span>${window.GHT.langHandler.translate("or")}</span>
        </div>
      </div>
      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <button type="button" class="ght-btn ght-btn-secondary ght-feedback-btn-screenshot">${window.GHT.langHandler.translate(
            "take_screenshot",
          )}</button>
        </div>
      </div>
      <div class="ght-row ght-mt-8">
        <div class="ght-col-12 ght-spacing-0">
          <div class="ght-display-flex ght-justify-center ght-display-direction-column ght-gap-12 ght-feedback-img-preview">
           </div>
        </div>
      </div>
    `;

    const btnScreenshot = content.querySelector(".ght-feedback-btn-screenshot");
    const ghtFeedbackImgPreview = content.querySelector(
      ".ght-feedback-img-preview",
    );
    const inputFile = content.querySelector(".ght-input-file");

    inputFile.addEventListener("change", (event) => {
      const files = event.target.files;
      if (files.length > 0) {
        Array.from(files).forEach((file) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            let id = this._generateUniqueId();
            this.imgOtherArray.push({
              base64: e.target.result,
              name: id,
              extension: file.name.split(".").pop(),
            });
            const imgContainer = document.createElement("div");
            imgContainer.classList.add("ght-feedback-img-preview-item");
            const img = document.createElement("img");
            img.src = e.target.result;
            img.setAttribute("data-img-preview", "true");
            img.setAttribute("ght-image-preview-editable", "true");
            img.setAttribute("data-ght-feedback-img-id", id);
            const deleteImgContainer = document.createElement("span");
            deleteImgContainer.setAttribute("data-ght-feedback-img-id", id);
            deleteImgContainer.classList.add("ght-feeback-img-delete");
            const deleteImg = document.createElement("i");
            deleteImg.classList.add("ght-icons", "ght-icons-delete");
            deleteImgContainer.addEventListener("click", (event) => {
              const imgId = event.currentTarget.getAttribute(
                "data-ght-feedback-img-id",
              );
              const imgIndex = this.imgOtherArray.findIndex(
                (img) => img.name === imgId,
              );
              if (imgIndex !== -1) {
                this.imgOtherArray.splice(imgIndex, 1);
              }
              ghtFeedbackImgPreview.removeChild(imgContainer);
            });
            deleteImgContainer.appendChild(deleteImg);
            imgContainer.appendChild(deleteImgContainer);
            imgContainer.appendChild(img);
            ghtFeedbackImgPreview.appendChild(imgContainer);
          };
          reader.readAsDataURL(file);
        });
      }
    });

    btnScreenshot.addEventListener("click", () => {
      this._takeScreenshot()
        .then((base64) => {
          let id = this._generateUniqueId();
          this.imgOtherArray.push({
            base64: base64,
            name: id,
            extension: "png",
          });
          const imgContainer = document.createElement("div");
          imgContainer.classList.add("ght-feedback-img-preview-item");
          const img = document.createElement("img");
          img.src = base64;
          img.setAttribute("data-img-preview", "true");
          img.setAttribute("ght-image-preview-editable", "true");
          img.setAttribute("data-ght-feedback-img-id", id);
          const deleteImgContainer = document.createElement("span");
          deleteImgContainer.setAttribute("data-ght-feedback-img-id", id);
          deleteImgContainer.classList.add("ght-feeback-img-delete");
          const deleteImg = document.createElement("i");
          deleteImg.classList.add("ght-icons", "ght-icons-delete");
          deleteImgContainer.addEventListener("click", (event) => {
            const imgId = event.currentTarget.getAttribute(
              "data-ght-feedback-img-id",
            );
            const imgIndex = this.imgOtherArray.findIndex(
              (img) => img.name === imgId,
            );
            if (imgIndex !== -1) {
              this.imgOtherArray.splice(imgIndex, 1);
            }
            ghtFeedbackImgPreview.removeChild(imgContainer);
          });
          deleteImgContainer.appendChild(deleteImg);
          imgContainer.appendChild(deleteImgContainer);
          imgContainer.appendChild(img);
          ghtFeedbackImgPreview.appendChild(imgContainer);
        })
        .catch((err) => console.error("Error:", err));
    });

    return content;
  }

  _takeScreenshot() {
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

  _generateUniqueId() {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
      (
        c ^
        (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
      ).toString(16),
    );
  }

  closeAllPanels() {
    if (this.issuePanel) {
      this.issuePanel.hide();
    }
    if (this.featurePanel) {
      this.featurePanel.hide();
    }
    if (this.otherPanel) {
      this.otherPanel.hide();
    }
  }

  clearPanel(type) {
    if (type === "issue" && this.issuePanel) {
      this.issuePanel.content.querySelector("textarea").value = "";
      this.imgIssueArray = [];
      const imgPreview = this.issuePanel.content.querySelector(
        ".ght-feedback-img-preview",
      );
      imgPreview.innerHTML = "";
    }

    if (type === "feature" && this.featurePanel) {
      this.featurePanel.content.querySelector("textarea").value = "";
      this.imgFeatureArray = [];
      const imgPreview = this.featurePanel.content.querySelector(
        ".ght-feedback-img-preview",
      );
      imgPreview.innerHTML = "";
    }

    if (type === "other" && this.otherPanel) {
      this.otherPanel.content.querySelector("textarea").value = "";
    }
  }

  clearAllPanels() {
    this.clearPanel("issue");
    this.clearPanel("feature");
    this.clearPanel("other");
  }
}

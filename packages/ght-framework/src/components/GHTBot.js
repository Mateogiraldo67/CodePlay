/**
 * GHTBot
 * ------
 * Full-featured conversational AI interface component.
 *
 * PURPOSE:
 * - Provide a complete chat UI for interacting with AI agents.
 * - Support multiple chat sessions.
 * - Support multiple agents.
 * - Support async mode (SignalR).
 * - Support streaming (partial implementation).
 * - Support file attachments.
 * - Support speech-to-text dictation.
 * - Support message feedback (rating + comments).
 *
 * REQUIRED:
 * - apiURL (mandatory)
 *
 * OPTIONAL:
 * - apiKey
 * - asyncMode (requires SignalR library)
 * - stream (partially implemented)
 * - agents[]
 * - welcomeMessage
 *
 * DEPENDENCIES:
 * - GHTPanel
 * - GHTAlert
 * - window.GHT.langHandler
 * - markdown-it (optional)
 * - SignalR (if asyncMode = true)
 *
 * FEATURES:
 * - Multi-session support
 * - Agent selection
 * - Markdown rendering
 * - File attachments (Base64)
 * - Voice dictation (Web Speech API)
 * - Message rating system
 * - Splash screen onboarding
 *
 * LIMITATIONS:
 * - No request cancellation.
 * - No robust error handling for fetch().
 * - No XSS sanitization for markdown content.
 * - Hardcoded AgentBridge context header.
 * - No rate limiting.
 * - No state persistence across page reload.
 *
 */
export class GHTBot {
  constructor({
    selector = ".ght-bot-toggle",
    botName = "Agent",
    apiURL = "",
    width = "300px",
    userName = "",
    language = "en",
    iframe = null,
    welcomeMessage = null,
    agents = null,
    addDefaultAgent = null,
    stream = false,
    maxChatSessions = 5,
    genesisId = null,
    apiKey = null,
    asyncMode = true,
    chatMenuCollapse = false,
  }) {
    this.selector = selector;
    this.botName = botName;
    this.apiURL = apiURL;
    this.width = width;
    this.botPanel = null;
    this.userName = userName;
    this.language = language;
    this.input = null;
    this.inputIcon = null;
    this.iframe = iframe;
    this.sizes = { default: this.width, large: "50%", medium: "35%" };
    this.selectedSize = "default";
    this.selectedAgent = null;
    this.markdown = null;
    this.welcomeMessage = welcomeMessage;
    this.agents = agents ? agents : [];
    this.addDefaultAgent = addDefaultAgent;
    this.stream = stream;
    this.chatSessions = [];
    this.newChatBtn = null;
    this.chatSelector = null;
    this.tabsContainer = null;
    this.maxChatSessions = maxChatSessions;
    this.mainContainer = null;
    this.userChatsContainer = null;
    this.messagesContainer = null;
    this._streamState = {
      el: null,
      textNode: null,
      buffer: "",
      raf: null,
    };
    this.userChatsContainerToggle = null;
    this.showSplash = true;
    this.footerSettingsContainer = null;
    this.splashScreen = null;
    this.splashAgentSelect = null;
    this.genesisId = genesisId;
    this.apiKey = apiKey;
    this.pendingFiles = [];
    this.maxFilesPerMessage = 10;
    this.speechRecognition = null;
    this.recognition = null;
    this.finalText = "";
    this.listening = false;
    this.micVisual = null;
    this.asyncMode = asyncMode;
    this.statusBar = null;
    this.mainChatContainer = null;
    this.signalRConnection = null;
    this.attachtments = [];
    this.chatMenuCollapse = chatMenuCollapse;
    this.ghtAlert = new GHTAlert();
    this.init();
  }

  async init() {
    if (this.apiURL === "" || this.apiURL === null) {
      console.error(
        "GHTBOT --> API URL is mandatory. Please provide a valid API endpoint.",
      );
      return;
    }

    if (this.asyncMode) {
      if (typeof window.signalR === "undefined") {
        console.error(
          "GHTBOT --> SignalR library is not loaded. Please include SignalR library to use async mode.",
        );
        return;
      }
      await this._initAsyncConnection();
    }

    if (this.addDefaultAgent) {
      if (!this.agents) {
        this.agents = [
          {
            id: "default",
            name: window.GHT.langHandler.translate("default", this.language),
          },
        ];
      } else {
        this.agents.unshift({
          id: "default",
          name: window.GHT.langHandler.translate("default", this.language),
        });
      }
    }

    let _selector = null;

    if (typeof window.markdownit === "function") {
      this.markdown = window.markdownit();
    } else {
      console.error(
        "Markdown-it not found. Please include markdown-it before GHTBot.",
      );
      this.markdown = null;
    }

    if (this.iframe) {
      let _iframe = document.getElementById(this.iframe);
      let iframeDoc = _iframe.contentDocument || _iframe.contentWindow.document;
      _selector = iframeDoc.querySelector(this.selector);
    } else {
      _selector = document.querySelector(this.selector);
    }

    if (_selector) {
      _selector.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this.input.focus();
        this.botPanel.toggle();
      });

      this.botPanel = new GHTPanel({
        width: this.width,
        title: this.botName,
        contentHTML: "",
        blockUserInteraction: false,
        position: "right",
        keyboard: true,
        onClosed: () => {},
      });

      this.botPanel.setTitleHTML(
        "<span class='ght-bot-panel-title ght-bot-main-title'>" +
          this.botName +
          "</span>",
      );
      this.botPanel.setContentHTML(this._renderBotBodyInterface());
      this.botPanel.setFooterHTML(this._renderBotFooterInterface());
    }

    this._initOptionListeners();
    this._initVoiceDictation();

    if (this.showSplash) {
      this.botPanel.content.style.display = "none";
      this.botPanel.footer.classList.add(
        "ght-bot-splash-screen",
        "ght-bot-splash-screen-bg",
      );
      this.footerSettingsContainer.style.display = "none";
    }
  }

  async _initAsyncConnection() {
    try {
      this.signalRConnection = new signalR.HubConnectionBuilder()
        .withUrl(`${this.apiURL}hubs?key=${encodeURIComponent(this.apiKey)}`)
        .withAutomaticReconnect()
        .configureLogging(signalR.LogLevel.Information)
        .build();

      this.signalRConnection.on("RunProgress", (data) => {
        if (this.asyncMode == true) {
          this._setLoaderMessageText(data.chatThreadId, data.status);
        }
      });

      this.signalRConnection.on("StepProgress", (data) => {
        console.log("🟠 StepProgress:", data);
      });

      this.signalRConnection.on("AssistantComplete", (data) => {
        console.log("🟠 AssistantComplete:", data);
        // if (this.asyncMode == true) {
        //   this._resolveMessageResponse(
        //     data.assistantContent,
        //     data.assistantMessageId,
        //     data.chatThreadId,
        //   );
        //   console.log("🟢 AssistantComplete:", data);
        //   this._setLoaderMessageText(data.chatThreadId, "");
        //   this._showOrHideMessageLoader(data.chatThreadId, false);
        // }
      });

      this.signalRConnection.on(
        "AssistantToken",
        (chatThreadId, messageId, message) => {
          if (this.asyncMode == true) {
            this._resolveMessageResponse(message, messageId, chatThreadId);
            this._setLoaderMessageText(chatThreadId, "");
            this._showOrHideMessageLoader(chatThreadId, false);
          }
        },
      );

      this.signalRConnection.on("RunCompleted", (data) => {
        if (this.asyncMode == true) {
          this._setLoaderMessageText(data.chatThreadId, "");
          this._showOrHideMessageLoader(data.chatThreadId, false);
        }
      });

      await this.signalRConnection.start();
    } catch (error) {}
  }

  _initVoiceDictation() {
    this.speechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!this.speechRecognition) {
      console.error("Speech Recognition API is not supported in this browser.");
      return;
    }

    this.recognition = new this.speechRecognition();
    this.recognition.lang = navigator.language;
    this.recognition.continuous = true;
    this.recognition.interimResults = true;

    this.finalText = "";
    this.listening = false;

    this.recognition.onresult = (e) => {
      let interim = "";

      for (let i = e.resultIndex; i < e.results.length; i++) {
        const res = e.results[i];
        if (res.isFinal) {
          this.finalText += res[0].transcript + " ";
        } else {
          interim += res[0].transcript;
        }
      }

      this.input.innerText = this.finalText + interim;
      //this.moveCursorToEnd();
    };

    // this.recognition.onerror = (e) => {
    //   console.error("Speech error:", e);
    // };

    // this.recognition.onend = () => {
    //   if (this.listening) {
    //     this.recognition.start();
    //   }
    // };

    this.recognition.onstart = () => console.log("[SR] onstart");
    this.recognition.onend = () => console.log("[SR] onend");
    this.recognition.onaudiostart = () => console.log("[SR] onaudiostart");
    this.recognition.onaudioend = () => console.log("[SR] onaudioend");
    this.recognition.onspeechstart = () => console.log("[SR] onspeechstart");
    this.recognition.onspeechend = () => console.log("[SR] onspeechend");
    this.recognition.onnomatch = () => console.log("[SR] onnomatch");
    this.recognition.onerror = (e) => console.error("[SR] onerror", e.error, e);
  }

  _initOptionListeners() {
    // this.messagesContainer.addEventListener("click", async (event) => {
    //   event.preventDefault();
    //   event.stopPropagation();
    //   const btn = event.target.closest(".ght-bot-card-btn");
    //   const btnFeedback = event.target.closest(".ght-bot-feedback");
    //   if (btnFeedback) {
    //     const parent = btnFeedback.closest(".ght-bot-feedback-container");
    //     const messageId = parent.getAttribute("data-message-id");
    //     const agentId = this.chatSessions.find(
    //       (chat) => chat.id === this.currentSessionId,
    //     )?.agentId;
    //     const rating = btnFeedback.classList.contains(
    //       "ght-icons-positive-feedback",
    //     )
    //       ? true
    //       : false;
    //     this.botPanel.showLoader();
    //     let response = await this._rating(messageId, agentId, rating);
    //     this.botPanel.hideLoader();
    //     btnFeedback.classList.add("ght-bot-feedback-selected");
    //     let siblings = parent.querySelectorAll(".ght-icons");
    //     siblings.forEach((sibling) => {
    //       sibling.classList.add("ght-disabled");
    //     });
    //   }
    //   // if (btn) {
    //   //   const label = btn.getAttribute("data-label") || btn.textContent.trim();
    //   //   const value = btn.getAttribute("data-value");
    //   //   this._sendMessage(label);
    //   //   btn.classList.add("ght-bot-card-btn-selected");
    //   //   const siblings = btn
    //   //     .closest(".ght-bot-card-options")
    //   //     .querySelectorAll(".ght-bot-card-btn");
    //   //   siblings.forEach((b) => (b.disabled = true));
    //   // }
    // });
  }

  _renderBotBodyInterface() {
    this.mainContainer = document.createElement("div");
    this.mainContainer.classList.add("ght-bot-container");

    this.userChatsContainerToggle = document.createElement("div");
    this.userChatsContainerToggle.classList.add("ght-bot-user-chats-toggle");
    this.userChatsContainerToggle.innerHTML = `      
      <i class='ght-icons ght-icons-arrow-d-left'></i>
    `;

    this.userChatsContainerToggle.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!this.userChatsContainerToggle.classList.contains("ght-collapsed")) {
        this.userChatsContainer.style.flex = "0 0 48px";
        this.userChatsContainer.style.overflow = "hidden";

        this.userChatsContainer
          .querySelectorAll(".ght-bot-user-chat")
          .forEach((chat) => {
            chat.classList.add("ght-collapsed");
            chat
              .querySelector(".ght-bot-user-chat-collapsed-icon")
              .classList.remove("ght-hidden");

            chat
              .querySelector(".ght-bot-user-chat-label-container")
              .classList.add("ght-hidden");
          });

        this.userChatsContainerToggle
          .querySelector(".ght-icons")
          .classList.remove("ght-icons-arrow-d-left");
        this.userChatsContainerToggle
          .querySelector(".ght-icons")
          .classList.add("ght-icons-arrow-d-right");
      } else {
        this.userChatsContainer.style.flex = "0 0 140px";
        this.userChatsContainer.style.overflow = "auto";

        this.userChatsContainer
          .querySelectorAll(".ght-bot-user-chat")
          .forEach((chat) => {
            chat.classList.remove("ght-collapsed");
            chat
              .querySelector(".ght-bot-user-chat-collapsed-icon")
              .classList.add("ght-hidden");

            chat
              .querySelector(".ght-bot-user-chat-label-container")
              .classList.remove("ght-hidden");
          });

        this.userChatsContainerToggle
          .querySelector(".ght-icons")
          .classList.remove("ght-icons-arrow-d-right");
        this.userChatsContainerToggle
          .querySelector(".ght-icons")
          .classList.add("ght-icons-arrow-d-left");
      }

      this.userChatsContainerToggle.classList.toggle("ght-collapsed");
    });

    this.userChatsContainer = document.createElement("div");
    this.userChatsContainer.classList.add("ght-bot-user-chats-container");

    this.userChatsContainer.appendChild(this.userChatsContainerToggle);
    this.mainContainer.appendChild(this.userChatsContainer);

    return this.mainContainer;
  }

  _renderBotFooterInterface() {
    let inputContainer = document.createElement("div");
    inputContainer.classList.add("ght-bot-input-container");

    let html = `
     
      <div class="ght-bot-splash-screen">

        <div class="ght-bot-splash-screen-maina-icon">
          <i class='ght-icons ght-icons-connect'></i>
        </div>

        <div class="ght-bot-splash-screen-content">
          <div class="ght-bot-splash-screen-text">
            ${this.welcomeMessage}
          </div>       
        </div>

        <div class="ght-bot-splash-screen-agents">
           <div class="ght-bot-splash-screen-agent-text">
            Please select an specialized agent to assist you:
          </div>         
        </div>

        <div class="ght-select-wrapper ght-bot-splash-screen-agent-select-container ght-mt-20">
          <label class="ght-select-label">Specialized Agent:</label>
          <select class="ght-select ght-bot-splash-screen-agent-select">
          ${this.agents
            .map(
              (agent) => `
              <option value="${agent.agentId}">${agent.name}</option>`,
            )
            .join("")}
          </select>     
        </div>        
      </div>`;

    html += `
    <div class="ght-bot-files-preview-container ght-hidden">
    </div>
    `;

    html += `
        <div class="ght-bot-input-prompt">
          <span>Ask whatever you need:</span>
        </div>

       <div class="ght-composer">
        <div
          class="ght-editor"
          contenteditable="true"
          role="textbox"
          aria-multiline="true"         
        ><p data-placeholder="${window.GHT.langHandler.translate(
          "write_a_message",
          this.language,
        )} (${window.GHT.langHandler.translate(
          "shift_enter_to_break_line",
          this.language,
        )})"></p></div>
        <div class="ght-composer-actions">

          <div id="ght-bot-mic-visual" class="ght-bot-mic-visual ght-hidden ght-active" id="ght-bot-mic-visual">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <i id="ght-bot-dictate-stop-btn" class="ght-icons ght-icons-close ght-bot-icon ght-hidden"></i>          
          <i id="ght-bot-dictate-start-btn" class="ght-icons ght-icons-microphone ght-bot-icon"></i>          
          <i class='ght-icons ght-icons-clip ght-bot-chat-add-file-icon'></i>
          <input accept=".pdf,.jpg,.png,.txt,.jpeg" type="file" id="_ghtBotChatInputFile" hidden/>
        </div>
      </div>
      `;

    html += `
      <div class="ght-bot-settings-container">
        <div class="ght-display-flex ght-gap-8 ght-align-center"> `;

    if (this.agents && this.agents.length > 0) {
      html += `
       
          <button type="button" class="ght-btn ght-btn-secondary ght-btn-small ght-width-auto" data-ght-dropwdown-target="ght-bot-agents-opts" data-ght-toggle="ght-dropdown-menu">       
            <span class="ght-btn-text"> ${window.GHT.langHandler.translate("new_chat", this.language)}</span>
            <i class='ght-icons ght-icons-arrow-s-down'></i>
          </button>

          <div id="ght-bot-agents-opts" class="ght-dropdown-menu">
          `;

      this.agents.forEach((agent, index) => {
        html += `
              <div data-ght-bot-agent="${agent.agentId}" class="ght-dropdown-item ght-bot-config-opt-agent">
                <div class="ght-bot-config-opt">
                  <span>${agent.name}</span>
                  <i class='ght-icons ght-icons-plus-more'></i>
                </div>
              </div>
            `;
      });
      html += `</div>`;
    }

    html += `                   
          <i class='ght-icons ght-icons-settings' data-ght-dropwdown-target="ght-bot-config-opts" data-ght-toggle="ght-dropdown-menu"></i>      
          <div id="ght-bot-config-opts" class="ght-dropdown-menu">

            <div class="ght-bot-config-opt-label">
              ${window.GHT.langHandler.translate("size", this.language)}
            </div>

            <div data-ght-bot-config-opt="default" class="ght-dropdown-item ght-selected ght-bot-config-opt-size">
              <div class="ght-bot-config-opt">
                <span>${window.GHT.langHandler.translate(
                  "default",
                  this.language,
                )}</span>
                <i class='ght-icons ght-icons-done'></i>
              </div>
            </div>

            <div data-ght-bot-config-opt="large" class="ght-dropdown-item ght-bot-config-opt-size">
              <div class="ght-bot-config-opt">
                <span>${window.GHT.langHandler.translate(
                  "large",
                  this.language,
                )}</span>
                <i class='ght-icons ght-icons-done ght-hidden'></i>
              </div>
            </div>

            <div data-ght-bot-config-opt="medium" class="ght-dropdown-item ght-bot-config-opt-size">
              <div class="ght-bot-config-opt">
                <span>${window.GHT.langHandler.translate(
                  "medium",
                  this.language,
                )}</span>
                <i class='ght-icons ght-icons-done ght-hidden'></i>
              </div>
            </div>
          </div>  
                         
        </div>
      </div>
    `;

    inputContainer.innerHTML = html;

    this.splashAgentSelect = inputContainer.querySelector(
      ".ght-bot-splash-screen-agent-select",
    );
    this.splashScreen = inputContainer.querySelector(".ght-bot-splash-screen");
    this.footerSettingsContainer = inputContainer.querySelector(
      ".ght-bot-settings-container",
    );
    this.agentsContainer = inputContainer.querySelector("#ght-bot-agents-opts");
    this.input = inputContainer.querySelector(".ght-editor");

    this.inputIcon = inputContainer.querySelector(".ght-bot-icon");

    this.dictateStartBtn = inputContainer.querySelector(
      "#ght-bot-dictate-start-btn",
    );
    this.dictateStopBtn = inputContainer.querySelector(
      "#ght-bot-dictate-stop-btn",
    );

    this.micVisual = inputContainer.querySelector("#ght-bot-mic-visual");

    let sizeOptions = inputContainer.querySelectorAll(
      ".ght-bot-config-opt-size",
    );

    let agentOptions = inputContainer.querySelectorAll(
      ".ght-bot-config-opt-agent",
    );

    let addFileBtn = inputContainer.querySelector(
      ".ght-bot-chat-add-file-icon",
    );

    sizeOptions.forEach((option) => {
      option.addEventListener("click", () => {
        sizeOptions.forEach((opt) => {
          opt.classList.remove("ght-selected");
          opt.querySelector(".ght-icons-done").classList.add("ght-hidden");
        });
        option.classList.add("ght-selected");
        option.querySelector(".ght-icons-done").classList.remove("ght-hidden");
        this.selectedSize = option.getAttribute("data-ght-bot-config-opt");
        this.botPanel.setWidth(this.sizes[this.selectedSize]);
      });
    });

    agentOptions.forEach((option) => {
      option.addEventListener("click", async () => {
        if (this.chatSessions.length >= this.maxChatSessions) {
          alert(
            window.GHT.langHandler.translate(
              "max_chat_sessions_reached",
              this.language,
            ),
          );
          return;
        }

        let agentId = option.getAttribute("data-ght-bot-agent");
        let temporaryId = "temp-" + Math.random().toString(36).substring(2, 15);

        let newChat = {
          id: temporaryId,
          name: `New Chat`,
          messageContainer: null,
          agent: this.agents.find((agent) => agent.agentId === agentId)?.name,
          agentId: agentId,
          asyncMode: this.asyncMode,
          isNewChat: true,
          userId: this.genesisId,
        };

        this.chatSessions.push(newChat);
        this._addNewChatSession(newChat);
        this._switchChat(newChat.id);
        this.agentsContainer.style.display = "none";
        this.input.focus();
      });
    });

    this.dictateStartBtn.addEventListener("click", () => {
      if (this.listening) return;
      this.listening = true;
      this.micVisual.classList.remove("ght-hidden");
      this.dictateStopBtn.classList.remove("ght-hidden");
      this.recognition.start();
    });

    this.dictateStopBtn.addEventListener("click", () => {
      this.listening = false;
      this.micVisual.classList.add("ght-hidden");
      this.dictateStopBtn.classList.add("ght-hidden");
      this.recognition.stop();
    });

    const fileInput = inputContainer.querySelector("#_ghtBotChatInputFile");
    const previewContainer = inputContainer.querySelector(
      ".ght-bot-files-preview-container",
    );

    addFileBtn.addEventListener("click", () => {
      fileInput.click();
    });

    fileInput.addEventListener("change", () => {
      const file = fileInput.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (e) => {
        let fileId = this._generateUniqueId();

        this.attachtments.push({
          name: file.name,
          size: file.size,
          type: file.type,
          content: e.target.result,
          id: fileId,
        });

        previewContainer.classList.remove("ght-hidden");
        let fileItem = document.createElement("div");
        fileItem.classList.add("ght-bot-file-item-container");
        fileItem.innerHTML = `
        <span class="ght-bot-file-item" data-ght-bot-file-id="${fileId}">          
          ${file.name}
          <i class="ght-icons ght-icons-close"></i>
        </span>        
      `;

        fileItem
          .querySelector(".ght-icons-close")
          .addEventListener("click", () => {
            const fileId = fileItem
              .querySelector(".ght-bot-file-item")
              .getAttribute("data-ght-bot-file-id");
            this.attachtments = this.attachtments.filter(
              (att) => att.id !== fileId,
            );
            previewContainer.removeChild(fileItem);
            if (this.attachtments.length === 0) {
              previewContainer.classList.add("ght-hidden");
            }
          });

        previewContainer.appendChild(fileItem);
      };
      reader.readAsDataURL(file);
    });

    this._initComposer();

    return inputContainer;
  }

  _initComposer() {
    this._ensureParagraph();

    this.input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this._handleSendFromEditor();
        return;
      }

      if (e.key === "Enter" && e.shiftKey) {
        e.preventDefault();
        this._insertNewParagraph();
        this._updateComposerAlignment();
        return;
      }
    });

    this.input.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = (e.clipboardData || window.clipboardData).getData(
        "text/plain",
      );
      this._insertTextAtCursor(text);
    });

    this.input.addEventListener("input", () => {
      if (this._isEditorEmpty()) {
        this.input.innerHTML = "";
        this._ensureParagraph();
        this._moveCursorToEnd();
      }
      this._updateComposerAlignment();
    });

    this.input.addEventListener("focus", () => {
      this._ensureParagraph();
    });
  }

  _ensureParagraph() {
    if (!this.input.innerHTML.trim()) {
      this.input.innerHTML =
        '<p data-placeholder="' +
        window.GHT.langHandler.translate("write_a_message", this.language) +
        " (" +
        window.GHT.langHandler.translate(
          "shift_enter_to_break_line",
          this.language,
        ) +
        ')"></p>';
      return;
    }
    const onlyTextNode =
      this.input.childNodes.length === 1 &&
      this.input.childNodes[0].nodeType === Node.TEXT_NODE;

    if (onlyTextNode) {
      const p = document.createElement("p");
      p.textContent = this.input.textContent;
      this.input.innerHTML = "";
      this.input.appendChild(p);
    }
  }

  _handleSendFromEditor() {
    const message = this._getPlainTextFromEditor();
    if (!message) return;

    let currentChatSelected = this.userChatsContainer
      .querySelector(".ght-bot-user-chat.ght-selected")
      ?.getAttribute("data-chat-id");
    let chatSession = this.chatSessions.find(
      (chat) => chat.id === currentChatSelected,
    );

    this._sendMessage(message, chatSession);
    this.input.innerHTML = "";
    this._ensureParagraph();
    this.input.style.height = "auto";
    this._updateComposerAlignment();
    this.input.focus();
  }

  _isEditorEmpty() {
    const text = this.input.innerText.replace(/\u200B/g, "").trim();
    if (text !== "") return false;

    const ps = this.input.querySelectorAll("p");
    if (ps.length === 0) return true;
    if (ps.length === 1) {
      const p = ps[0];
      const pText = p.innerText.replace(/\u200B/g, "").trim();
      const hasOnlyBr =
        pText === "" &&
        (p.innerHTML === "<br>" ||
          p.innerHTML === "" ||
          p.innerHTML === "&nbsp;");
      return hasOnlyBr;
    }
    return true;
  }

  _getPlainTextFromEditor() {
    // Construye líneas por <p> (como chats reales)
    const ps = Array.from(this.input.querySelectorAll("p"));
    if (ps.length === 0) return this.input.innerText.trim();

    const lines = ps.map((p) => p.innerText.replace(/\u200B/g, "").trimEnd());
    // Elimina líneas finales vacías
    while (lines.length && lines[lines.length - 1] === "") lines.pop();
    // Elimina líneas iniciales vacías (opcional)
    while (lines.length && lines[0] === "") lines.shift();

    return lines.join("\n").trim();
  }

  _setDictationTextPreservingParagraphs(fullText) {
    this._ensureParagraph();

    const ps = this.input.querySelectorAll("p");
    const lastP = ps.length ? ps[ps.length - 1] : null;

    if (!lastP) {
      const p = document.createElement("p");
      p.innerText = fullText;
      this.input.innerHTML = "";
      this.input.appendChild(p);
    } else {
      lastP.innerText = fullText;
    }

    this._moveCursorToEnd();
  }

  _moveCursorToEnd() {
    this.input.focus();
    const range = document.createRange();
    range.selectNodeContents(this.input);
    range.collapse(false);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  _insertTextAtCursor(text) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) {
      this._ensureParagraph();
      this.input
        .querySelector("p:last-child")
        .appendChild(document.createTextNode(text));
      this._moveCursorToEnd();
      return;
    }
    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(document.createTextNode(text));
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
  }

  _insertNewParagraph() {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) {
      this._ensureParagraph();
      this.input.insertAdjacentHTML("beforeend", "<p><br></p>");
      this._moveCursorToEnd();
      return;
    }

    let node = sel.anchorNode;
    while (node && node !== this.input && node.nodeName !== "P") {
      node = node.parentNode;
    }

    if (!node || node === this.input) {
      this._ensureParagraph();
      node = this.input.querySelector("p:last-child");
    }

    const newP = document.createElement("p");
    newP.innerHTML = "<br>";

    if (node && node.parentNode === this.input) {
      node.insertAdjacentElement("afterend", newP);
    } else {
      this.input.appendChild(newP);
    }

    const range = document.createRange();
    range.selectNodeContents(newP);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
  }

  _updateComposerAlignment() {
    const isMultiline = this.input.querySelectorAll("p").length > 1;

    if (isMultiline) {
      this.input.closest(".ght-composer")?.classList.add("multiline");
    } else {
      this.input.closest(".ght-composer")?.classList.remove("multiline");
    }
  }

  //-----------------------------------------------------------------------------------

  async _sendMessage(message, chatSession) {
    if (this.showSplash) {
      let tempId = "temp-" + Math.random().toString(36).substring(2, 15);

      this.chatSessions = [
        {
          id: tempId,
          name: message,
          messageContainer: null,
          agent: this.agents.find(
            (agent) => agent.agentId === this.splashAgentSelect.value,
          )?.name,
          agentId: this.splashAgentSelect.value,
          isNewChat: false,
          userId: this.genesisId,
        },
      ];

      this.showSplash = false;

      this.botPanel.content.style.display = "block";
      this.botPanel.footer.classList.remove(
        "ght-bot-splash-screen",
        "ght-bot-splash-screen-bg",
      );

      this.botPanel.footer
        .querySelector(".ght-bot-input-prompt")
        .classList.add("ght-hidden");
      this.footerSettingsContainer.style.display = "block";
      this.splashScreen.style.display = "none";

      await this._addNewChatSession(this.chatSessions[0]);
      this._createUserMessage(message, tempId);

      this.mainContainer
        .querySelector(`[data-chat-main-container-id="${tempId}"]`)
        .classList.remove("ght-hidden");

      this._showOrHideMessageLoader(tempId, true);
      this._setLoaderMessageText(tempId, "Analyzing...");

      try {
        let beginConversation = await this._beginConversation({
          userId: this.genesisId,
          agentId: this.splashAgentSelect.value,
          contextMessage: message,
          asyncMode: this.asyncMode,
          files: this.attachtments,
          agentBridgeContext: {
            mcpConfig: [
              {
                mcpname: "wfgraphql",
                headers: [
                  {
                    name: "Ocp-Apim-Subscription-Key",
                    value: "d83c45ae6f9849a49e4adeab575966e8",
                  },
                ],
              },
            ],
          },
        });

        let currentSessionId = beginConversation.chatThreadId;

        this.chatSessions.find((chat) => chat.id === tempId).id =
          beginConversation.chatThreadId;

        this.userChatsContainer
          .querySelector(`[data-chat-id="${tempId}"]`)
          .setAttribute("data-chat-id", currentSessionId);

        this.mainContainer
          .querySelector(`[data-chat-main-container-id="${tempId}"]`)
          .setAttribute("data-chat-main-container-id", currentSessionId);

        this.mainContainer
          .querySelector(`[data-chat-message-loader-id="${tempId}"]`)
          .setAttribute("data-chat-message-loader-id", currentSessionId);

        if (this.asyncMode == true) {
          if (
            !this.signalRConnection ||
            this.signalRConnection.state !==
              signalR.HubConnectionState.Connected
          ) {
            console.error("GHTBOT --> SignalR connection is not established.");
            return;
          }

          await this.signalRConnection.invoke("JoinThread", currentSessionId);
        } else {
          this._resolveMessageResponse(
            beginConversation.assistantContent,
            beginConversation.assistantMessageId,
            currentSessionId,
          );

          this._showOrHideMessageLoader(currentSessionId, false);
        }
      } catch (error) {
        console.error("Error beginning conversation:", error);
        return;
      }
    } else {
      if (chatSession) {
        this._createUserMessage(message, chatSession.id);
        this._showOrHideMessageLoader(chatSession.id, true);
        this._setLoaderMessageText(chatSession.id, "Analyzing...");

        if (chatSession.isNewChat) {
          this.userChatsContainer
            .querySelector(`[data-chat-id="${chatSession.id}"]`)
            .querySelector(".ght-text-static").textContent = message;

          this.userChatsContainer
            .querySelector(`[data-chat-id="${chatSession.id}"]`)
            .querySelector(".ght-text-animated").textContent = message;

          this.mainContainer
            .querySelector(`[data-chat-main-container-id="${chatSession.id}"]`)
            .querySelector(".ght-bot-chat-title-chat-text").textContent =
            message;

          let beginConversation = await this._beginConversation({
            userId: chatSession.userId,
            agentId: chatSession.agentId,
            contextMessage: message,
            asyncMode: this.asyncMode,
            files: this.attachtments,
            agentBridgeContext: {
              mcpConfig: [
                {
                  mcpname: "wfgraphql",
                  headers: [
                    {
                      name: "Ocp-Apim-Subscription-Key",
                      value: "d83c45ae6f9849a49e4adeab575966e8",
                    },
                  ],
                },
              ],
            },
          });

          chatSession.isNewChat = false;

          this.userChatsContainer
            .querySelector(`[data-chat-id="${chatSession.id}"]`)
            .setAttribute("data-chat-id", beginConversation.chatThreadId);

          this.mainContainer
            .querySelector(`[data-chat-main-container-id="${chatSession.id}"]`)
            .setAttribute(
              "data-chat-main-container-id",
              beginConversation.chatThreadId,
            );

          this.mainContainer
            .querySelector(`[data-chat-message-loader-id="${chatSession.id}"]`)
            .setAttribute(
              "data-chat-message-loader-id",
              beginConversation.chatThreadId,
            );

          chatSession.id = beginConversation.chatThreadId;

          if (this.asyncMode == true) {
            if (
              !this.signalRConnection ||
              this.signalRConnection.state !==
                signalR.HubConnectionState.Connected
            ) {
              console.error(
                "GHTBOT --> SignalR connection is not established.",
              );
              return;
            }

            await this.signalRConnection.invoke("JoinThread", chatSession.id);
          } else {
            this._showOrHideMessageLoader(chatSession.id, false);

            this._resolveMessageResponse(
              beginConversation.assistantContent,
              beginConversation.assistantMessageId,
              chatSession.id,
            );
          }

          this.input.classList.remove("ght-disabled");
        } else {
          let data = {
            chatThreadId: chatSession.id,
            userId: chatSession.userId,
            message: message,
            agentId: chatSession.agentId,
            files: this.attachtments,
          };

          if (this.asyncMode == true) {
            await this._send(data);
          } else {
            let response = await this._send(data);

            this._showOrHideMessageLoader(chatSession.id, false);

            this._resolveMessageResponse(
              response.assistantContent,
              response.assistantMessageId,
              chatSession.id,
            );
          }

          this.input.classList.remove("ght-disabled");
        }
      }
    }

    this.input.focus();
  }

  _createUserMessage(content, chatId) {
    const el = document.createElement("div");
    el.classList.add("ght-bot-message", "ght-bot-message-user");

    let html = `
    <div class="ght-bot-message-name">${this.userName || "User"}</div>
    <div class="ght-bot-message-content">${content}</div>`;

    if (this.attachtments.length > 0) {
      html += `<div class="ght-bot-message-attachtments">`;
      this.attachtments.forEach((att) => {
        html += `
          <div class="ght-bot-message-attachtment">
            <i class="ght-icons ght-icons-clip"></i>
            <span>${att.name}</span>
          </div>
        `;
      });
      html += `</div>`;

      this.attachtments = [];

      this.botPanel.footer.querySelector(
        ".ght-bot-files-preview-container",
      ).innerHTML = "";
      this.botPanel.footer
        .querySelector(".ght-bot-files-preview-container")
        .classList.add("ght-hidden");
    }

    html += `<div class="ght-bot-message-time">
      ${new Date().toLocaleTimeString()}      
    </div> `;

    html += `<div class="ght-bot-chat-message-error ght-hidden">
      <i class='ght-icons ght-icons-alert'></i>
      ${window.GHT.langHandler.translate(
        "there_was_an_error_processing_your_request",
        this.language,
      )}
    </div>
  `;

    el.innerHTML = html;
    this.mainContainer
      .querySelector(`[data-chat-main-container-id="${chatId}"]`)
      .querySelector(".ght-bot-messages-container")
      .appendChild(el);
  }

  _showOrHideMessageLoader(chatId, show) {
    if (show) {
      this.mainContainer
        .querySelector(`[data-chat-message-loader-id="${chatId}"]`)
        .classList.remove("ght-hidden");
    } else {
      this.mainContainer
        .querySelector(`[data-chat-message-loader-id="${chatId}"]`)
        .classList.add("ght-hidden");
    }

    this.mainContainer
      .querySelector(`[data-chat-main-container-id="${chatId}"]`)
      .querySelector(".ght-bot-messages-container").scrollTop =
      this.mainContainer
        .querySelector(`[data-chat-main-container-id="${chatId}"]`)
        .querySelector(".ght-bot-messages-container").scrollHeight;
  }

  _setLoaderMessageText(chatId, text) {
    this.mainContainer
      .querySelector(`[data-chat-message-loader-id="${chatId}"]`)
      .querySelector(".ght-bot-message-loader-text").textContent = text;
  }

  async _resolveMessageResponse(message, messageId, chatId) {
    const inferred = this._inferResponseType(message);
    const agentName = this.chatSessions.find(
      (chat) => chat.id === chatId,
    )?.agent;
    const node = this._renderBotResponse(
      inferred,
      messageId,
      chatId,
      agentName,
    );

    this.mainContainer
      .querySelector(`[data-chat-main-container-id="${chatId}"]`)
      .querySelector(".ght-bot-messages-container")
      .appendChild(node);

    const selectedChatId = this.userChatsContainer
      .querySelector(".ght-bot-user-chat.ght-selected")
      ?.getAttribute("data-chat-id");

    if (selectedChatId !== chatId) {
      this.userChatsContainer
        .querySelector(`[data-chat-id="${chatId}"]`)
        .querySelector(".ght-bot-chat-message-unread-indicator")
        .classList.remove("ght-hidden");
    }

    this.mainContainer
      .querySelector(`[data-chat-main-container-id="${chatId}"]`)
      .querySelector(".ght-bot-messages-container").scrollTop =
      this.mainContainer
        .querySelector(`[data-chat-main-container-id="${chatId}"]`)
        .querySelector(".ght-bot-messages-container").scrollHeight;
  }

  _inferResponseType(rawResponse) {
    return { type: "markdown", content: rawResponse };

    // try {
    //   const parsed = JSON.parse(rawResponse);
    //   if (
    //     typeof parsed === "object" &&
    //     (parsed.title ||
    //       parsed.subtitle ||
    //       parsed.description ||
    //       parsed.options)
    //   ) {
    //     return { type: "card", content: parsed };
    //   }
    // } catch (err) {}

    // const imageRegex =
    //   /(https?:\/\/[^\s)]+?\.(?:png|jpe?g|gif|webp)(?:\?[^\s)]*)?)/gi;

    // const matchesImg = [...rawResponse.matchAll(imageRegex)];
    // if (matchesImg.length > 0) {
    //   return {
    //     type: "image",
    //     content: matchesImg.map((m) => ({ content: m[1] })),
    //   };
    // }

    // const markdownPattern =
    //   /(^#{1,6}\s)|(\*\*.*\*\*)|(`.*`)|(^- )|(\|.*\|)|(---+)/m;
    // if (markdownPattern.test(rawResponse)) {
    //   return { type: "markdown", content: rawResponse };
    // }

    // const fileRegex = /(https?:\/\/[^\s]+?\.(?:pdf|zip|docx|xlsx))/gi;
    // const matchesFile = [...rawResponse.matchAll(fileRegex)];

    // if (matchesFile.length > 0) {
    //   return {
    //     type: "document",
    //     content: matchesFile.map((m) => ({
    //       content: m[0],
    //     })),
    //   };
    // }

    // return { type: "text", content: rawResponse };
  }

  _renderBotResponse(response, messageId, chatId, agentName) {
    const botMessageElement = document.createElement("div");
    botMessageElement.classList.add("ght-bot-message", "ght-bot-message-bot");

    const headerHTML = `
    <div class="ght-bot-message-name">
      ${agentName || this.botName || "Agent"}      
    </div>
  `;

    const contentContainer = document.createElement("div");
    contentContainer.classList.add("ght-bot-message-content");

    switch (response.type) {
      case "text":
        contentContainer.textContent = response.content;
        break;

      case "markdown":
        contentContainer.innerHTML = this._mockMarkdownToHTML(response.content);

        const tables = contentContainer.querySelectorAll("table");
        tables.forEach((table) => {
          const wrapper = document.createElement("div");
          wrapper.classList.add("ght-bot-table-wrapper");

          table.classList.add("ght-bot-table");

          table.parentNode.insertBefore(wrapper, table);
          wrapper.appendChild(table);
        });

        const images = contentContainer.querySelectorAll("img");

        images.forEach((img) => {
          img.classList.add("ght-bot-message-image");
          img.setAttribute("data-img-preview", "true");
          img.setAttribute("data-ght-tooltip", "Click To Preview");
        });

        break;

      case "card":
        contentContainer.innerHTML = this._renderCards(response.content);
        break;

      case "image":
        const imgContainer = document.createElement("div");
        imgContainer.classList.add("ght-bot-message-image-container");

        response.content.forEach((image) => {
          const element = document.createElement("img");
          element.src = image.content;
          element.classList.add("ght-bot-message-image");
          element.setAttribute("data-img-preview", "true");
          element.setAttribute("data-ght-tooltip", "Click To Preview");
          imgContainer.appendChild(element);
        });

        contentContainer.appendChild(imgContainer);
        break;

      case "document":
        const docList = document.createElement("div");
        docList.classList.add("ght-bot-message-document-list");
        response.content.forEach((doc) => {
          const element = document.createElement("a");
          element.href = doc.content;
          element.textContent = doc.content;
          element.classList.add("ght-bot-message-document");
          docList.appendChild(element);
        });
        contentContainer.appendChild(docList);
        break;

      default:
        contentContainer.textContent = "[Unsupported content type]";
        break;
    }

    const footerHTML = `
    <div class="ght-bot-message-time">
     <div class="ght-bot-feedback-container" data-message-id="${messageId}">
          <i class='ght-icons ght-icons-positive-feedback ght-bot-feedback'></i>
          <i class='ght-icons ght-icons-negative-feedback ght-bot-feedback'></i>
          <i class='ght-icons ght-icons-help-center ght-bot-comment-feedback'></i>
      </div>      
      <div>
        ${new Date().toLocaleTimeString()}
      </div>      
    </div>
    <div class="ght-bot-chat-message-error ght-hidden">
    <i class='ght-icons ght-icons-alert'></i>
      ${window.GHT.langHandler.translate(
        "there_was_an_error_processing_your_request",
        this.language,
      )}
    </div>
    `;

    botMessageElement.innerHTML = headerHTML;
    botMessageElement.appendChild(contentContainer);
    botMessageElement.insertAdjacentHTML("beforeend", footerHTML);

    botMessageElement.querySelectorAll(".ght-bot-feedback").forEach((icon) => {
      icon.addEventListener("click", async () => {
        const isPositive = icon.classList.contains(
          "ght-icons-positive-feedback",
        );

        this.botPanel.showLoader();

        try {
          await this._rating(
            messageId,
            this.chatSessions.find((chat) => chat.id === chatId).agentId,
            isPositive,
          );

          this.botPanel.hideLoader();
          icon.classList.add("ght-bot-feedback-selected");
          let siblings = icon.parentNode.querySelectorAll(".ght-icons");
          siblings.forEach((sibling) => {
            sibling.classList.add("ght-disabled");
          });
        } catch (error) {
          this.botPanel.hideLoader();
          icon.parentElement.parentElement.parentElement
            .querySelector(".ght-bot-chat-message-error")
            .classList.remove("ght-hidden");
          console.error("GHTBOT --> Error sending feedback:", error);
          return;
        }
      });
    });

    botMessageElement
      .querySelector(".ght-bot-comment-feedback")
      .addEventListener("click", () => {
        ghtAlert.show({
          title: "Comment",
          text: "Please provide your comment about this response:",
          body: `            
            <textarea style="width: 100%;" id="_ght-bot-comment-user-feedback" class="ght-textarea" placeholder="Comment"></textarea>
          `,
          icon: "help-center",
          iconColor: "#3d8b40",
          closeBtn: true,
          confirmBtn: true,
          cancelBtn: true,
          confirmBtnText: "Submit",
          cancelBtnText: "Cancel",
          clickOutside: true,
          keyboard: true,
          onConfirm: ({ body }) => {
            const text = body.querySelector(
              "#_ght-bot-comment-user-feedback",
            ).value;
            console.log("Comment:", text);
          },
          onCancel: () => {
            console.log("Canceled");
          },
        });
      });

    return botMessageElement;
  }

  _mockMarkdownToHTML(markdown) {
    let html = "";

    if (this.markdown) {
      html = this.markdown.render(markdown);
    } else {
      html = markdown
        .replace(/^### (.*$)/gim, "<h3>$1</h3>")
        .replace(/^## (.*$)/gim, "<h2>$1</h2>")
        .replace(/^# (.*$)/gim, "<h1>$1</h1>")
        .replace(/\*\*(.*)\*\*/gim, "<b>$1</b>")
        .replace(/\*(.*)\*/gim, "<i>$1</i>")
        .replace(/`(.*?)`/gim, "<code>$1</code>")
        .replace(/\n/gim, "<br>");
    }

    return html.trim();
  }

  _renderCards(card) {
    let html = `<div class="ght-card">`;
    html += `<div class="ght-card-header">`;
    html += `<span class="ght-card-title">${card.title || ""}</span>`;
    if (card.subtitle) {
      html += `<span class="ght-card-subtitle">${card.subtitle}</span>`;
    }

    html += `<div class="ght-card-content">`;
    html += `<p class="ght-card-description">${card.description || ""}</p>`;

    if (card.options && Array.isArray(card.options)) {
      html += `<div class="ght-card-options ght-bot-card-options">`;
      card.options.forEach((option) => {
        html += `<button type="button" class="ght-btn ght-btn-secondary ght-card-option-btn ght-bot-card-btn" data-label="${option.label}" data-value="${option.value}">${option.label}</button>`;
      });
      html += `</div>`;
    }

    html += `</div>`;
    html += `</div>`;
    html += `</div>`;
    return html;
  }

  //API Methods-----------------------------------------------------------------------------------

  async _beginConversation(data) {
    const res = await fetch(`${this.apiURL}conversations/begin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-AgentBridge-Key": this.apiKey,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    return result;
  }

  async _send(data) {
    const res = await fetch(`${this.apiURL}conversations/send`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-AgentBridge-Key": this.apiKey,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    return result;
  }

  async _rating(messageId, agentId, rating) {
    const data = {
      userId: this.genesisId,
      agentId: agentId,
      isLiked: rating,
    };

    const res = await fetch(`${this.apiURL}messages/${messageId}/rating`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-AgentBridge-Key": this.apiKey,
      },
      body: JSON.stringify(data),
    });

    const result = await res.json();
    return result;
  }

  //-----------------------------------------------------------------------------------

  // _beginStreamMessage() {
  //   // crea el bubble vacío
  //   const botMessageElement = this._renderBotResponse({
  //     type: "text",
  //     content: "",
  //   });
  //   this.currentMessageContainer.appendChild(botMessageElement);

  //   // crea un TextNode y escribe ahí (MUY performante)
  //   const contentEl = botMessageElement.querySelector(
  //     ".ght-bot-message-content"
  //   );
  //   contentEl.classList.add("ght-streaming"); // opcional: estilo temporal
  //   contentEl.style.whiteSpace = "pre-wrap"; // respeta saltos de línea
  //   const textNode = document.createTextNode("");
  //   contentEl.appendChild(textNode);

  //   this._streamState.el = contentEl;
  //   this._streamState.textNode = textNode;
  //   this._streamState.buffer = "";
  //   this._streamState.raf = null;

  //   return botMessageElement; // por si lo necesitas
  // }

  // _appendStreamToken(token) {
  //   if (!this._streamState.textNode) return;
  //   this._streamState.buffer += token;

  //   if (this._streamState.raf) return;
  //   this._streamState.raf = requestAnimationFrame(() => {
  //     this._streamState.textNode.data += this._streamState.buffer;
  //     this._streamState.buffer = "";
  //     this._streamState.raf = null;

  //     // scroll suave
  //     this.currentMessageContainer.scrollTo({
  //       top: this.currentMessageContainer.scrollHeight,
  //       behavior: "smooth",
  //     });
  //   });
  // }

  // _endStreamMessage(finalContent) {
  //   if (!this._streamState.el) return;

  //   // Limpia estado temporal
  //   cancelAnimationFrame(this._streamState.raf);
  //   this._streamState.raf = null;

  //   // Render FINAL con infer + markdown-it
  //   const inferred = this._inferResponseType(finalContent);
  //   const replacement = this._renderBotResponse(inferred);

  //   // Reemplaza el bubble (no crees otro)
  //   const bubble = this._streamState.el.closest(".ght-bot-message-bot");
  //   bubble.replaceWith(replacement);

  //   // scroll al final
  //   this.currentMessageContainer.scrollTop =
  //     this.currentMessageContainer.scrollHeight;

  //   // limpia referencias
  //   this._streamState.el = null;
  //   this._streamState.textNode = null;
  // }

  // _generateId() {
  //   return "sess-" + Math.random().toString(36).substr(2, 9);
  // }

  _addNewChatSession(chat, isSelected = true) {
    let isCollapsed =
      this.userChatsContainerToggle.classList.contains("ght-collapsed");

    let currentChatHtml = document.createElement("div");
    let currentChatLabelContainer = document.createElement("div");
    let currentChatLabel = document.createElement("span");
    let currentChatLabelAgent = document.createElement("span");
    let collapsedIcon = document.createElement("i");
    let chatTitleContainer = document.createElement("div");

    chatTitleContainer.innerHTML = `
      <div class="ght-bot-chat-title-container">
        <div class="ght-bot-chat-title-container-wrap">
          <span class="ght-bot-chat-title-agent-text">${chat.agent} - </span>
          <span class="ght-bot-chat-title-chat-text ght-text-bold"> ${chat.name}</span>
        </div>
        <div class="ght-bot-chat-title-container-icons">
          <i class='ght-icons ght-icons-delete ght-bot-chat-delete'></i>
        </div>
      </div>
    `;

    currentChatLabelContainer.classList.add(
      "ght-bot-user-chat-label-container",
    );

    currentChatLabel.classList.add(
      "ght-bot-user-chat-label",
      "ght-text-ellipsis",
      "ght-scrolling-text",
    );

    currentChatLabelAgent.classList.add(
      "ght-bot-user-chat-agent-label",
      "ght-text-ellipsis",
      "ght-font-size-12",
      "ght-scrolling-text",
    );

    currentChatLabelAgent.innerHTML = `
      <span class="ght-text-static ght-text-bold">${chat.agent}</span>
      <span class="ght-text-animated ght-text-bold">${chat.agent}</span>
    `;

    currentChatHtml.classList.add("ght-bot-user-chat", "ght-anim-in");

    collapsedIcon.classList.add(
      "ght-bot-user-chat-collapsed-icon",
      "ght-icons",
      "ght-icons-help-center",
      "ght-hidden",
    );

    if (isCollapsed) {
      collapsedIcon.classList.remove("ght-hidden");
      currentChatLabelContainer.classList.add("ght-hidden");
      currentChatHtml.classList.add("ght-collapsed");
    }

    if (isSelected) {
      currentChatHtml.classList.add("ght-selected");
    }

    currentChatHtml.setAttribute("data-chat-id", chat.id);
    currentChatHtml.setAttribute("data-title", chat.name);
    currentChatLabel.innerHTML = `
      <span class="ght-text-static ">${chat.name}</span>
      <span class="ght-text-animated ">${chat.name}</span>
    `;

    currentChatLabelContainer.appendChild(currentChatLabel);
    currentChatLabelContainer.appendChild(currentChatLabelAgent);

    let unreadMessageIndicator = document.createElement("span");
    unreadMessageIndicator.classList.add(
      "ght-bot-chat-message-unread-indicator",
      "ght-hidden",
    );

    currentChatHtml.appendChild(currentChatLabelContainer);
    currentChatHtml.appendChild(collapsedIcon);
    currentChatHtml.appendChild(unreadMessageIndicator);

    currentChatHtml.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      this._switchChat(chat.id);
    });

    let mainChatContainer = document.createElement("div");
    mainChatContainer.classList.add("ght-bot-main-panel", "ght-hidden");
    mainChatContainer.setAttribute("data-chat-main-container-id", chat.id);

    let messagesContainer = document.createElement("div");
    messagesContainer.classList.add("ght-bot-messages-container");

    let statusBar = document.createElement("div");
    statusBar.classList.add("ght-bot-status-bar", "ght-hidden");
    statusBar.setAttribute("data-chat-message-loader-id", chat.id);

    let messageLoader = document.createElement("div");
    messageLoader.classList.add("ght-bot-message-loader-container");

    messageLoader.innerHTML = `
      <div class="ght-bot-message-loader">
        <div class="ght-bot-message-loader-dot"></div>
        <div class="ght-bot-message-loader-dot"></div>
        <div class="ght-bot-message-loader-dot"></div>
      </div>
      <div>
        <span class="ght-bot-message-loader-text ght-text-ellipsis"></span>
      </div>
    `;

    statusBar.appendChild(messageLoader);

    mainChatContainer.appendChild(chatTitleContainer);
    mainChatContainer.appendChild(messagesContainer);
    mainChatContainer.appendChild(statusBar);

    this.mainContainer.appendChild(mainChatContainer);
    this.userChatsContainer.appendChild(currentChatHtml);

    currentChatHtml.addEventListener("animationend", () => {
      currentChatHtml.classList.remove("ght-anim-in");
    });

    chatTitleContainer
      .querySelector(".ght-bot-chat-delete")
      .addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        this._deleteChat(chat.id);
      });
  }

  _switchChat(chatId) {
    this.userChatsContainer
      .querySelectorAll(".ght-bot-user-chat")
      .forEach((chatTab) => {
        chatTab.classList.remove("ght-selected");
      });

    this.userChatsContainer
      .querySelector(`[data-chat-id="${chatId}"]`)
      .classList.add("ght-selected");

    this.userChatsContainer
      .querySelector(`[data-chat-id="${chatId}"]`)
      .querySelector(".ght-bot-chat-message-unread-indicator")
      .classList.add("ght-hidden");

    this.mainContainer
      .querySelectorAll(".ght-bot-main-panel")
      .forEach((chatMainContainer) => {
        chatMainContainer.classList.add("ght-hidden");
      });

    this.mainContainer
      .querySelector(`[data-chat-main-container-id="${chatId}"]`)
      .classList.remove("ght-hidden");
  }

  _deleteChat(chatId) {
    if (this.chatSessions.length === 1) {
      return;
    }

    const selectedChatTab = this.mainContainer.querySelector(
      `[data-chat-id="${chatId}"]`,
    );
    const isSelected = selectedChatTab.classList.contains("ght-selected");

    this.chatSessions = this.chatSessions.filter((session) => {
      if (session.id === chatId) {
        const chatTab = this.userChatsContainer.querySelector(
          `[data-chat-id="${session.id}"]`,
        );
        chatTab.classList.add("ght-anim-out");
        chatTab.addEventListener(
          "animationend",
          () => {
            chatTab.remove();
            this.mainContainer
              .querySelector(`[data-chat-main-container-id="${session.id}"]`)
              .remove();
          },
          { once: true },
        );
        return false;
      }
      return true;
    });

    if (isSelected) {
      this._switchChat(this.chatSessions[0].id);
    }
  }

  _generateUniqueId() {
    return ([1e7] + -1e3 + -4e3 + -8e3 + -1e11).replace(/[018]/g, (c) =>
      (
        c ^
        (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (c / 4)))
      ).toString(16),
    );
  }
}

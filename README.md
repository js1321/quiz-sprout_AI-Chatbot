# Quiz Sprout

**A Chrome study companion for sustainability quizzes on [Quizzability](https://www.quizzability.com/en).**

Built by Jiashuo (Oscar) Shen as a student prototype for [Future17](https://www.exeter.ac.uk/study/future17/), a programme led by the University of Exeter and QS.

When a learner gets stuck on the word *barrier*, a short definition may be enough to continue. After submission, the same learner can revisit the question, ask why an answer fits, and try a new example. Quiz Sprout keeps that conversation beside the quiz.

## What you can do

| Activity | How to use it |
| --- | --- |
| **Understand a question** | Hover for an English definition or open **Study chat** to discuss the wording. The assistant uses the visible quiz context. |
| **Review vocabulary** | Choose **My flashcards → Highlight a word** and click a term on the page. Save it, then use **Review cards** to practise recall. |
| **Practise an idea** | Select **Try a new example** or **Play SDG Challenge** for a three-round game about the UN Sustainable Development Goals. |
| **Learn from a mistake** | In **Past results**, expand a completed question and choose **Explain this question** or **Summarize results**. |
| **Check a claim** | **Further reading** links to the UN goals and the International Energy Agency. Students can compare the answer with these sources themselves. |

Drag the robot or notebook to move it. Close the notebook and pause for a short SDG field note.

## Try it in Chrome

Chrome 116 or later supports this Manifest V3 extension. **Demo mode works without an AI account or API key.**

1. On GitHub, choose **Code → Download ZIP**. Extract the ZIP into a folder you can keep.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted folder that directly contains `manifest.json`.
4. Open or refresh [Quizzability](https://www.quizzability.com/en). Click the robot to open **Study chat**.
5. To check the installation, highlight a word, select **Save flashcard**, and find it in **My flashcards**.

> Unsure how to install it? An AI assistant with Agent mode and access to your files and Chrome can guide you. Try asking it, “Help me install Quiz Sprout from this ZIP as an unpacked Chrome extension. Check that the robot opens on Quizzability in Demo mode.”

Keep the extracted folder in place. After updating its files, click **Reload** on the extension card and refresh Quizzability.

## Choose an AI connection

**Demo** uses a built-in glossary, question rules and practice exercises. Unfamiliar words may be sent to the [Free Dictionary API](https://dictionaryapi.dev/). For open-ended conversations and newly generated exercises, choose **Connect AI**.

### Local model with Ollama

[Ollama](https://ollama.com/) runs a downloaded model on your computer.

1. Start Ollama and download a chat model.
2. Select **Connect AI → Ollama on this computer → Find models**. Approve access to your local server when prompted.
3. The default endpoint is `http://localhost:11434/v1/chat/completions`. Leave the key empty for a standard local installation.
4. Choose the model, click **Test & connect**, then return to **Study chat**. Quiz Sprout manages the conversation.

If discovery fails, check the server, port and installed models. For a 403 response, review the exact extension origin in the error and the [Ollama FAQ](https://docs.ollama.com/faq) before adjusting `OLLAMA_ORIGINS`.

### Hosted model

Choose **Custom compatible server** and enter a trusted HTTPS Chat Completions endpoint, model ID and API key if required. Use **Test & connect**. Provider charges and data policies apply. Enter credentials only in the connection form.

## How it works

The extension runs directly from this repository. Chrome loads the scripts listed in `manifest.json`. The interface and page helpers read selected content, while `worker.js` handles model requests and built-in activities. The connection form lives in `connect.html` and `connect.js`.

The prototype uses browser-side quiz context to guide responses. Server-side verification of quiz submission and automatic retrieval of cited UN or IEA passages are proposed improvements. The current reading links support manual verification.

## Screenshots and privacy

- To enable capture, click Quiz Sprout in Chrome’s toolbar on the Quizzability tab. Choose **Capture & explain** and drag over a region. Double-click selects the visible page. Press **Esc** to cancel before selecting.
- **Selecting a region sends it immediately to the connected model.** Keep names and private details outside the selection. A vision model can interpret pixels. Demo mode uses text from the selected area.
- A connected model may receive the learner’s request, a page excerpt and up to three recent exchanges from the same quiz context. Check the destination before sharing classroom material.
- Chrome stores up to 60 flashcards and 24 exchanges per connection locally. The transcript omits screenshot pixels. Connection settings and keys last for the browser session. Reconnect after restarting Chrome.

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type !== "copy") return;
  const textarea = document.createElement("textarea");
  textarea.value = msg.text;
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
});

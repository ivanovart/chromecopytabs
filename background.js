async function copyToClipboard(text) {
  const existingContexts = await chrome.runtime.getContexts({
    contextTypes: ["OFFSCREEN_DOCUMENT"],
  });

  if (!existingContexts.length) {
    await chrome.offscreen.createDocument({
      url: "offscreen.html",
      reasons: ["CLIPBOARD"],
      justification: "Copy tab URLs to clipboard",
    });
  }

  await chrome.runtime.sendMessage({ type: "copy", text });
}

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "copy-tabs") return;

  const highlighted = await chrome.tabs.query({
    highlighted: true,
    currentWindow: true,
  });

  // If only one tab is highlighted, use just the active tab.
  // If multiple are explicitly selected (Cmd+Click), use all of them.
  const tabs =
    highlighted.length > 1
      ? highlighted
      : await chrome.tabs.query({ active: true, currentWindow: true });

  const urls = tabs.map((tab) => tab.url).join("\n");

  try {
    await copyToClipboard(urls);

    chrome.action.setBadgeText({ text: "\u2713" });
    chrome.action.setBadgeBackgroundColor({ color: "#4CAF50" });
    setTimeout(() => chrome.action.setBadgeText({ text: "" }), 1500);
  } catch (err) {
    console.error("Failed to copy URLs:", err);
    chrome.action.setBadgeText({ text: "!" });
    chrome.action.setBadgeBackgroundColor({ color: "#F44336" });
    setTimeout(() => chrome.action.setBadgeText({ text: "" }), 1500);
  }
});

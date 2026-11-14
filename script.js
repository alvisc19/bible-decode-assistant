// ===== STEP 1: Find the parts of the page we need =====
const form = document.getElementById("ask-form");
const input = document.getElementById("question");
const chat = document.getElementById("chat");
const button = form.querySelector("button");

// ===== STEP 2: When the user clicks Send =====
form.addEventListener("submit", async function (event) {
  event.preventDefault(); // stop the page from reloading

  const passage = input.value.trim();
  if (passage === "") return;

  // Show what the user typed, then clear the box
  addMessage("user", passage);
  input.value = "";
  button.disabled = true;

  // Ask the Bible API for the passage
  try {
    const result = await getPassage(passage);
    showPassage(result);
  } catch (error) {
    addMessage(
      "assistant",
      "Sorry, I couldn't find that passage. Try something like John 3:16 or Psalm 23."
    );
  }

  button.disabled = false;
  input.focus();
});

// ===== STEP 3: Get the passage from the Bible API =====
// For now we use bible-api.com (World English Bible, free, no key needed).
// When ESV approves us, this part moves to our secret backend.
async function getPassage(passage) {
  const url = "https://bible-api.com/" + encodeURIComponent(passage);
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Passage not found");
  }

  return response.json();
}

// ===== STEP 4: Show the passage in a labeled Scripture box =====
function showPassage(result) {
  const box = document.createElement("div");
  box.className = "message assistant";

  // Label: "Scripture (World English Bible)"
  const label = document.createElement("div");
  label.className = "label";
  label.textContent = "Scripture (" + result.translation_name + ")";
  box.appendChild(label);

  // The reference, like "John 3:16"
  const reference = document.createElement("p");
  reference.innerHTML = "<strong></strong>";
  reference.querySelector("strong").textContent = result.reference;
  box.appendChild(reference);

  // The verses, each with a small verse number
  const text = document.createElement("p");
  text.className = "scripture";
  for (const verse of result.verses) {
    const number = document.createElement("span");
    number.className = "verse-number";
    number.textContent = verse.verse;
    text.appendChild(number);
    text.appendChild(document.createTextNode(verse.text.trim() + " "));
  }
  box.appendChild(text);

  // Small note about the translation
  const note = document.createElement("p");
  note.className = "note";
  note.textContent = result.translation_name + " (" + result.translation_note + ")";
  box.appendChild(note);

  chat.appendChild(box);
  chat.scrollTop = chat.scrollHeight; // scroll to the newest message
}

// ===== HELPER: Add a simple text message to the chat =====
function addMessage(who, words) {
  const box = document.createElement("div");
  box.className = "message " + who;
  const p = document.createElement("p");
  p.textContent = words;
  box.appendChild(p);
  chat.appendChild(box);
  chat.scrollTop = chat.scrollHeight;
}


// they open the reader? Change the book name and chapter number.
// The book name must be spelled exactly like it is in books.js.
const START_BOOK = "Romans";
const START_CHAPTER = 1;

// ===== STEP 1: Find the parts of the page we need =====
const bookSelect = document.getElementById("book");
const chapterSelect = document.getElementById("chapter");
const titleBox = document.getElementById("chapter-title");
const textBox = document.getElementById("chapter-text");
const noteBox = document.getElementById("translation-note");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const readerArea = document.getElementById("reader");

// The book and chapter on screen right now
let currentBook = 0;     // position in the BOOKS list (0 = Genesis)
let currentChapter = 1;

// ===== STEP 2: Fill the book dropdown, split into two groups =====
function fillBookDropdown() {
  const oldGroup = document.createElement("optgroup");
  oldGroup.label = "Old Testament";
  const newGroup = document.createElement("optgroup");
  newGroup.label = "New Testament";

  BOOKS.forEach(function (book, index) {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = book.name;
    if (index < OLD_TESTAMENT_COUNT) {
      oldGroup.appendChild(option);
    } else {
      newGroup.appendChild(option);
    }
  });

  bookSelect.appendChild(oldGroup);
  bookSelect.appendChild(newGroup);
}

// ===== STEP 3: Fill the chapter dropdown for the chosen book =====
function fillChapterDropdown(bookIndex) {
  chapterSelect.innerHTML = "";
  for (let i = 1; i <= BOOKS[bookIndex].chapters; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = "Chapter " + i;
    chapterSelect.appendChild(option);
  }
}

// ===== STEP 4: Load a chapter from the Bible API and show it =====
async function loadChapter(bookIndex, chapter) {
  currentBook = bookIndex;
  currentChapter = chapter;
  const book = BOOKS[bookIndex];

  // Make the dropdowns match
  bookSelect.value = bookIndex;
  fillChapterDropdown(bookIndex);
  chapterSelect.value = chapter;

  // Show the chapter name right away, then the text when it arrives
  titleBox.textContent = chapterName(book, chapter);
  textBox.textContent = "Loading…";
  noteBox.textContent = "";
  updateButtons();
  rememberPlace();

  // One-chapter books need the full verse range, like "Jude 1:1-25"
  let query = book.name + " " + chapter;
  if (book.verses) {
    query = book.name + " 1:1-" + book.verses;
  }

  try {
    const response = await fetch("https://bible-api.com/" + encodeURIComponent(query));
    if (!response.ok) throw new Error("Chapter not found");
    const result = await response.json();

    // If the reader moved on while this was loading, don't show old text
    if (bookIndex !== currentBook || chapter !== currentChapter) return;

    textBox.textContent = "";
    for (const verse of result.verses) {
      const number = document.createElement("span");
      number.className = "verse-number";
      number.textContent = verse.verse;
      textBox.appendChild(number);
      textBox.appendChild(document.createTextNode(verse.text.trim() + " "));
    }
    noteBox.textContent = result.translation_name + " (" + result.translation_note + ")";
  } catch (error) {
    textBox.textContent = "Sorry, this chapter couldn't load. Check your internet and try again.";
  }

  readerArea.scrollTop = 0; // jump back to the top of the chapter
}

// "Psalms" reads better as "Psalm 23" for a single chapter
function chapterName(book, chapter) {
  const name = book.name === "Psalms" ? "Psalm" : book.name;
  return name + " " + chapter;
}

// ===== STEP 5: Work out where Previous and Next go =====
function previousPlace() {
  if (currentChapter > 1) return { book: currentBook, chapter: currentChapter - 1 };
  if (currentBook > 0) {
    const book = currentBook - 1;
    return { book: book, chapter: BOOKS[book].chapters }; // last chapter of the book before
  }
  return null; // Genesis 1 has nothing before it
}

function nextPlace() {
  if (currentChapter < BOOKS[currentBook].chapters) {
    return { book: currentBook, chapter: currentChapter + 1 };
  }
  if (currentBook < BOOKS.length - 1) return { book: currentBook + 1, chapter: 1 };
  return null; // Revelation 22 is the end
}

function updateButtons() {
  const prev = previousPlace();
  const next = nextPlace();

  prevButton.disabled = prev === null;
  prevButton.textContent = prev ? "◀ " + chapterName(BOOKS[prev.book], prev.chapter) : "◀ Previous";

  nextButton.disabled = next === null;
  nextButton.textContent = next ? chapterName(BOOKS[next.book], next.chapter) + " ▶" : "Next ▶";
}

// ===== STEP 6: Shareable link + remember where the reader left off =====
function rememberPlace() {
  const book = BOOKS[currentBook].name;

  // Put the chapter in the web address, like reader.html?book=John&chapter=3
  const address = "?book=" + encodeURIComponent(book) + "&chapter=" + currentChapter;
  history.replaceState(null, "", address);

  // Save it in the browser so it opens here next time
  try {
    localStorage.setItem("lastBook", book);
    localStorage.setItem("lastChapter", currentChapter);
  } catch (error) {
    // Some browsers block saving. The reader still works without it.
  }
}

// Turn a book name like "john" into its position in the BOOKS list
function findBook(name) {
  if (!name) return -1;
  return BOOKS.findIndex(function (book) {
    return book.name.toLowerCase() === name.toLowerCase();
  });
}

// Pick the first chapter to show: link first, then saved place, then START
function startingPlace() {
  const params = new URLSearchParams(location.search);
  let saved = { book: null, chapter: null };
  try {
    saved = { book: localStorage.getItem("lastBook"), chapter: localStorage.getItem("lastChapter") };
  } catch (error) {}

  const choices = [
    { book: params.get("book"), chapter: params.get("chapter") },
    saved,
    { book: START_BOOK, chapter: START_CHAPTER }
  ];

  for (const choice of choices) {
    const index = findBook(choice.book);
    const chapter = parseInt(choice.chapter, 10);
    if (index !== -1 && chapter >= 1 && chapter <= BOOKS[index].chapters) {
      return { book: index, chapter: chapter };
    }
  }
  return { book: findBook("John"), chapter: 1 }; // safe backup
}

// ===== STEP 7: Connect the dropdowns and buttons =====
bookSelect.addEventListener("change", function () {
  loadChapter(parseInt(bookSelect.value, 10), 1);
});

chapterSelect.addEventListener("change", function () {
  loadChapter(currentBook, parseInt(chapterSelect.value, 10));
});

prevButton.addEventListener("click", function () {
  const place = previousPlace();
  if (place) loadChapter(place.book, place.chapter);
});

nextButton.addEventListener("click", function () {
  const place = nextPlace();
  if (place) loadChapter(place.book, place.chapter);
});

// ===== START =====
fillBookDropdown();
const start = startingPlace();
loadChapter(start.book, start.chapter);

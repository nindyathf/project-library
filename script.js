const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
}

function displayBooks() {
    const container = document.getElementById("library");
    container.innerHTML = "";
    myLibrary.forEach((book) => {
        const card = document.createElement("div");
        card.textContent = book.title + " oleh " + book.author;
        container.appendChild(card);
    });
}

addBookToLibrary("Atomic Habits", "James Clear", 320, true);
addBookToLibrary("Buku kedua", "Penulis kedua", 200, false);
displayBooks();

const dialog = document.getElementById("book-dialog");
const form = document.getElementById("book-form");
const newBookBtn = document.getElementById("new-book-btn");

newBookBtn.addEventListener("click", () => {
    dialog.showModal();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;
    addBookToLibrary(title, author, pages, read);
    displayBooks();
    dialog.close();
    form.reset();
});
const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    const buku = new Book(title, author, pages, read);
    myLibrary.push(buku)
}

addBookToLibrary("Atomic Habits", "James Clear", 320, true);
console.log(myLibrary);
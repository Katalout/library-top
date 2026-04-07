"use strict";

const myLibrary = [];
const body = document.querySelector("body");
const main = document.querySelector("main");

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    //the info function could go into prototypeee

    this.id = crypto.randomUUID();
};

Book.prototype.info = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages long, ${this.read}.`;
};

Book.prototype.toggleRead = function () {
    /* Add a button on each book’s display to change its read status.
    To facilitate this you will want to create Book prototype function that toggles a book instance’s read status. */
    if (this.read === "read") {
        this.read = "not read yet"
    }
    else this.read = "read";
    //why is this triggering at page load??? who tf asked you??
    console.log(this);
    console.log(myLibrary);
    // And update the library too I guesss
};

function addBookToLibrary(title, author, pages, read) {
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
};

function updateLibrary() {
    //well with this i reset and recreate cards upon submit, probably not the best performance solution but hey i don't have to consider this yettttt    
    main.innerHTML = "";
    myLibrary.forEach((book) => {
        let h2 = document.createElement("h2");
        let card = document.createElement("div");
        h2.textContent = book.title;
        main.appendChild(card);
        card.appendChild(h2);
        card.classList.add("card", "shadow");
        let par = document.createElement("p");
        par.textContent = book.info();
        card.appendChild(par);
        let deleteButton = document.createElement("button");
        card.appendChild(deleteButton);
        deleteButton.textContent = "Delete";
        deleteButton.dataset.idnr = book.id;
        deleteButton.addEventListener("click", removeBook);
        let toggleButton = document.createElement("button");
        card.appendChild(toggleButton);
        toggleButton.textContent = "Toggle read status";
        toggleButton.addEventListener("click", book.toggleRead.bind(book));

        //nmkayy esmost updatelje a szövegettt
    })
};

function updatePar(par) {
    par.textContent = this.info();
};

addBookToLibrary("The Hobbit", "J.R.R.Tolkien", 295, "read");
addBookToLibrary("Emez, the book", "Nennye", 100, "not read yet");
addBookToLibrary("Amaz, a novel", "Bastya", 99, "not read yet");

console.log(myLibrary);

updateLibrary();

const title = document.querySelector("#title");
const author = document.querySelector("#author");
const pages = document.querySelector("#pages");
const read = document.querySelector("#read");
const confirmButton = document.querySelector("#confirm");

function submitForm() {
    addBookToLibrary(title.value, author.value, pages.value, read.value);
    console.log(myLibrary[myLibrary.length - 1]);
    updateLibrary();
};

confirmButton.addEventListener("click", submitForm);

function removeBook(event) {
    const button = event.target;
    const removableID = button.dataset.idnr;
    console.log(removableID);
    let removableBookIndex = myLibrary.findIndex((book) => book.id == removableID);
    console.log(removableBookIndex);
    myLibrary.splice(removableBookIndex, 1);
    console.log(myLibrary);
    updateLibrary();
};





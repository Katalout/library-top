"use strict";

const myLibrary = [];

function Book(title, author, pages, read) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.info = function () {
        return `${this.title} by ${this.author}, ${this.pages} pages long, ${this.read}.`;
    };
    this.id = crypto.randomUUID();
};

function addBookToLibrary(title, author, pages, read) {
    // take params, create a book then store it in the array
    let newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

addBookToLibrary("The Hobbit", "J.R.R.Tolkien", 295, "read");
addBookToLibrary("Emez, the book", "Nennye", 100, "not read yet");
addBookToLibrary("Amaz, a novel", "Bastya", 99, "not read yet");

console.log(myLibrary);

// create function to (loop through array of books and) display each book on the pageeeeeeeeeee

const body = document.querySelector("body");
/* const card = document.querySelector(".card"); */

myLibrary.forEach((book) => {
    let h2 = document.createElement("h2");
    let card = document.createElement("div");
    h2.textContent = book.title;
    body.appendChild(card);
    card.appendChild(h2);
    card.classList.add("card", "shadow");
    let par = document.createElement("p");
    par.textContent = book.info();
    card.appendChild(par);

})
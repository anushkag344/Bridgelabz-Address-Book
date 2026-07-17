import * as readline from "readline-sync";
import { Contact } from "./Contact";
import { AddressBook } from "./AddressBook";

console.log("Welcome to Address Book Program");

const addressBook = new AddressBook();

const firstName = readline.question("First Name : ");
const lastName = readline.question("Last Name : ");
const address = readline.question("Address : ");
const city = readline.question("City : ");
const state = readline.question("State : ");
const zip = readline.questionInt("Zip : ");
const phone = readline.questionInt("Phone Number : ");
const email = readline.question("Email : ");

const person = new Contact(
    firstName,
    lastName,
    address,
    city,
    state,
    zip,
    phone,
    email
);

addressBook.addContact(person);

addressBook.displayContacts();
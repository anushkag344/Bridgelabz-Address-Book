import * as readline from "readline-sync";
// Use explicit .js extensions to match module resolution when compiled to JS
import { Contact } from "./Contact.js";
import { AddressBook } from "./AddressBook.js";

console.log("Welcome to Address Book Program");

const addressBook = new AddressBook();

let choice: number;

do {

    console.log("\n===== ADDRESS BOOK MENU =====");
    console.log("1. Add Contact");
    console.log("2. Edit Contact");
    console.log("3. Delete Contact");
    console.log("4. Display Contacts");
    console.log("5. Exit");

    choice = readline.questionInt("Enter Your Choice : ");

    switch (choice) {

        case 1:

            const person = new Contact(

                readline.question("First Name : "),
                readline.question("Last Name : "),
                readline.question("Address : "),
                readline.question("City : "),
                readline.question("State : "),
                readline.questionInt("Zip : "),
                readline.questionInt("Phone Number : "),
                readline.question("Email : ")

            );

            addressBook.addContact(person);

            break;

        case 2:

            const editName = readline.question("Enter First Name To Edit : ");

            const updatedPerson = new Contact(

                editName,
                readline.question("Last Name : "),
                readline.question("Address : "),
                readline.question("City : "),
                readline.question("State : "),
                readline.questionInt("Zip : "),
                readline.questionInt("Phone Number : "),
                readline.question("Email : ")

            );

            addressBook.editContact(editName, updatedPerson);

            break;

        case 3:

            const deleteName = readline.question("Enter First Name To Delete : ");

            addressBook.deleteContact(deleteName);

            break;

        case 4:

            addressBook.displayContacts();

            break;

        case 5:

            console.log("Thank You...");
            break;

        default:

            console.log("Invalid Choice");

    }

} while (choice !== 5);
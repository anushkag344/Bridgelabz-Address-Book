import { AddressBook } from "./AddressBook";
import { Contact } from "./Contact";

export class AddressBookSystem {

    addressBooks: Map<string, AddressBook> = new Map();

    cityDictionary: Map<string, Contact[]> = new Map();
    stateDictionary: Map<string, Contact[]> = new Map();

    createAddressBook(name: string): void {

        if (this.addressBooks.has(name)) {

            console.log("Address Book Already Exists");
            return;

        }

        this.addressBooks.set(name, new AddressBook());

        console.log(name + " Address Book Created Successfully");

    }

    getAddressBook(name: string): AddressBook | undefined {

        return this.addressBooks.get(name);

    }

    displayAddressBooks(): void {

        if (this.addressBooks.size === 0) {

            console.log("No Address Books Found");
            return;

        }

        console.log("\nAvailable Address Books");

        this.addressBooks.forEach((_, key) => {

            console.log(key);

        });

    }

    // UC7
    searchPersonByCity(city: string): void {

        let found = false;

        this.addressBooks.forEach((addressBook, bookName) => {

            addressBook.contacts.forEach(contact => {

                if (contact.city.toLowerCase() === city.toLowerCase()) {

                    console.log("\nAddress Book : " + bookName);
                    console.log(contact.toString());

                    found = true;

                }

            });

        });

        if (!found) {

            console.log("No Person Found");

        }

    }

    // UC7
    searchPersonByState(state: string): void {

        let found = false;

        this.addressBooks.forEach((addressBook, bookName) => {

            addressBook.contacts.forEach(contact => {

                if (contact.state.toLowerCase() === state.toLowerCase()) {

                    console.log("\nAddress Book : " + bookName);
                    console.log(contact.toString());

                    found = true;

                }

            });

        });

        if (!found) {

            console.log("No Person Found");

        }

    }

    // UC8
    updateDictionary(contact: Contact): void {

        if (!this.cityDictionary.has(contact.city)) {

            this.cityDictionary.set(contact.city, []);

        }

        this.cityDictionary.get(contact.city)?.push(contact);

        if (!this.stateDictionary.has(contact.state)) {

            this.stateDictionary.set(contact.state, []);

        }

        this.stateDictionary.get(contact.state)?.push(contact);

    }

    // UC8
    viewPersonsByCity(city: string): void {

        const persons = this.cityDictionary.get(city);

        if (!persons || persons.length === 0) {

            console.log("No Persons Found");
            return;

        }

        console.log("\nPersons in " + city);

        persons.forEach(person => console.log(person.toString()));

    }

    // UC8
    viewPersonsByState(state: string): void {

        const persons = this.stateDictionary.get(state);

        if (!persons || persons.length === 0) {

            console.log("No Persons Found");
            return;

        }

        console.log("\nPersons in " + state);

        persons.forEach(person => console.log(person.toString()));

    }

    // UC9
    countByCity(city: string): void {

        const persons = this.cityDictionary.get(city);

        if (!persons || persons.length === 0) {

            console.log("No Persons Found in " + city);
            return;

        }

        console.log("Number of Persons in " + city + " : " + persons.length);

    }

    // UC9
    countByState(state: string): void {

        const persons = this.stateDictionary.get(state);

        if (!persons || persons.length === 0) {

            console.log("No Persons Found in " + state);
            return;

        }

        console.log("Number of Persons in " + state + " : " + persons.length);

    }

}
import { Contact } from "./Contact";

export class AddressBook {

    contacts: Contact[] = [];

    // UC1 & UC6
    addContact(contact: Contact): void {

        const isDuplicate = this.contacts.some(existingContact =>
            existingContact.equals(contact)
        );

        if (isDuplicate) {
            console.log("Duplicate Contact Found. Contact Not Added.");
            return;
        }

        this.contacts.push(contact);
        console.log("Contact Added Successfully");
    }

    // UC2
    editContact(firstName: string, updatedContact: Contact): void {

        const index = this.contacts.findIndex(
            contact => contact.firstName === firstName
        );

        if (index !== -1) {
            this.contacts[index] = updatedContact;
            console.log("Contact Updated Successfully");
        } else {
            console.log("Contact Not Found");
        }

    }

    // UC3
    deleteContact(firstName: string): void {

        const index = this.contacts.findIndex(
            contact => contact.firstName === firstName
        );

        if (index !== -1) {
            this.contacts.splice(index, 1);
            console.log("Contact Deleted Successfully");
        } else {
            console.log("Contact Not Found");
        }

    }

    // UC4
    displayContacts(): void {

        if (this.contacts.length === 0) {
            console.log("Address Book is Empty");
            return;
        }

        console.log("\n------ Contact List ------");

        this.contacts.forEach(contact =>
            console.log(contact.toString())
        );

    }

    // UC10
    sortByName(): void {

        if (this.contacts.length === 0) {
            console.log("Address Book is Empty");
            return;
        }

        this.contacts.sort((a, b) =>
            a.firstName.localeCompare(b.firstName)
        );

        console.log("\nContacts Sorted By Name");
        this.displayContacts();

    }

    // UC11
    sortByCity(): void {

        if (this.contacts.length === 0) {
            console.log("Address Book is Empty");
            return;
        }

        this.contacts.sort((a, b) =>
            a.city.localeCompare(b.city)
        );

        console.log("\nContacts Sorted By City");
        this.displayContacts();

    }

    // UC11
    sortByState(): void {

        if (this.contacts.length === 0) {
            console.log("Address Book is Empty");
            return;
        }

        this.contacts.sort((a, b) =>
            a.state.localeCompare(b.state)
        );

        console.log("\nContacts Sorted By State");
        this.displayContacts();

    }

    // UC11
    sortByZip(): void {

        if (this.contacts.length === 0) {
            console.log("Address Book is Empty");
            return;
        }

        this.contacts.sort((a, b) =>
            a.zip - b.zip
        );

        console.log("\nContacts Sorted By Zip");
        this.displayContacts();

    }

    // UC12
    getContacts(): Contact[] {
        return this.contacts;
    }

}
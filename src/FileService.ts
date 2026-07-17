import * as fs from "fs";
import { Contact } from "./Contact";

export class FileService {

    private static readonly FILE_NAME = "AddressBook.txt";

    // UC12 - Write Contacts to File
    static writeToFile(contacts: Contact[]): void {

        const data = contacts
            .map(contact => contact.toString())
            .join("\n\n");

        fs.writeFileSync(this.FILE_NAME, data, "utf-8");

        console.log("Contacts Saved Successfully.");

    }

    // UC12 - Read Contacts from File
    static readFromFile(): void {

        if (!fs.existsSync(this.FILE_NAME)) {
            console.log("File Not Found.");
            return;
        }

        const data = fs.readFileSync(this.FILE_NAME, "utf-8");

        console.log("\n----- Address Book File -----");
        console.log(data);

    }

}
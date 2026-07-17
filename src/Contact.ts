export class Contact {

    constructor(
        public firstName: string,
        public lastName: string,
        public address: string,
        public city: string,
        public state: string,
        public zip: number,
        public phoneNumber: number,
        public email: string
    ) {}

    toString(): string {

        return `
First Name : ${this.firstName}
Last Name : ${this.lastName}
Address : ${this.address}
City : ${this.city}
State : ${this.state}
Zip : ${this.zip}
Phone : ${this.phoneNumber}
Email : ${this.email}`;

    }

    // UC6
    equals(other: Contact): boolean {

        return (
            this.firstName.toLowerCase() === other.firstName.toLowerCase() &&
            this.lastName.toLowerCase() === other.lastName.toLowerCase()
        );

    }

}
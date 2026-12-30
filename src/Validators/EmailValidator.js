const invalidEmails = [
    "admin@gmail.com",
    "test@gmail.com"
];

export const EmailValidator = {
    required: "Morate da unesete vas email!",
    pattern: {
        value: /^([a-zA-Z0-9._%+-]+)@gmail\.com$/,
        message: "Unesite ispravnu Gmail adresu!"
    },
    minLength: {
        value: 10,
        message: "Email mora da sadrzi minimum 10 karaktera!"
    },
    validate: {
        invalidEmailCheck: value => !invalidEmails.includes(value) || "Pogresna email adresa!"
    }
};
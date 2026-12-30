const invalidPasswords = [
    "admin",
    "123456"
];

export const PasswordValidator = {
    required: "Morate da unesete vasu lozinku!",
    validate: {
        trimCheck: value => value.trim() !== "" || "Lozinka ne moze biti prazna niti sadrzati samo razmake!",
        invalidPasswordCheck: value => !invalidPasswords.includes(value) || "Pogresna lozinka",
        capitalLetterCheck: value => /[A-Z]/.test(value) || "Lozinka mora da sadrzi barem jedno veliko slovo!",
        singLetterCheck: value => /[!#%?$]/.test(value) || "Lozinka mora da sadrzi barem jedan od sljedecim znakova: ! # % ? $"
    },
    minLength: {
        value: 5,
        message: "Morate da unesete najmanje 5 karaktera!"
    },
    maxLength: {
        value: 16,
        message: "Lozinka ne moze biti duza od 16 karaktera!"
    }
};
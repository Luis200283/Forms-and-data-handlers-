import usersStorage from '../storage/usersStorage.js'
import { body, validationResult, matchedData } from 'express-validator'

const alphaErr = "must only contain letters.";
const lenghtErr = "must be betwen 1 and 10 characters."
const emailErr = "write a valid email"
const ageError = "You must be a real person and over 18 years of age"
const bioError = "You can only enter 200 characters"

const validateUser = [
    body("firstName").trim()
        .isAlpha().withMessage(`First name ${lenghtErr}`),
    body("lastName").trim()
        .isAlpha().withMessage(`Last name ${alphaErr}`)
        .isLength({ min: 1, max: 10 }).withMessage(`Last Name ${lenghtErr}`),
    body("email").trim().notEmpty()
        .isEmail().withMessage(emailErr),
    body('age').trim().optional()
        .isInt({ min: 18, max: 120 }).withMessage(ageError),
    body('biography').trim().optional()
        .isLength({ max: 200 }).withMessage(bioError)
];

export const usersListGet = (req, res) => {
    res.render("index", {
        title: "User list",
        users: usersStorage.getUsers(),
        placeholder: 'search...',
        notFound: ''
    });
};

export const usersCreateGet = (req, res) => {
    res.render("createUser", {
        title: "Create User"
    });
};

export const usersCreatePost = [
    validateUser,
    (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("createUser", {
                title: "Create User",
                errors: errors.array(),
            });
        }
        const { firstName, lastName, email, age, biography } = matchedData(req);
        usersStorage.addUser({ firstName, lastName, email, age, biography });
        res.redirect("/");
    }
]

export const usersUpdateGet = (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    res.render("updateUser", {
        title: "Update User",
        user: user,
    })
}

export const usersUpdatePost = [
    validateUser,
    (req, res) => {
        const user = usersStorage.getUser(req.params.id);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).render("updateUser", {
                title: "Update user",
                user: user,
                errors: errors.array(),
            });
        }
        const { firstName, lastName } = matchedData(req);
        usersStorage.updateUser(req.params.id, { firstName, lastName, email, age, biography });
        res.redirect("/");
    }
];

export const usersDeletePost = (req, res) => {
    usersStorage.deleteUser(req.params.id);
    res.redirect("/");
};

export const searchUsers = (req, res) => {
    const { search } = req.query;
    const user = usersStorage.searchUser(search);
    res.render("index", {
        title: "User list",
        users: user,
        placeholder: search,
        notFound: `"${search}" Not Found`
    });
}
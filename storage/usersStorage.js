class usersStorage {
    constructor() {
        this.storage = {};
        this.id = 0;
    }

    addUser({ firstName, lastName, email, age, biography }) {
        const id = this.id;
        this.storage[id] = { id, firstName, lastName, email, age, biography };
        this.id++;
    }

    getUsers() {
        return Object.values(this.storage);
    }

    getUser(id) {
        return this.storage[id];
    }

    searchUser(search) {
        const result = [];
        let id = 0
        while (this.storage[id]) {
            const sonIguales = search.toLowerCase() === this.storage[id].firstName.toLowerCase();
            if (sonIguales) {
                result.push(this.storage[id])
            }
            ++id
        }
        return result;
    }

    updateUser(id, { firstName, lastName, email, age, biography }) {
        this.storage[id] = { firstName, lastName, email, age, biography };
    }

    deleteUser(id) {
        delete this.storage[id];
    }
}

export default new usersStorage();
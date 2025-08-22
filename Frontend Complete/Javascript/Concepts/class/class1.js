class Human {
    // Properties
    age = 23;
    #wt = 71;  // Private property
    ht = "6 feet";

    // Functionality or behavior
    isWalking() {
        console.log("I am Walking");
    }

    isRunning() {
        console.log("I am Running", this.#wt);
    }

    // Getter for private property
    get fetchWt() {
        return this.#wt;
    }

    // Setter for private property
    set modifyWt(val) {
        this.#wt = val;
    }
}

let obj = new Human();
console.log(obj.fetchWt);  // Correct way to access the private field
obj.isRunning();           // Correctly logs "I am Running 71"

// To modify the private property, use the setter
obj.modifyWt = 80;        
console.log(obj.fetchWt);  // Logs 80

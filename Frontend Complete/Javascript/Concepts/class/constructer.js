class Human{
    age;
    #height="6feet";
    weight="80kgs"


    constructor(newAge,newWeight,newHeight){

        this.age=newAge;
        this.weight=newWeight;
        this.#height=newHeight;
    }

    get fetchHeight(){
        return this.#height
    };

    set modifyHeight (val){
        return this.#height=val;
    }

}

let obj=new Human(23,71.22,"5.9 foot");
console.log(obj.fetchHeight);
console.log(obj);
// console.log(obj.fetchHeight);
// obj.modifyHeight="7feet"
// console.log(obj.fetchHeight);
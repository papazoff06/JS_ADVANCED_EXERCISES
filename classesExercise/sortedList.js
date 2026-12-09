class List{
    arr;
    size;
    constructor(){
        this.arr = [];
        this.size = 0;
    }
    add(element){
        this.arr.push(element);
        List.sort(this.arr);
        this.size = this.arr.length
        return this.arr[element];
    }
    remove(index){
        if(index >= this.arr.length || index < 0){
            throw new Error("Invalid index!!!");
        }
        this.arr.splice(index, 1);
        this.size = this.arr.length
        return this.arr[index];
    }
    get(index){
        if(index >= this.arr.length || index < 0){
            throw new Error("Invalid index!!!");
        }
        return this.arr[index];
    }

    static sort (arr){
        return arr.sort((a, b) => a - b)
    }
}


let list = new List();
list.add(5);
list.add(6);
list.add(7);
console.log(list.get(1)); 
list.remove(1);
console.log(list.get(1));

class stack {
    constructor() {
        this.container = ['Fish']
    }

    Length() {
        return this.container.length;
    }

    isEmpty() {
        // if(this.Length()==0) {
        //      return{status: true, message: 'Stack is empty'};
        // } else{
        //     return{status: false, message: 'Stack is not empty'};
        // }
        return this.Length() == 0 ? { status: true, message: 'Stack is empty' } : { status: false, message: 'Stack is not empty' }
    }

    push(item) {
        this.container.push(item);
    }

    pop() {
        if (this.isEmpty().status === true) {
            console.log('This stack is empty, nothing to remove')
        }
        this.container.pop();

    }

    print() {
        return this.container;
    }

    peekLast() {
        return this.isEmpty().status === true ? 'nothing to peek, stack is empty' : this.container[this.container.length - 1]
    }

    peekFirst() {
        return this.isEmpty().status === true ? 'nothing to peek, stack is empty' : this.container[0]
    }


}
const stack1 = new stack()
stack1.push('pepper')
stack1.push('tomato')
stack1.push('onion')
stack1.push('gallic')
stack1.pop()
console.log(stack1.peekLast());

const stack2 = new stack()
stack2.push('pepper')
stack2.push('tomato')
stack2.push('onion')
stack2.push('garlic')
console.log(stack2.peekFirst());




const ndNID = ['Privilege', 'Mary', '']

// Use an object to implement a stack
// Set theory
// Methods include (length,push.pop,peekFirst,isEmpty,print)
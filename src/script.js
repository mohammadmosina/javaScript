// 'use strict'
//In non strict mode normal function binds this to calling object
//Arrow functions do not have their own this'
//they capture this from their surrounding scope
//the place where it is created.
function printThis() {
    console.log('This in normal function ' + this)
    // This in non strict mode [object Window]
    // This in strict mode undefined
}
const obj = {
    name: 'Mosina',
    getName: function () {
        console.log('This inside object normal method ' + this)
        //this is obj regardless or strict or not
        // since we call it on obj
    }
}
const arrow = () => {
    console.log('this in arrow function' + this)
    //object Window regardless or strict or not
}
const obj1 = {
    name: 'Mosina',
    getName: () => {
        console.log('This inside arrow method ' + this)
        //this is window regardless or strict or not
        //An arrow function defined directly to an object property doesn't 'bind' this to 'object'
        //instead it binds this to from where object has created
    }
}

printThis();
obj.getName();
arrow();
obj1.getName();

import React from "react";
import "./App.css";

function App() {
    // Spread Operator in array
    let a = [1, 2, 3];
    let b = [4, 5, 6];
    let c = [...a, ...b];
    console.log(c);

    // Spread Operator in object
    let obj1 = { name: "John", age: 30 };
    let obj2 = { city: "New York", country: "USA" };
    let obj4 = { ...obj1, ...obj2, gender: "male" };
    console.log(obj4);

    // Rest Operator in function 

    function get_data(a, b, c, ...value) {
        console.log(a)
        console.log(b)
        console.log(c)
        console.log("Remaining value ", value)
    }
    get_data(1, 2, 3, 4, 5, 6, 7, 8, 9);


    function sum(...args) {
        let total = 0;
        for (let i = 0; i < args.length; i++) {
            total += args[i];
        }
        return total;
    }
    console.log(sum(1, 2, 3, 4, 5));


    // Rest Operator in array destructuring
    let [x, y, ...z] = [1, 2, 3, 4, 5];
    console.log(x); // 1
    console.log(y); // 2
    console.log(z); // [3, 4, 5]

    // Rest Operator in object destructuring
    let { name, age, ...rest } = { name: "John", age: 30, city: "New York", country: "USA" };
    console.log(name); // John
    console.log(age); // 30
    console.log(rest); // {city: "New York", country: "USA"}            


    
    return (
        <>



        </>
    )

}
export default App;
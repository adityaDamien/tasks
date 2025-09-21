
       
        
        function getNum(){
             let addressForClass= document.querySelector("#task1Output");

            let qtyDiv= document.querySelector("#qty");
            let outputDiv= document.querySelector("#task1Output"); 
            console.log(outputDiv);
            
        
            let num = prompt("enter a number: ");
            num= parseInt(num); 
        
           
                qtyDiv.textContent = "Number is: " + num; 
                
                let percent= prompt("enter a percentage: ");
                percent= parseFloat(percent);  

        
                console.log(percent);
                 let res= (percent/100)* num; 
                 //outputDiv.textContent = "hhh";//
                 outputDiv.textContent = `${percent}% of ${num}, is ${res}`;

                } 


        function getGrade(){
             let addressForClass= document.querySelector("#task2Output");

            let qty2Div= document.querySelector("#qty2");
            let outputDiv= document.querySelector("#task2Output"); 
            console.log(outputDiv);
            
        
            let num = prompt("enter a number: ");
            num= parseInt(num); 
        
           
                
                if (num<=100 &&num>=91){ 

                    qty2Div.textContent = "Grade is: A" ; 

                } 
                else if (num<=90 &&num>=81){ 

                    qty2Div.textContent = "Grade is: B" ; 
                }

                
                else if (num<=80 &&num>=71){ 

                    qty2Div.textContent = "Grade is: C" ; 

                } 

                
                else if (num<=70 &&num>=61){ 

                    qty2Div.textContent = "Grade is: D" ; 

                }    

                
                else if (num<=60 &&num>=0){ 

                    qty2Div.textContent = "Grade is: F" ; 

                } 

        
                console.log(percent);
                
                 //outputDiv.textContent = "hhh";//
            
                } 


 function task3(){
             let addressForClass= document.querySelector("#task3Output");

            let qty2Div= document.querySelector("#qty3");
            let outputDiv= document.querySelector("#task3Output"); 
            console.log(outputDiv);
            
            let name = prompt("enter punishing professor name: ");
            let lines = prompt("enter lines: "); 
            let numOfLines= prompt("enter number of times for line to be written: ")
             
            for (let i= 0; i< numOfLines; i++){
                console.log(i +" w"+ name +" said " +lines)
            }
            
        
         

        
                console.log(percent);
                
                 //outputDiv.textContent = "hhh";//
            
                } 
                

function task4() {
    let output = document.querySelector("#task4Output");
    let name = prompt("Enter punishing professor name: ");
    let lines = prompt("Enter lines: "); 
    let numOfLines = parseInt(prompt("Enter number of times for line to be written: "));

    output.innerHTML = "";

    let counter = 0;
    while (counter < numOfLines) {
        output.innerHTML += `<li>${counter}  ${name}: ${lines}</li>`;
        counter++;
    }

}

const task5 = () => {
    let output = document.querySelector("#task5Output");
    let name = prompt("Enter punishing professor name: ");
    let lines = prompt("Enter lines: "); 
    let numOfLines = parseInt(prompt("Enter number of times for line to be written: "));

    output.innerHTML = "";

    let counter = 0;
    while (counter < numOfLines) {
        output.innerHTML += `<li>${counter}  ${name}: ${lines}</li>`;
        counter++;
    }
}
        
function task6(){
    //strtat 1 
let nestedDiv = document.querySelector('#task6Output');
for (let i = 1; i <= 12; i++) {
    let line = '';
    for (let j = 1; j <= 12; j++) {
        line += `${i} x ${j} = ${i*j}<br> `;
    }
    nestedDiv.innerHTML += line + '<br>';

} 
//strat 2 
let funcDiv = document.querySelector('#qty6') 
function createTables(factor) {
    let line = '';
    for (let i = 1; i <= 12; i++) {
        line += `${factor} x ${i} = ${factor * i}`;
    }
    return line;}

// strat 3
function task6Strat3() {
    let div = document.querySelector('#task6Strat3');

    function showTables(limit) {
        for (let i = 1; i <= 12; i++) {
            div.innerHTML += buildTable(i, limit) + "<br>";
        }
    }

    function buildTable(num, limit) {
        let line = "";
        for (let j = 1; j <= limit; j++) {
            line += `${num} x ${j} = ${num * j}<br>`;
        }
        return line;
    }

    showTables(12);
}


} 

//task 7 
/* Hoisting is when Javascript declares to the the top of the scope during the compile phase. Before the code has fully executed. 

function: function declarations are fully hoiseted. You can call a function before you define it. 

variable: 
varible declrations are hoiseted but you cant hoist the assignment of them. THe varible exists as just undefined. if it is used before 
it is assigned, the actual value comes once the code reaches the assignment. 


hi(); // works, even though the function is defined later

function hi() {
    console.log("Hello, world!");
}

console.log(V); // undefined, because declaration is hoisted but not assignment
var V= 42;
console.log(V); // 42 
*/

        
         

        
                
                
    
            
 
                      
            
    
        



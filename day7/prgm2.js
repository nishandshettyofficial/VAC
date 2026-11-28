let age=25;
for(let i=0;i<=10;i++){
    if(i==7){
        continue;
    }
console.log('Hello World ${i}');
}
let arr=['Nishan','Virat','Pavan']
arr.push("Rohit");
console.log(arr);
arr.unshift("Bobby")
console.log(arr)
arr.shift()
arr.pop()
console.log(arr)
console.log('length of array is ${arr.length}')
for (let i of arr)
{
    console.log(i);
}
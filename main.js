// 1
let arr1 = [1,2,3]

let result1 = arr1.map(num => num * 3)

console.log(result1)


// 2
let arr2 = [1,2,3,6,7,9]

let result2 = arr2.filter(num => num % 3 === 0)

console.log(result2)


// 3
let arr3 = [-1,5,10,-2,3]

let sum = 0

for(let i = 0; i < arr3.length; i++){
    if(arr3[i] > 0){
        sum += arr3[i]
    }
}

console.log(sum)


// 4
let namesArr = ["giorgi","nika","mariami"]

let result4 = namesArr.map(name => name.slice(0,-1))

console.log(result4)


// 5
let arr5 = [1,2,3,4]

let result5 = arr5
.map(num => num * 2)
.filter(num => num % 3 !== 0)

console.log(result5)


// 6
let numsArr = [1,-1,-2,-10,111,3,2,5]

numsArr.sort((a,b) => a - b)

console.log(numsArr)


// 7
let arr7 = [1,2,3,4]

let result7 = arr7
.map(num => num * 2)
.filter(num => num > 5)

console.log(result7)


// 8
let arr8 = [1,1,1,1,2,2,3,3,3]

let unique = [...new Set(arr8)]

console.log(unique)


// 9
let arr9 = [-1,20,90,4,5,111]

arr9.sort((a,b) => a - b)

let result9 = arr9[0] + arr9[1]

console.log(result9)
const arrOne = [1,2,3,4]; //packed_SMI_Elements

arrOne.push(6.0)//Packed_Double_Elements
arrOne.push(7);// Packed_Elements

arrOne[10] = 8; //Holey_Elements
console.log(arrOne);
console.log(arrOne.length);
console.log(arrOne[9]);

// Disadvantage of holey arrays

/*
bounds checking
hasOwnProperty(arrOne,9)
hasOwnProperty(arrOne.prototype,10)
hasOwnProperty(Object.prototype,10)
*/

//holes are very expensive in js

//optimize rank
//SMI > Double > Packed_Elements
//H_SMI > H_Double  > H_Packed_Elements


const arrTwo = new Array(3); //holey_S
arrTwo[0] = "1"; //holey_Packed_Elements
arrTwo[1] = "2"; //holey_Packed_Elements
arrTwo[2] = "3"; //holey_Packed_Elements

const arr = [];
arr.push('1') //Packed_Elements
arr.push('2') //Packed_Elements
arr.push('3') //Packed_Elements

const arrThree = [1,2,3,4,5,6] ;
arrThree.push(Infinity);
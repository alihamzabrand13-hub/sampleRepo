function Ascending(arra){
    let faltearr=arra.flat(2);
   return faltearr.sort();
}
let multiarr = [2, [3, 4, 9], 5, [ 7, 1]];
console.log("Array is: ",multiarr);
let res = Ascending(multiarr);
console.log("Falte and Ascending Array  is: ", res);
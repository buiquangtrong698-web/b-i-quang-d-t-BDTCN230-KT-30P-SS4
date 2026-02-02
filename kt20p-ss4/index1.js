let number = prompt("nhấp số nguyên n (<=20)");
let n =20;

if(n % 2 === 0 ){
    console.log("n là số chẵn");
}else{
    console.log("n là số lẻ");
}

if(n > 0){
    console.log("n là số dương");
}else if(n < 0){
    console.log("n là số âm");
}else{
    console.log("n không hợp lệ  ");
}


arr=[1,2,3,4,5]
function suma(n){
  if(n==0){
    return 1
  }
  suma(n-1)
  return Math.max(n)
  
}

console.log(suma(arr.length))
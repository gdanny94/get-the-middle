function getMiddle(s) {
  //given a non empty string.
  //return middle char(s)
  //if string == odd return middle char
  //else if stirng == even return 2 middle
  // 'test' => 'es' EVEN
  // 'testing' => 't' ODD
  //check if string is odd/even with length
  //get the mid charAt 
  
  let sizeCheck = s.length
  let mid = Math.floor(sizeCheck / 2)

    return sizeCheck % 2 === 0 ? s.slice(mid -1, mid + 1) : s.slice(mid, mid +1);
}

console.log(getMiddle('test'))// 'es'
console.log(getMiddle('testing'))//'t'
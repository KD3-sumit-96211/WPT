function isPalindrome( fun){
    let n=1234321
   const res=fun(n)
   if(n==res)
    console.log("res-"+true)
else
    console.log("res-"+false)
}
isPalindrome((num)=>{
     let rev=0
 while(num>0)
    {

        rev=rev*10+(num%10)
        num=Math.floor(num/10)
    }
    return rev

})
function isPrime(fun)
{
    let res1=fun(8)
    let res2=fun(5)
    console.log(res1)
     console.log(res2)
}
isPrime((num)=>{
        if(num <= 1)
            return "Not prime"
        for(let i=2; i<num; i++)
        {
            if(num%i===0)
                 return"is not prime"
            else
           return "is prime"
            }
})
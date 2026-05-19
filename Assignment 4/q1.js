function calculator(fun)
{
    let res1=fun(10,20,"+")
    let res2=fun(10,20,"-")
    let res3 =fun(10,20,"*")
    let res4 =fun(10,20,"/")

    console.log("res-"+res1)
    
    console.log("res-",res2)
    console.log("res-",res3)
    console.log("res-",res4)
}

calculator((n1,n2,operator)=>{
switch(operator)
{
    case "+":
    {
        return n1+n2
    }
    case "-":
        {
           return  n1-n2
        }
    case"/":
    {
        return n1*n2
    }
     case"*":
    {
         return n1/n2
        
    }
    
}
}
)

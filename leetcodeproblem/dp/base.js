

// werite the fibonacci number



let memo = {}
function  fibonacciN(n) {
    if (n  <=  1) {
        return n
    }   
        if (memo[n]) {
            return memo[n]
        }
     
        let flast = fibonacciN(n-1 )
        let  slast  =  fibonacciN(n-2)
        memo[n] = flast + slast
    return  memo[n]
}
console.log('memoization',fibonacciN(4));


// recurcion to tabulation


//  base to result



function fibb(n){

    let dp = new Array(n+1).fill(-1);
    dp[0] =  0 
    dp[1] =  1
    
    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i-1] +  dp[i-2]
    }
    return dp[n]
}

console.log("by using tabulation =====:",fibb(4));











function fibb(n){

    let slast =0  
    let flast= 1
    for (let i = 2; i <= n; i++) {
        let prev = flast 
        flast = slast + flast
        slast = prev
    }
    return flast
}

console.log("by space optimixation =====:",fibb(8));
//  0 1 1 2 3 5 8 13 21 




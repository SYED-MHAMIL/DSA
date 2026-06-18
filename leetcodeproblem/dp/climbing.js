

// recursion + moemo
function  climbingStair(n) {
    let momo = {}
    function solve(i) {
        if(i === n) return 1;
        if(i > n) return 0;
        if (momo[i]) {
            return momo[i]
        }
         
        momo[i]=solve(i+1) + solve(i+2)  
         return momo[i]
    }
    return  solve(0)
}

// console.log(climbingStair(4));



// convert in to tabulation

function  climbingTabu(n) {
     let dp = new Array(n+2).fill(0);
     dp[n] = 1
           
    // i=0 ---> n  but i need to  larger indies
      for (let i = n-1; i >=0; i--) {
            dp[i] = dp[i+1] + dp[i+2] 
      }
    return dp[0]
}

console.log('clibing tabulation',  climbingTabu(3));

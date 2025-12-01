/*
LeetCode — Counter II 
https://leetcode.com/problems/counter-ii/
*/


var createCounter = function(init) {
    let current = init;

    return {
        increment: function() {
            current = current + 1;
            return current;
        },
        decrement: function() {
            current = current - 1;
            return current;
        },
        reset: function() {
            current = init;
            return current;
        }
    };
};


// //-----Example1-----//

// const counter = createCounter(5);

// counter.increment(); // 6
// counter.reset();     // 5
// counter.decrement(); // 4

// //-----Example2-----//

// const counter = createCounter(0);

// counter.increment(); // 1
// counter.increment(); // 2
// counter.decrement(); // 1
// counter.reset();     // 0
// counter.reset();     // 0


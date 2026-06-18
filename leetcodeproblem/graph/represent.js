
let n = 2,  m = [[1,2]]
//  you are given a graph with n nodes and edges m convert into graph representation
function represent(n,m) {
       let graph= Array.from({length: n}, () => new Array(n).fill(0))
         for (let i = 0; i < m.length; i++) {
            let [u,v] = m[i]
            graph[u-1][v-1] = 1
            graph[v-1][u-1] = 1
         }
         return graph
}
let graph = represent(n,m)
console.log(graph)

// but this is not the only way to represeent graph we can also represent graph using adjacency list it reduce space complexity frm O(n^2) to O(2m) (m is number of edges)
function representList(n,m) {
    let graph = Array.from({length: n + 1}, () => [])
    for (let i = 0; i < m.length; i++) {
        let [u,v] = m[i]
        graph[u].push(v)  
        graph[v].push(u)
    }
    //  we are  pushing thier neighbour in the list of each node and since its undirected graph we are pushing both u and v in each others list
    return graph

}
let graphList = representList(n,m)
console.log(graphList)

// so we need to represent graph in this way because it is more space efficient and also it is easier to traverse the graph using adjacency list than adjacency matrix because we can directly access the neighbours of a node without having to iterate through the entire row of the matrix.

// so why we need to acess the neighbours of a node because in graph traversal algorithms like DFS and BFS we need to visit all the neighbours of a node before visiting the next node and if we are using adjacency matrix we have to iterate through the entire row of the matrix to find the neighbours of a node which is not efficient but if we are using adjacency list we can directly access the neighbours of a node without having to iterate through the entire row of the matrix.











// *************************************************************
//  ===========   breadth first search in Graph      ===========
// *************************************************************
// breadth first search is a graph traversal algorithm that starts at a given node and explores all the neighbours of that node before moving on to the next level of neighbours. It uses a queue data structure to keep track of the nodes to be visited next. The algorithm continues until all the nodes in the graph have been visited.

// the question is given a graph represented as an adjacency list and a starting node, perform a breadth first search on the graph and return the order of nodes visited
// 
// make the question :
// Given a graph represented as an adjacency list and a starting node, perform a breadth first search on the graph and return the order of nodes visited.

//  make the question whre adjacency list is given as input and we have to return the order of nodes visited in breadth first search and starting point





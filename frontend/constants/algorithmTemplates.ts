export const ALGORITHM_TEMPLATES: Record<string, { name: string, defaultCode: string, timeComplexity: string, spaceComplexity: string }> = {
    'bubble-sort': {
        name: 'Bubble Sort',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        defaultCode: `#include <iostream>
#include <vector>

using namespace std;

void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}

int main() {
    // Modify the input array below!
    vector<int> arr = {5, 3, 8, 4, 2};
    
    bubbleSort(arr);
    
    return 0;
}
`
    },
    'linear-search': {
        name: 'Linear Search',
        timeComplexity: 'O(N)',
        spaceComplexity: 'O(1)',
        defaultCode: `#include <iostream>
#include <vector>

using namespace std;

int linearSearch(const vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}

int main() {
    // Modify the input array and target below!
    vector<int> arr = {5, 3, 8, 4, 2, 9, 1};
    int target = 4;
    
    int index = linearSearch(arr, target);
    
    return 0;
}
`
    },
    'bfs': {
        name: 'Breadth First Search',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        defaultCode: `#include <iostream>
#include <vector>
#include <queue>
#include <map>
#include <string>

using namespace std;

void bfs(map<string, vector<string>>& adj, string startNode) {
    queue<string> q;
    map<string, bool> visited;
    
    q.push(startNode);
    visited[startNode] = true;
    
    while(!q.empty()) {
        string curr = q.front();
        q.pop();
        
        for(string neighbor : adj[curr]) {
            if(!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}

int main() {
    // Define the graph structure using edges (A-B, A-C, etc.)
    // Modify the edges below! (Root node is the first character)
    string edges = "A-B, A-C, B-D, C-D, D-E, E-F";
    
    map<string, vector<string>> adj = {
        {"A", {"B", "C"}},
        {"B", {"A", "D"}},
        {"C", {"A", "D"}},
        {"D", {"B", "C", "E"}},
        {"E", {"D", "F"}},
        {"F", {"E"}}
    };
    
    bfs(adj, "A");
    
    return 0;
}
`
    },
    'knapsack': {
        name: '0/1 Knapsack',
        timeComplexity: 'O(N * W)',
        spaceComplexity: 'O(N * W)',
        defaultCode: `#include <iostream>
#include <vector>
#include <algorithm>

using namespace std;

int knapsack(int W, const vector<int>& wt, const vector<int>& val) {
    int n = val.size();
    vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));

    for (int i = 0; i <= n; i++) {
        for (int w = 0; w <= W; w++) {
            if (i == 0 || w == 0) {
                dp[i][w] = 0;
            } else if (wt[i - 1] <= w) {
                dp[i][w] = max(val[i - 1] + dp[i - 1][w - wt[i - 1]], dp[i - 1][w]);
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }

    return dp[n][W];
}

int main() {
    // Modify the weights, values, and capacity below!
    vector<int> wt = {1, 2, 3};
    vector<int> val = {6, 10, 12};
    int capacity = 3;
    
    int maxVal = knapsack(capacity, wt, val);
    
    return 0;
}
`
    },
    'bst': {
        name: 'Binary Search Tree Insertion',
        timeComplexity: 'O(log N)',
        spaceComplexity: 'O(N)',
        defaultCode: `#include <iostream>
#include <vector>

using namespace std;

struct Node {
    int val;
    Node* left;
    Node* right;
    Node(int v) : val(v), left(nullptr), right(nullptr) {}
};

Node* insert(Node* root, int val) {
    if (!root) {
        return new Node(val);
    }
    
    if (val < root->val) {
        root->left = insert(root->left, val);
    } else {
        root->right = insert(root->right, val);
    }
    
    return root;
}

int main() {
    // Modify the values to insert below!
    vector<int> valsToInsert = {10, 5, 15, 2, 7};
    Node* root = nullptr;
    
    for (int val : valsToInsert) {
        root = insert(root, val);
    }
    
    return 0;
}
`
    },
    'selection-sort': {
        name: 'Selection Sort',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        defaultCode: `#include <iostream>
#include <vector>

using namespace std;

void selectionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);
    }
}

int main() {
    vector<int> arr = {64, 25, 12, 22, 11};
    selectionSort(arr);
    return 0;
}
`
    },
    'insertion-sort': {
        name: 'Insertion Sort',
        timeComplexity: 'O(N²)',
        spaceComplexity: 'O(1)',
        defaultCode: `#include <iostream>
#include <vector>

using namespace std;

void insertionSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
}

int main() {
    vector<int> arr = {12, 11, 13, 5, 6};
    insertionSort(arr);
    return 0;
}
`
    },
    'binary-search': {
        name: 'Binary Search',
        timeComplexity: 'O(log N)',
        spaceComplexity: 'O(1)',
        defaultCode: `#include <iostream>
#include <vector>

using namespace std;

int binarySearch(const vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

int main() {
    // Array must be sorted for binary search
    vector<int> arr = {2, 3, 4, 10, 40};
    int target = 10;
    int result = binarySearch(arr, target);
    return 0;
}
`
    },
    'dfs': {
        name: 'Depth First Search',
        timeComplexity: 'O(V + E)',
        spaceComplexity: 'O(V)',
        defaultCode: `#include <iostream>
#include <vector>
#include <map>
#include <string>

using namespace std;

void dfsHelper(map<string, vector<string>>& adj, string curr, map<string, bool>& visited) {
    visited[curr] = true;
    for (string neighbor : adj[curr]) {
        if (!visited[neighbor]) {
            dfsHelper(adj, neighbor, visited);
        }
    }
}

void dfs(map<string, vector<string>>& adj, string startNode) {
    map<string, bool> visited;
    dfsHelper(adj, startNode, visited);
}

int main() {
    string edges = "A-B, A-C, B-D, C-D, D-E, E-F";
    map<string, vector<string>> adj = {
        {"A", {"B", "C"}},
        {"B", {"A", "D"}},
        {"C", {"A", "D"}},
        {"D", {"B", "C", "E"}},
        {"E", {"D", "F"}},
        {"F", {"E"}}
    };
    dfs(adj, "A");
    return 0;
}
`
    },
    'dijkstra': {
        name: "Dijkstra's Shortest Path",
        timeComplexity: 'O(E log V)',
        spaceComplexity: 'O(V)',
        defaultCode: `#include <iostream>
#include <vector>
#include <map>
#include <string>
#include <queue>

using namespace std;

void dijkstra(map<string, vector<pair<string, int>>>& adj, string startNode) {
    map<string, int> dist;
    priority_queue<pair<int, string>, vector<pair<int, string>>, greater<pair<int, string>>> pq;
    
    // Initialize all distances to infinity (using a large number)
    for (auto const& [node, neighbors] : adj) {
        dist[node] = 1e9; 
    }
    
    pq.push({0, startNode});
    dist[startNode] = 0;
    
    while (!pq.empty()) {
        string curr = pq.top().second;
        int currDist = pq.top().first;
        pq.pop();
        
        if (currDist > dist[curr]) continue;
        
        for (auto edge : adj[curr]) {
            string neighbor = edge.first;
            int weight = edge.second;
            
            if (dist[curr] + weight < dist[neighbor]) {
                dist[neighbor] = dist[curr] + weight;
                pq.push({dist[neighbor], neighbor});
            }
        }
    }
}

int main() {
    string edges = "A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-Z:6, E-Z:3";
    map<string, vector<pair<string, int>>> adj = {
        {"A", {{"B", 4}, {"C", 2}}},
        {"B", {{"A", 4}, {"C", 1}, {"D", 5}}},
        {"C", {{"A", 2}, {"B", 1}, {"D", 8}, {"E", 10}}},
        {"D", {{"B", 5}, {"C", 8}, {"E", 2}, {"Z", 6}}},
        {"E", {{"C", 10}, {"D", 2}, {"Z", 3}}},
        {"Z", {{"D", 6}, {"E", 3}}}
    };
    
    dijkstra(adj, "A");
    return 0;
}
`
    },
    'custom': {
        name: 'Custom Sandbox',
        timeComplexity: 'O(?)',
        spaceComplexity: 'O(?)',
        defaultCode: `#include <iostream>
#include <vector>

using namespace std;

// Welcome to the Custom Sandbox!
// You can write whatever C++ code you want here.
// Please note: The visualizer currently relies on specific template formats
// for data extraction. Purely custom logic cannot be automatically visualized 
// at this time, but you can still run code and view console outputs!

int main() {
    cout << "Hello from custom Sandbox!" << endl;
    return 0;
}
`
    }
};

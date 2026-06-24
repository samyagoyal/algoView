#include <iostream>
#include <vector>
#include <string>

using namespace std;

// Helper to escape strings if necessary
string escapeJSON(const string& s) {
    return "\"" + s + "\"";
}

// Function to print a frame
void printFrame(int id, const vector<int>& arr, int i, int j, const string& msg, int highlight1 = -1, int highlight2 = -1) {
    cout << "{" << endl;
    cout << "  \"id\": " << id << "," << endl;
    cout << "  \"variables\": { \"i\": " << i << ", \"j\": " << j << " }," << endl;
    cout << "  \"message\": " << escapeJSON(msg) << "," << endl;
    
    // Arrays
    cout << "  \"arrays\": [" << endl;
    cout << "    {" << endl;
    cout << "      \"id\": \"main_arr\"," << endl;
    cout << "      \"values\": [";
    for (size_t k = 0; k < arr.size(); ++k) {
        cout << arr[k] << (k == arr.size() - 1 ? "" : ", ");
    }
    cout << "]," << endl;
    
    // Highlights
    if (highlight1 != -1 || highlight2 != -1) {
        cout << "      \"highlights\": [";
        bool first = true;
        if (highlight1 != -1) { cout << highlight1; first = false; }
        if (highlight2 != -1) { cout << (first ? "" : ", ") << highlight2; }
        cout << "]," << endl;
        
        cout << "      \"colors\": {";
        first = true;
        if (highlight1 != -1) { cout << "\"" << highlight1 << "\": \"orange\""; first = false; }
        if (highlight2 != -1) { cout << (first ? "" : ", ") << "\"" << highlight2 << "\": \"orange\""; }
        cout << "}" << endl;
    } else {
        cout << "      \"highlights\": []" << endl;
    }
    cout << "    }" << endl;
    cout << "  ]," << endl;

    // Pointers
    cout << "  \"pointers\": [" << endl;
    if (highlight1 != -1) {
        cout << "    { \"id\": \"ptr_j\", \"targetId\": \"main_arr\", \"index\": " << highlight1 << ", \"label\": \"j\" }";
    }
    if (highlight2 != -1) {
        if (highlight1 != -1) cout << ",";
        cout << endl << "    { \"id\": \"ptr_j1\", \"targetId\": \"main_arr\", \"index\": " << highlight2 << ", \"label\": \"j+1\" }";
    }
    cout << endl << "  ]" << endl;
    
    cout << "}" << endl;
}

int main() {
    vector<int> arr = {64, 34, 25, 12, 22, 11, 90};
    int n = arr.size();
    int frameId = 1;
    
    printFrame(frameId++, arr, 0, 0, "Initial array state");

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            printFrame(frameId++, arr, i, j, "Comparing elements at j and j+1", j, j+1);
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
                printFrame(frameId++, arr, i, j, "Swapped elements!", j, j+1);
            }
        }
    }
    
    printFrame(frameId++, arr, n, n, "Array is fully sorted!");
    return 0;
}

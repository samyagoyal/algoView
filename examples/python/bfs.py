import json
from collections import deque

def print_frame(frame_id, nodes, edges, queue, current_node, msg):
    # Construct GraphState
    graph = {
        "nodes": [],
        "edges": edges,
        "directed": False
    }
    
    for n in nodes:
        color = "#10b981" if n['visited'] else "#3b82f6"
        if n['id'] == current_node:
            color = "#f59e0b" # Orange for current
        
        graph["nodes"].append({
            "id": n['id'],
            "label": n['label'],
            "color": color
        })
        
    frame = {
        "id": frame_id,
        "variables": {"queue": list(queue)},
        "graph": graph,
        "message": msg,
        "arrays": [],
        "pointers": []
    }
    print(json.dumps(frame))

def main():
    nodes = [
        {"id": "A", "label": "A", "visited": False},
        {"id": "B", "label": "B", "visited": False},
        {"id": "C", "label": "C", "visited": False},
        {"id": "D", "label": "D", "visited": False},
        {"id": "E", "label": "E", "visited": False}
    ]
    edges = [
        {"source": "A", "target": "B"},
        {"source": "A", "target": "C"},
        {"source": "B", "target": "D"},
        {"source": "C", "target": "E"}
    ]
    
    adj = {n['id']: [] for n in nodes}
    for e in edges:
        adj[e['source']].append(e['target'])
        adj[e['target']].append(e['source'])
        
    frame_id = 1
    print_frame(frame_id, nodes, edges, [], None, "Initial graph")
    frame_id += 1
    
    start_node = "A"
    queue = deque([start_node])
    nodes[0]['visited'] = True
    
    print_frame(frame_id, nodes, edges, queue, start_node, f"Starting BFS at {start_node}")
    frame_id += 1
    
    while queue:
        u = queue.popleft()
        print_frame(frame_id, nodes, edges, queue, u, f"Popped {u} from queue")
        frame_id += 1
        
        for v in adj[u]:
            v_idx = next(i for i, n in enumerate(nodes) if n['id'] == v)
            if not nodes[v_idx]['visited']:
                nodes[v_idx]['visited'] = True
                queue.append(v)
                print_frame(frame_id, nodes, edges, queue, u, f"Visited {v}, added to queue")
                frame_id += 1
                
    print_frame(frame_id, nodes, edges, queue, None, "BFS Complete!")

if __name__ == "__main__":
    main()

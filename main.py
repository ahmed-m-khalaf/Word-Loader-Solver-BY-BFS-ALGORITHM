"""
Word Ladder Solver using BFS
Finds the shortest transformation path between two words
"""

from collections import deque


def load_dictionary(filename):
    """
    Load words from dictionary file into a set for O(1) lookup.
    
    Args:
        filename: Path to dictionary file
        
    Returns:
        Set of words from dictionary
    """
    try:
        with open(filename, 'r') as f:
            words = set(line.strip().upper() for line in f if line.strip())
        return words
    except FileNotFoundError:
        print(f"Error: Dictionary file '{filename}' not found!")
        return set()


def get_neighbors(word, dictionary):
    """
    Generate all valid neighbor words by changing one letter at a time.
    
    Args:
        word: Current word
        dictionary: Set of valid words
        
    Returns:
        List of valid neighbor words
    """
    neighbors = []
    word_list = list(word)
    
    # Try changing each letter to every other letter
    for i in range(len(word)):
        original_char = word_list[i]
        for char in 'ABCDEFGHIJKLMNOPQRSTUVWXYZ':
            if char != original_char:
                word_list[i] = char
                new_word = ''.join(word_list)
                if new_word in dictionary:
                    neighbors.append(new_word)
        word_list[i] = original_char  # Restore original
    
    return neighbors


def bfs_word_ladder(start, end, dictionary):
    """
    Find shortest path from start word to end word using BFS.
    
    Args:
        start: Starting word
        end: Target word
        dictionary: Set of valid words
        
    Returns:
        List representing the path, or None if no solution exists
    """
    # Check if words are in dictionary
    if start not in dictionary or end not in dictionary:
        return None
    
    # Check if words have same length
    if len(start) != len(end):
        return None
    
    # Initialize BFS
    queue = deque([(start, [start])])  # (current_word, path_so_far)
    visited = {start}
    
    while queue:
        current_word, path = queue.popleft()
        
        # Found the target word
        if current_word == end:
            return path
        
        # Explore neighbors
        neighbors = get_neighbors(current_word, dictionary)
        for neighbor in neighbors:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append((neighbor, path + [neighbor]))
    
    # No solution found
    return None


def main():
    """Main function to run the word ladder solver."""
    import os
    import sys
    
    print("=" * 50)
    print("Word Ladder Solver using BFS")
    print("=" * 50)
    
    # Load dictionary - use absolute path based on script location
    script_dir = os.path.dirname(os.path.abspath(__file__))
    dict_path = os.path.join(script_dir, 'dictionary.txt')
    dictionary = load_dictionary(dict_path)
    if not dictionary:
        return
    
    print(f"Dictionary loaded: {len(dictionary)} words")
    print()
    
    # Get input from command line arguments or user input
    if len(sys.argv) >= 3:
        # Use command line arguments
        start_word = sys.argv[1].strip().upper()
        end_word = sys.argv[2].strip().upper()
        print(f"Start word: {start_word}")
        print(f"End word: {end_word}")
    else:
        # Try to get input from user (works in terminal, not in Code Runner)
        try:
            start_word = input("Enter start word: ").strip().upper()
            end_word = input("Enter end word: ").strip().upper()
        except (EOFError, KeyboardInterrupt):
            # If input not available (Code Runner), use default test case
            print("Input not available. Using default test case: COLD -> WARM")
            start_word = "COLD"
            end_word = "WARM"
    
    print()
    print("Searching for path...")
    
    # Find path using BFS
    path = bfs_word_ladder(start_word, end_word, dictionary)
    
    # Display result
    print()
    if path:
        print("Path found:")
        print(" -> ".join(path))
        print(f"\nTotal steps: {len(path) - 1}")
    else:
        print("No solution")


if __name__ == "__main__":
    main()


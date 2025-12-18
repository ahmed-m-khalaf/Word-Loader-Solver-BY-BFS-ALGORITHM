/**
 * Word Ladder Solver using BFS
 * Finds the shortest transformation path between two words
 * 
 * This is the JavaScript version of the Python algorithm in main.py
 * The logic is exactly the same, just translated to JavaScript
 */

// ============================================
// BFS ALGORITHM (Same logic as main.py)
// ============================================

/**
 * Generate all valid neighbor words by changing one letter at a time.
 * Same as get_neighbors() in main.py
 * 
 * @param {string} word - Current word
 * @param {Set} dictionary - Set of valid words
 * @returns {Array} - List of valid neighbor words
 */
function getNeighbors(word, dictionary) {
    const neighbors = [];
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    // Try changing each letter to every other letter
    for (let i = 0; i < word.length; i++) {
        const originalChar = word[i];

        for (const char of alphabet) {
            if (char !== originalChar) {
                // Create new word with changed letter
                const newWord = word.substring(0, i) + char + word.substring(i + 1);

                // Check if new word exists in dictionary
                if (dictionary.has(newWord)) {
                    neighbors.push(newWord);
                }
            }
        }
    }

    return neighbors;
}

/**
 * Find shortest path from start word to end word using BFS.
 * Same as bfs_word_ladder() in main.py
 * 
 * @param {string} start - Starting word
 * @param {string} end - Target word
 * @param {Set} dictionary - Set of valid words
 * @returns {Array|null} - List representing the path, or null if no solution exists
 */
function bfsWordLadder(start, end, dictionary) {
    // Convert to uppercase for consistency
    start = start.toUpperCase();
    end = end.toUpperCase();

    // Check if words are in dictionary
    if (!dictionary.has(start) || !dictionary.has(end)) {
        return null;
    }

    // Check if words have same length
    if (start.length !== end.length) {
        return null;
    }

    // If start equals end, return immediately
    if (start === end) {
        return [start];
    }

    // Initialize BFS
    // Queue stores: [current_word, path_so_far]
    const queue = [[start, [start]]];
    const visited = new Set([start]);

    while (queue.length > 0) {
        // Dequeue (shift from front of array)
        const [currentWord, path] = queue.shift();

        // Found the target word
        if (currentWord === end) {
            return path;
        }

        // Explore neighbors
        const neighbors = getNeighbors(currentWord, dictionary);

        for (const neighbor of neighbors) {
            if (!visited.has(neighbor)) {
                visited.add(neighbor);
                queue.push([neighbor, [...path, neighbor]]);
            }
        }
    }

    // No solution found
    return null;
}


// ============================================
// UI FUNCTIONS
// ============================================

/**
 * Display the dictionary words in the UI
 */
function displayDictionary() {
    const wordCountEl = document.getElementById('wordCount');
    const dictionaryWordsEl = document.getElementById('dictionaryWords');

    // Display word count
    wordCountEl.textContent = DICTIONARY.length;

    // Display all words
    dictionaryWordsEl.innerHTML = DICTIONARY.map(word =>
        `<span class="dict-word">${word}</span>`
    ).join('');
}

/**
 * Display the result of the word ladder search
 * @param {Array|null} path - The path found, or null if no solution
 * @param {string} startWord - The starting word
 * @param {string} endWord - The ending word
 */
function displayResult(path, startWord, endWord) {
    const resultSection = document.getElementById('resultSection');
    const resultContent = document.getElementById('resultContent');

    // Show result section
    resultSection.classList.remove('hidden');

    if (path === null) {
        // No solution found
        let errorMessage = '';

        // Check specific error conditions
        if (!dictionarySet.has(startWord.toUpperCase())) {
            errorMessage = `"${startWord.toUpperCase()}" is not in the dictionary`;
        } else if (!dictionarySet.has(endWord.toUpperCase())) {
            errorMessage = `"${endWord.toUpperCase()}" is not in the dictionary`;
        } else if (startWord.length !== endWord.length) {
            errorMessage = 'Words must have the same length';
        } else {
            errorMessage = 'No transformation path exists between these words';
        }

        resultContent.innerHTML = `
            <div class="error-message">
                <span class="error-icon">❌</span>
                <span>${errorMessage}</span>
            </div>
        `;
    } else {
        // Solution found
        const steps = path.length - 1;

        // Create path visualization with animation delays
        const pathHTML = path.map((word, index) => {
            let nodeClass = 'word-node';
            if (index === 0) nodeClass += ' start';
            if (index === path.length - 1) nodeClass += ' end';

            const delay = index * 0.1;
            const node = `<span class="${nodeClass}" style="animation-delay: ${delay}s">${word}</span>`;

            if (index < path.length - 1) {
                return node + `<span class="path-arrow" style="animation-delay: ${delay + 0.05}s">→</span>`;
            }
            return node;
        }).join('');

        resultContent.innerHTML = `
            <div class="success-header">
                <span>✅</span>
                <span>Path Found!</span>
            </div>
            <div class="path-container">
                ${pathHTML}
            </div>
            <div class="stats">
                <div class="stat-item">
                    <span class="stat-value">${steps}</span>
                    <span class="stat-label">Steps</span>
                </div>
                <div class="stat-item">
                    <span class="stat-value">${path.length}</span>
                    <span class="stat-label">Words</span>
                </div>
            </div>
        `;
    }

    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/**
 * Handle the solve button click
 */
function handleSolve() {
    const startWord = document.getElementById('startWord').value.trim();
    const endWord = document.getElementById('endWord').value.trim();

    // Validate input
    if (!startWord || !endWord) {
        alert('Please enter both start and end words');
        return;
    }

    // Find path using BFS
    const path = bfsWordLadder(startWord, endWord, dictionarySet);

    // Display result
    displayResult(path, startWord, endWord);
}


// ============================================
// EVENT LISTENERS
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Display dictionary on load
    displayDictionary();

    // Solve button click
    document.getElementById('solveBtn').addEventListener('click', handleSolve);

    // Enter key to solve
    document.getElementById('startWord').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('endWord').focus();
        }
    });

    document.getElementById('endWord').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSolve();
        }
    });

    // Auto-uppercase input
    const inputs = document.querySelectorAll('input[type="text"]');
    inputs.forEach(input => {
        input.addEventListener('input', (e) => {
            e.target.value = e.target.value.toUpperCase();
        });
    });
});

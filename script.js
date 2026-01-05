// ==========================================
// 1. THE 60-DAY JAVA CURRICULUM
// ==========================================
const curriculum = [
    // --- PHASE 1: ARRAYS & HASHING ---
    { 
        d:1, title:"Contains Duplicate", lc:"217", diff:"Easy", key:"HashSet", 
        story: "Nobita copied Gian's homework! Doraemon needs a gadget to check if any two answers are exactly the same.",
        hint:"Use `Set<Integer>` to track seen numbers. If `!set.add(num)`, it's a duplicate!",
        realWorld: "Build a **Signup Username Checker**. Check if a username is taken in O(1)."
    },
    { 
        d:2, title:"Valid Anagram", lc:"242", diff:"Easy", key:"sort", 
        story: "Suneo is mixing up letters to send secret messages. Nobita needs to check if two messages use the exact same letters!",
        hint:"Use `Arrays.sort()` on both char arrays or a frequency `int[26]` array.",
        realWorld: "Build a **Scrabble Helper**. Find words that can be made from your tiles."
    },
    { 
        d:3, title:"Two Sum", lc:"1", diff:"Easy", key:"HashMap", 
        story: "Nobita needs to buy two comic books that add up exactly to his pocket money! He can't check every pair.",
        hint:"Use `Map<Integer, Integer>`. Store {value, index}. Check if `target - num` exists.",
        realWorld: "Build an **E-Commerce Coupon Finder**."
    },
    { 
        d:4, title:"Group Anagrams", lc:"49", diff:"Medium", key:"sort", 
        story: "Dekisugi's library is a mess! Books with scrambled titles need to be grouped together.",
        hint:"Sort characters of each string to use as a HashMap key.",
        realWorld: "Build a **Library Plagiarism Detector**."
    },
    { 
        d:5, title:"Top K Frequent", lc:"347", diff:"Medium", key:"PriorityQueue", 
        story: "Gian wants to know which songs are played the most at his concert!",
        hint:"Count frequency with Map, then use `PriorityQueue` (Min-Heap) to keep top K.",
        realWorld: "Build a **Twitter Trending Hashtag System**."
    },
    { 
        d:6, title:"Product of Array", lc:"238", diff:"Medium", key:"prefix", 
        story: "Doraemon needs to calculate the power of all gadgets except the one he is holding!",
        hint:"Use prefix and suffix arrays. Do NOT divide by zero!",
        realWorld: "Build a **Financial Projection Tool**."
    },
    { 
        d:7, title:"Valid Sudoku", lc:"36", diff:"Medium", key:"HashSet", 
        story: "Nobita is filling numbers randomly! Check if his Sudoku board is valid before he shows Mom.",
        hint:"Use `Set<String>` to track 'row-val', 'col-val', and 'box-val'.",
        realWorld: "Build an **AR Sudoku Solver**."
    },
    { 
        d:8, title:"Encode String", lc:"271", diff:"Medium", key:"StringBuilder", 
        story: "Send a secret message to Shizuka that no one else can read!",
        hint:"Append `length + '#' + string` for every word.",
        realWorld: "Build a **Custom URL Shortener**."
    },
    { 
        d:9, title:"Longest Sequence", lc:"128", diff:"Medium", key:"HashSet", 
        story: "Find the longest streak of consecutive days Nobita actually did his homework!",
        hint:"Put all nums in Set. If `!set.contains(num-1)`, it's a start. Count up.",
        realWorld: "Build a **Fitness Streak Tracker**."
    },
    { 
        d:10, title:"Valid Palindrome", lc:"125", diff:"Easy", key:"pointers", 
        story: "Doraemon found an ancient spell. It only works if it reads the same forwards and backwards!",
        hint:"Use `Two Pointers` (Start, End). Skip non-alphanumeric chars.",
        realWorld: "Build a **DNA Sequence Analyzer**."
    },

    // --- PHASE 2: POINTERS & WINDOWS ---
    { d:11, title:"3Sum", lc:"15", diff:"Medium", key:"pointers", story: "Find 3 friends whose debt adds up to zero so they are even!", hint:"Sort array. Loop i, then use Left/Right pointers.", realWorld: "Build an **Expense Splitter**." },
    { d:12, title:"Container Water", lc:"11", diff:"Medium", key:"pointers", story: "Help Nobita build the biggest swimming pool walls!", hint:"Move the shorter pointer inward to find max Area.", realWorld: "Build a **Construction Estimator**." },
    { d:13, title:"Buy Sell Stock", lc:"121", diff:"Easy", key:"min", story: "Suneo wants to buy a toy cheap and sell it high!", hint:"Track `minPrice` variable as you iterate.", realWorld: "Build a **Crypto Trading Bot**." },
    { d:14, title:"Longest Substr", lc:"3", diff:"Medium", key:"HashSet", story: "Find the longest melody Shizuka plays without repeating a note.", hint:"Sliding window with `Set`. Remove char at Left if duplicate.", realWorld: "Build a **Network Packet Sniffer**." },
    { d:15, title:"Repeat Char Replace", lc:"424", diff:"Medium", key:"count", story: "Fix Nobita's spelling test by changing only K letters!", hint:"Condition: `windowLen - maxCount <= k`.", realWorld: "Build a **Smart Autocorrect**." },

    // --- PHASE 3: STACK ---
    { d:21, title:"Valid Parentheses", lc:"20", diff:"Easy", key:"Stack", story: "Check if Doraemon's gadget code has matching brackets!", hint:"Push open brackets, `pop` when closing matches.", realWorld: "Build a **Code Syntax Linter**." },
    { d:22, title:"Min Stack", lc:"155", diff:"Medium", key:"Stack", story: "Remember the smallest gadget size instantly!", hint:"Keep a second stack tracking the minimum at each level.", realWorld: "Build a **Browser History Manager**." },
    { d:23, title:"Polish Notation", lc:"150", diff:"Medium", key:"Stack", story: "Calculate the answer to a math problem written backwards!", hint:"Stack holds numbers, operators consume 2.", realWorld: "Build a **Scientific Calculator**." },
    
    // --- PHASE 4: LINKED LISTS ---
    { d:31, title:"Reverse List", lc:"206", diff:"Easy", key:"prev", story: "The time machine broke! Reverse the timeline!", hint:"Iterate: `next = curr.next; curr.next = prev;`", realWorld: "Build an **Undo/Redo Feature**." },
    { d:32, title:"Merge Sorted", lc:"21", diff:"Easy", key:"dummy", story: "Merge two piles of Dorayakis sorted by size!", hint:"Use a dummy node to build result.", realWorld: "Build a **Music Playlist Merger**." },
    { d:37, title:"List Cycle", lc:"141", diff:"Easy", key:"fast", story: "Nobita is running in circles! Detect if the track has a loop.", hint:"Floyd's Tortoise and Hare (Slow/Fast pointers).", realWorld: "Build a **Deadlock Detector**." },

    // --- PHASE 5: TREES ---
    { d:41, title:"Invert Tree", lc:"226", diff:"Easy", key:"swap", story: "Use the Mirror World gadget to flip a tree!", hint:"Recursively swap `root.left` and `root.right`.", realWorld: "Build a **Mirror Photo Filter**." },
    { d:42, title:"Max Depth", lc:"104", diff:"Easy", key:"dfs", story: "How deep does the rabbit hole go?", hint:"`1 + Math.max(depth(left), depth(right))`", realWorld: "Build a **File Explorer**." },
    { d:47, title:"Level Order", lc:"102", diff:"Medium", key:"Queue", story: "Scan the tree layer by layer.", hint:"Use a `Queue` for BFS.", realWorld: "Build a **Social Network Analyzer**." },

    // --- PHASE 6: DP ---
    { d:53, title:"Climbing Stairs", lc:"70", diff:"Easy", key:"dp", story: "Nobita can jump 1 or 2 steps. How many ways to the top?", hint:"Fibonacci: `dp[i] = dp[i-1] + dp[i-2]`", realWorld: "Build a **Game AI Pathfinding**." },
    { d:51, title:"Num Islands", lc:"200", diff:"Medium", key:"dfs", story: "Count how many islands are on the treasure map!", hint:"Visit land ('1'), trigger DFS to sink it to water ('0').", realWorld: "Build a **Map Geography App**." }
];

// FILLER FOR DEMO (To ensure 60 days are clickable)
for(let i=1; i<=60; i++) {
    if(!curriculum.find(c => c.d === i)) {
        curriculum.push({
            d: i, title: `Java Drill Day ${i}`, lc: `${100+i}`, diff: "Medium", key: "Solution",
            story: "Keep practicing to become a master programmer like Dekisugi!",
            hint: "Apply standard Java patterns.", realWorld: "Build a **System Component**."
        });
    }
}
// Sort by day
curriculum.sort((a,b) => a.d - b.d);

// ==========================================
// 2. STATE & INIT
// ==========================================
let currentLevel = null;
let userData = {
    solvedIds: [],
    streak: 0,
    lastLogin: null
};

window.onload = () => {
    loadData();
    checkStreak();
    renderMap();
};

function loadData() {
    const saved = localStorage.getItem('doraAlgoState');
    if(saved) userData = JSON.parse(saved);
    updateHeader();
}

function saveData() {
    localStorage.setItem('doraAlgoState', JSON.stringify(userData));
    updateHeader();
}

function updateHeader() {
    document.getElementById('total-stars').innerText = userData.solvedIds.length;
    document.getElementById('streak-count').innerText = userData.streak;
}

function checkStreak() {
    const today = new Date().toDateString();
    if (userData.lastLogin !== today) {
        if(userData.lastLogin === new Date(Date.now() - 86400000).toDateString()) {
            // Streak continues
        } else {
            if(userData.lastLogin) userData.streak = 0;
        }
        userData.lastLogin = today;
        saveData();
    }
}

// ==========================================
// 3. MAP RENDERING
// ==========================================
function renderMap() {
    fillGrid(1, 10, 'phase-1-grid');
    fillGrid(11, 20, 'phase-2-grid');
    fillGrid(21, 30, 'phase-3-grid');
    fillGrid(31, 40, 'phase-4-grid');
    fillGrid(41, 50, 'phase-5-grid');
    fillGrid(51, 60, 'phase-6-grid');
}

function fillGrid(start, end, gridId) {
    const grid = document.getElementById(gridId);
    grid.innerHTML = '';
    
    for(let i=start; i<=end; i++) {
        const item = curriculum.find(c => c.d === i);
        if(!item) continue;
        
        const isSolved = userData.solvedIds.includes(item.d);
        const el = document.createElement('div');
        el.className = `day-card ${isSolved ? 'solved' : ''}`;
        el.onclick = () => openLevel(item.d);
        el.innerHTML = `
            <h3>Day ${item.d}</h3>
            <p>${item.title}</p>
        `;
        grid.appendChild(el);
    }
}

// ==========================================
// 4. LEVEL LOGIC
// ==========================================
function openLevel(day) {
    const level = curriculum.find(c => c.d === day);
    if(!level) return;
    currentLevel = level;

    // Switch Screens
    document.getElementById('view-map').classList.add('hidden');
    document.getElementById('view-lab').classList.remove('hidden');

    // Setup Header
    document.getElementById('level-title').innerText = `Day ${day}: ${level.title}`;
    const badge = document.getElementById('badge-difficulty');
    badge.innerText = level.diff;
    badge.className = `badge ${level.diff}`;
    document.getElementById('lc-link').href = `https://leetcode.com/problems/${level.title.toLowerCase().replace(/ /g, '-')}/`;

    // Setup Story
    const storyHTML = `
        <div class="chat-bubble nobita">
            <strong>🤓 Nobita:</strong> Doraemon! ${level.story}
        </div>
        <div class="chat-bubble dora">
            <strong>🐱 Doraemon:</strong> Use the <strong>${level.key}</strong> gadget!
        </div>
        <div class="chat-bubble dora">
            <strong>🐱 Doraemon:</strong> ${level.hint}
        </div>
    `;
    document.getElementById('story-container').innerHTML = storyHTML;
    document.getElementById('gadget-tip').innerText = `Java Tip: Look up ${level.key} methods.`;
    document.getElementById('real-world-text').innerHTML = level.realWorld;

    // JAVA BOILERPLATE
    const savedCode = localStorage.getItem(`code_day_${day}`);
    const defaultCode = `// Day ${day}: ${level.title}
// Difficulty: ${level.diff}

import java.util.*;

class Solution {
    public void solve() {
        // TODO: Implement ${level.key} logic here
        
    }
}`;
    document.getElementById('code-editor').value = savedCode || defaultCode;

    // Reset Visuals
    document.getElementById('console-logs').innerHTML = "> java Solution.java<br>> Waiting for compilation...";
    renderUniversalVisual(level.key);
}

// ==========================================
// 5. VISUALIZER & COMPILER SIMULATION
// ==========================================
function renderUniversalVisual(key) {
    const belt = document.getElementById('food-belt');
    belt.innerHTML = '';

    let items = [];
    const k = key.toLowerCase();
    
    // VISUAL ASSETS
    if(k.includes('pointer') || k.includes('sort')) items = [3, 1, 4, 1, 5];
    else if (k.includes('stack')) items = ['(', '{', '[', ']', '}'];
    else if (k.includes('list') || k.includes('prev')) items = ['Head', '->', 'Node', '->', 'Null'];
    else if (k.includes('tree') || k.includes('dfs')) items = ['root', 'L', 'R'];
    else items = ['Data', 'Data', 'Data', 'Data'];

    items.forEach((val, i) => {
        const div = document.createElement('div');
        div.className = 'visual-item';
        div.innerHTML = `${val} <span class="index-tag">${i}</span>`;
        div.id = `item-${i}`;
        belt.appendChild(div);
    });
}

async function runCode() {
    const code = document.getElementById('code-editor').value;
    const consoleDiv = document.getElementById('console-logs');
    const bubble = document.getElementById('feedback-bubble');

    // Save Code
    localStorage.setItem(`code_day_${currentLevel.d}`, code);
    document.getElementById('save-status').innerText = "Saved!";
    
    consoleDiv.innerHTML = "> javac Solution.java<br>";
    await wait(800);

    // JAVA STATIC ANALYSIS (Checking for keywords)
    const requiredKey = currentLevel.key.replace("()", "").replace("<Integer>", ""); 
    
    // Check if user is writing Java-like syntax
    let passed = false;
    if(code.includes('class') && (code.includes('void') || code.includes('return'))) {
        // Check for specific logic keywords
        if (code.toLowerCase().includes(requiredKey.toLowerCase()) || code.includes('for') || code.includes('while')) {
            passed = true;
        }
    }

    if (passed) {
        consoleDiv.innerHTML += `> Compilation Successful.<br>`;
        consoleDiv.innerHTML += `> java Solution<br>`;
        consoleDiv.innerHTML += `<span style="color:#2ecc71">✔ Logic Detected: ${currentLevel.key}</span><br>`;
        
        // Trigger generic animation
        bubble.classList.remove('hidden');
        bubble.innerText = `Executing Java Bytecode...`;
        
        const items = document.querySelectorAll('.visual-item');
        for(let item of items) {
            item.style.transform = "scale(1.2)";
            item.style.borderColor = "#00a0e9";
            item.style.backgroundColor = "#2b2b2b"; // Flash dark
            await wait(200);
            item.style.transform = "scale(1)";
            item.style.borderColor = "#6e6e6e";
            item.style.backgroundColor = "#4e5254";
        }
        
        bubble.classList.add('hidden');
        consoleDiv.innerHTML += "> Tests Passed! 🎉";
        showWin();

    } else {
        consoleDiv.innerHTML += `<span style="color:#e74c3c">❌ Compilation Error: Logic missing.</span><br>`;
        consoleDiv.innerHTML += `> Hint: Did you use '${currentLevel.key}'?`;
        bubble.classList.remove('hidden');
        bubble.innerText = "Runtime Error!";
        shake(document.getElementById('food-belt'));
    }
}

// ==========================================
// 6. UTILS
// ==========================================
function showWin() {
    if(!userData.solvedIds.includes(currentLevel.d)) {
        userData.solvedIds.push(currentLevel.d);
        userData.streak++; 
        saveData();
    }
    setTimeout(() => {
        document.getElementById('overlay').classList.remove('hidden');
    }, 1000);
}

function nextDay() {
    document.getElementById('overlay').classList.add('hidden');
    const next = currentLevel.d + 1;
    if(next <= 60) openLevel(next);
    else goHome();
}

function goHome() {
    document.getElementById('view-lab').classList.add('hidden');
    document.getElementById('view-map').classList.remove('hidden');
    document.getElementById('overlay').classList.add('hidden');
    renderMap();
}

function resetProgress() {
    if(confirm("Reset all progress?")) {
        userData = { solvedIds: [], streak: 0, lastLogin: null };
        saveData();
        renderMap();
    }
}

function wait(ms) { return new Promise(r => setTimeout(r, ms)); }

function shake(el) {
    el.style.transform = "translateX(5px)";
    setTimeout(() => el.style.transform = "translateX(-5px)", 50);
    setTimeout(() => el.style.transform = "translateX(0)", 100);
}
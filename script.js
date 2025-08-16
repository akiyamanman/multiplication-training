let currentProblem = {
    num1: 0,
    num2: 0,
    answer: 0
};

let gameState = {
    totalProblems: 0,
    currentProblemIndex: 0,
    isGameActive: false
};

let stats = {
    correct: 0,
    total: 0
};

let history = [];

function initGame() {
    document.querySelectorAll('.count-option').forEach(button => {
        button.addEventListener('click', (e) => {
            const count = parseInt(e.target.dataset.count);
            startGame(count);
        });
    });
    
    document.getElementById('submit-btn').addEventListener('click', checkAnswer);
    
    document.getElementById('answer-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkAnswer();
        }
    });
    
    document.getElementById('new-problem-btn').addEventListener('click', skipProblem);
    
    document.getElementById('reset-btn').addEventListener('click', () => {
        showSetupScreen();
    });
    
    document.getElementById('restart-btn').addEventListener('click', () => {
        showSetupScreen();
    });
}

function startGame(problemCount) {
    gameState.totalProblems = problemCount;
    gameState.currentProblemIndex = 0;
    gameState.isGameActive = true;
    
    stats.correct = 0;
    stats.total = 0;
    history = [];
    
    document.getElementById('setup-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    document.getElementById('result-screen').style.display = 'none';
    
    updateStats();
    updateHistoryDisplay();
    generateProblem();
}

function generateProblem() {
    let num1, num2;
    
    do {
        num1 = Math.floor(Math.random() * 19) + 1;
        num2 = Math.floor(Math.random() * 19) + 1;
    } while (
        (num1 <= 9 && num2 <= 9) || 
        num1 === 1 || num2 === 1 || 
        num1 === 2 || num2 === 2 || 
        num1 === 10 || num2 === 10
    );
    
    currentProblem.num1 = num1;
    currentProblem.num2 = num2;
    currentProblem.answer = num1 * num2;
    
    document.getElementById('problem').textContent = 
        `${currentProblem.num1} × ${currentProblem.num2} = ?`;
    
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').focus();
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').className = 'feedback';
}

function checkAnswer() {
    if (!gameState.isGameActive) return;
    
    const userAnswer = parseInt(document.getElementById('answer-input').value);
    const feedbackElement = document.getElementById('feedback');
    
    if (isNaN(userAnswer)) {
        feedbackElement.textContent = '数値を入力してください';
        feedbackElement.className = 'feedback incorrect';
        return;
    }
    
    stats.total++;
    gameState.currentProblemIndex++;
    
    const isCorrect = userAnswer === currentProblem.answer;
    
    if (isCorrect) {
        stats.correct++;
        feedbackElement.textContent = '正解！素晴らしい！';
        feedbackElement.className = 'feedback correct';
    } else {
        feedbackElement.textContent = 
            `不正解... 正解は ${currentProblem.answer} でした`;
        feedbackElement.className = 'feedback incorrect';
    }
    
    addToHistory(
        `${currentProblem.num1} × ${currentProblem.num2} = ${userAnswer}`,
        isCorrect,
        currentProblem.answer
    );
    
    updateStats();
    
    if (gameState.currentProblemIndex >= gameState.totalProblems) {
        setTimeout(() => {
            showResultScreen();
        }, 1500);
    } else {
        setTimeout(() => {
            generateProblem();
        }, 1500);
    }
}

function skipProblem() {
    if (!gameState.isGameActive) return;
    
    gameState.currentProblemIndex++;
    stats.total++;
    
    addToHistory(
        `${currentProblem.num1} × ${currentProblem.num2} = (スキップ)`,
        false,
        currentProblem.answer
    );
    
    updateStats();
    
    if (gameState.currentProblemIndex >= gameState.totalProblems) {
        showResultScreen();
    } else {
        generateProblem();
    }
}

function addToHistory(problem, isCorrect, correctAnswer) {
    const historyItem = {
        problem: problem,
        isCorrect: isCorrect,
        correctAnswer: correctAnswer
    };
    
    history.unshift(historyItem);
    
    if (history.length > 10) {
        history.pop();
    }
    
    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('history-list');
    historyList.innerHTML = '';
    
    history.forEach(item => {
        const div = document.createElement('div');
        div.className = `history-item ${item.isCorrect ? 'correct' : 'incorrect'}`;
        
        if (item.isCorrect) {
            div.textContent = `✓ ${item.problem}`;
        } else {
            div.textContent = `✗ ${item.problem} (正解: ${item.correctAnswer})`;
        }
        
        historyList.appendChild(div);
    });
}

function updateStats() {
    document.getElementById('correct-count').textContent = stats.correct;
    document.getElementById('remaining-count').textContent = 
        gameState.totalProblems - gameState.currentProblemIndex;
    
    const accuracy = stats.total > 0 
        ? Math.round((stats.correct / stats.total) * 100) 
        : 0;
    document.getElementById('accuracy').textContent = `${accuracy}%`;
}

function showResultScreen() {
    gameState.isGameActive = false;
    
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'block';
    
    document.getElementById('final-correct').textContent = stats.correct;
    document.getElementById('final-total').textContent = stats.total;
    
    const finalAccuracy = stats.total > 0 
        ? Math.round((stats.correct / stats.total) * 100) 
        : 0;
    document.getElementById('final-accuracy').textContent = `${finalAccuracy}%`;
}

function showSetupScreen() {
    gameState.isGameActive = false;
    
    document.getElementById('setup-screen').style.display = 'block';
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('result-screen').style.display = 'none';
}

initGame();
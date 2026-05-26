// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startButton = document.getElementById('start-btn');
const restartButton = document.getElementById('restart-btn');
const shareButton = document.getElementById('share-btn');

const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');

const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');

const scoreSpan = document.getElementById('score');

const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');

const resultMessage = document.getElementById('result-message');

const progressBar = document.getElementById('progress');

const wrongAnswersContainer = document.getElementById('wrong-answers-container');

// Settings Elements
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings-btn');
const soundToggle = document.getElementById('sound-toggle');
const restartGameBtn = document.getElementById('restart-game-btn');
const quitGameBtn = document.getElementById('quit-game-btn');

// Difficulty buttons
const difficultyButtons = document.querySelectorAll('.difficulty-btn');

// Music toggle
const musicToggle = document.getElementById('music-toggle');

// Sound Effects
const correctSound = new Audio('mixkit-winning-a-coin-video-game-2069.wav');
const wrongSound = new Audio('mixkit-negative-guitar-tone-2324.wav');
const victorySound = new Audio('mixkit-game-level-completed-2059.wav');
const failSound = new Audio('mixkit-player-losing-or-failing-2042.wav');

// Background Music
const introMusic = new Audio('Intro.mp3');
const gameplayMusic = new Audio('in  game.mp3'); // Note: filename has double space
const resultsMusic = new Audio('finished.mp3');

// Configure music
introMusic.loop = true;
gameplayMusic.loop = true;
resultsMusic.loop = false; // Play once

introMusic.volume = 0.3;
gameplayMusic.volume = 0.3;
resultsMusic.volume = 0.3;

let currentMusic = null;

// Quiz questions
const quizQuestions = [
	{
		question: 'What was Rimuru\'s original name before reincarnation?',
		answers: [
			{ text: 'Satoru Mikami', correct: true },
			{ text: 'Yuuki Kagurazaka', correct: false },
			{ text: 'Shizue Izawa', correct: false },
			{ text: 'Hinata Sakaguchi', correct: false },
		],
	},

	{
		question: 'What species is Rimuru after reincarnation?',
		answers: [
			{ text: 'Dragon', correct: false },
			{ text: 'Goblin', correct: false },
			{ text: 'Slime', correct: true },
			{ text: 'Demon Lord', correct: false },
		],
	},

	{
		question: 'Who is trapped inside the cave at the beginning?',
		answers: [
			{ text: 'Milim', correct: false },
			{ text: 'Veldora', correct: true },
			{ text: 'Diablo', correct: false },
			{ text: 'Benimaru', correct: false },
		],
	},

	{
		question: 'What unique skill does Rimuru first obtain?',
		answers: [
			{ text: 'Predator', correct: true },
			{ text: 'Beelzebuth', correct: false },
			{ text: 'Raphael', correct: false },
			{ text: 'Merciless', correct: false },
		],
	},

	{
		question: 'Who becomes Rimuru\'s first goblin ally?',
		answers: [
			{ text: 'Gobta', correct: true },
			{ text: 'Benimaru', correct: false },
			{ text: 'Shion', correct: false },
			{ text: 'Rigurd', correct: false },
		],
	},

	{
		question: 'Which Demon Lord is known as Destroyer?',
		answers: [
			{ text: 'Leon', correct: false },
			{ text: 'Milim Nava', correct: true },
			{ text: 'Guy Crimson', correct: false },
			{ text: 'Luminous', correct: false },
		],
	},

	{
		question: 'What is the name of Rimuru\'s nation?',
		answers: [
			{ text: 'Tempest', correct: true },
			{ text: 'Farmus', correct: false },
			{ text: 'Dwargon', correct: false },
			{ text: 'Ingrassia', correct: false },
		],
	},

	{
		question: 'Who serves Rimuru as his loyal secretary?',
		answers: [
			{ text: 'Shuna', correct: false },
			{ text: 'Shion', correct: true },
			{ text: 'Hinata', correct: false },
			{ text: 'Treyni', correct: false },
		],
	},

	{
		question: 'What ultimate skill evolves from Great Sage?',
		answers: [
			{ text: 'Raphael', correct: true },
			{ text: 'Belphegor', correct: false },
			{ text: 'Uriel', correct: false },
			{ text: 'Gluttony', correct: false },
		],
	},

	{
		question: 'Who is Rimuru\'s demon butler?',
		answers: [
			{ text: 'Diablo', correct: true },
			{ text: 'Testarossa', correct: false },
			{ text: 'Carrera', correct: false },
			{ text: 'Ultima', correct: false },
		],
	},

	{
		question: 'What is the name of the Storm Dragon?',
		answers: [
			{ text: 'Veldanava', correct: false },
			{ text: 'Velgrynd', correct: false },
			{ text: 'Veldora', correct: true },
			{ text: 'Velzard', correct: false },
		],
	},

	{
		question: 'Who is the leader of the Ogre clan that joins Rimuru?',
		answers: [
			{ text: 'Benimaru', correct: true },
			{ text: 'Hakurou', correct: false },
			{ text: 'Souei', correct: false },
			{ text: 'Shion', correct: false },
		],
	},

	{
		question: 'What is the name of the skill that allows Rimuru to analyze abilities?',
		answers: [
			{ text: 'Predator', correct: false },
			{ text: 'Great Sage', correct: true },
			{ text: 'Gluttony', correct: false },
			{ text: 'Merciless', correct: false },
		],
	},

	{
		question: 'Who is the hero that sealed Veldora?',
		answers: [
			{ text: 'Hinata Sakaguchi', correct: false },
			{ text: 'Shizue Izawa', correct: true },
			{ text: 'Chloe Aubert', correct: false },
			{ text: 'Leon Cromwell', correct: false },
		],
	},

	{
		question: 'What race are Benimaru and his companions originally?',
		answers: [
			{ text: 'Demons', correct: false },
			{ text: 'Ogres', correct: true },
			{ text: 'Orcs', correct: false },
			{ text: 'Lizardmen', correct: false },
		],
	},

	{
		question: 'What is the name of the dwarf king?',
		answers: [
			{ text: 'Gazel Dwargo', correct: true },
			{ text: 'Kaijin', correct: false },
			{ text: 'Vester', correct: false },
			{ text: 'Myrd', correct: false },
		],
	},

	{
		question: 'Who is the primordial demon that becomes Diablo?',
		answers: [
			{ text: 'Noir', correct: true },
			{ text: 'Blanc', correct: false },
			{ text: 'Rouge', correct: false },
			{ text: 'Jaune', correct: false },
		],
	},

	{
		question: 'What ultimate skill does Rimuru gain after becoming a True Demon Lord?',
		answers: [
			{ text: 'Void God Azathoth', correct: false },
			{ text: 'Beelzebuth', correct: true },
			{ text: 'Raphael', correct: false },
			{ text: 'Uriel', correct: false },
		],
	},

	{
		question: 'Who is the teacher that Rimuru meets in the children\'s class?',
		answers: [
			{ text: 'Shizue Izawa', correct: true },
			{ text: 'Hinata Sakaguchi', correct: false },
			{ text: 'Yuuki Kagurazaka', correct: false },
			{ text: 'Kenya', correct: false },
		],
	},

	{
		question: 'What is the name of the orc lord that attacks Tempest?',
		answers: [
			{ text: 'Geld', correct: true },
			{ text: 'Gabiru', correct: false },
			{ text: 'Phobio', correct: false },
			{ text: 'Suphia', correct: false },
		],
	},

	{
		question: 'Who is the oldest and strongest True Dragon?',
		answers: [
			{ text: 'Veldora', correct: false },
			{ text: 'Velgrynd', correct: false },
			{ text: 'Veldanava', correct: true },
			{ text: 'Velzard', correct: false },
		],
	},

	{
		question: 'What is the name of Rimuru\'s sword master?',
		answers: [
			{ text: 'Hakurou', correct: true },
			{ text: 'Benimaru', correct: false },
			{ text: 'Souei', correct: false },
			{ text: 'Kurobe', correct: false },
		],
	},

	{
		question: 'Who is the Demon Lord that controls puppets?',
		answers: [
			{ text: 'Clayman', correct: true },
			{ text: 'Carrion', correct: false },
			{ text: 'Frey', correct: false },
			{ text: 'Leon', correct: false },
		],
	},

	{
		question: 'What is the name of the lizardman leader?',
		answers: [
			{ text: 'Gabiru', correct: false },
			{ text: 'Abiru', correct: true },
			{ text: 'Geld', correct: false },
			{ text: 'Phobio', correct: false },
		],
	},

	{
		question: 'Who is the strongest Demon Lord known as "Lord of Darkness"?',
		answers: [
			{ text: 'Guy Crimson', correct: true },
			{ text: 'Milim Nava', correct: false },
			{ text: 'Rimuru', correct: false },
			{ text: 'Leon', correct: false },
		],
	},
];

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let answerDisabled = false;
let wrongAnswers = [];
let soundEnabled = true;
let musicEnabled = true;
let selectedDifficulty = 'easy';
let activeQuestions = [];

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// Difficulty Selection
difficultyButtons.forEach(btn => {
	btn.addEventListener('click', () => {
		// Remove active class from all buttons
		difficultyButtons.forEach(b => b.classList.remove('active'));
		// Add active class to clicked button
		btn.classList.add('active');
		// Store selected difficulty
		selectedDifficulty = btn.dataset.difficulty;
	});
});

// Event Listeners
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);
shareButton.addEventListener('click', shareScore);

// Settings Event Listeners
settingsBtn.addEventListener('click', openSettings);
closeSettingsBtn.addEventListener('click', closeSettings);
soundToggle.addEventListener('change', toggleSound);
musicToggle.addEventListener('change', toggleMusic);
restartGameBtn.addEventListener('click', restartFromSettings);
quitGameBtn.addEventListener('click', quitToHome);

// Close settings when clicking outside
settingsModal.addEventListener('click', (e) => {
	if (e.target === settingsModal) {
		closeSettings();
	}
});

// Start Quiz
function startQuiz() {
	currentQuestionIndex = 0;
	score = 0;
	wrongAnswers = [];

	// Shuffle and select questions based on difficulty
	const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5);

	switch (selectedDifficulty) {
		case 'easy':
			activeQuestions = shuffled.slice(0, 10);
			break;
		case 'medium':
			activeQuestions = shuffled.slice(0, 15);
			break;
		case 'hard':
			activeQuestions = shuffled;
			break;
		default:
			activeQuestions = shuffled.slice(0, 10);
	}

	// Update UI with active question count
	totalQuestionsSpan.textContent = activeQuestions.length;
	maxScoreSpan.textContent = activeQuestions.length;
	scoreSpan.textContent = score;

	startScreen.classList.remove('active');
	resultScreen.classList.remove('active');

	quizScreen.classList.add('active');

	// Switch to gameplay music
	playMusic(gameplayMusic);

	showQuestion();
}

// Show Question
function showQuestion() {
	answerDisabled = false;

	// Remove any existing popups immediately
	const existingPopups = document.querySelectorAll('.celebration-popup, .wrong-answer-popup');
	existingPopups.forEach(popup => popup.remove());

	const currentQuestion = activeQuestions[currentQuestionIndex];

	currentQuestionSpan.textContent = currentQuestionIndex + 1;

	questionText.textContent = currentQuestion.question;

	const progressPercent = (currentQuestionIndex / activeQuestions.length) * 100;

	progressBar.style.width = progressPercent + '%';

	answersContainer.innerHTML = '';

	currentQuestion.answers.forEach((answer) => {
		const button = document.createElement('button');

		button.textContent = answer.text;

		button.classList.add('answer-btn');

		button.dataset.correct = answer.correct;

		button.addEventListener('click', selectAnswer);

		answersContainer.appendChild(button);
	});
}

function selectAnswer(event) {
	if (answerDisabled) return;

	answerDisabled = true;

	const selectedButton = event.target;

	const isCorrect = selectedButton.dataset.correct === 'true';

	const currentQuestion = activeQuestions[currentQuestionIndex];

	// 🟦 create slime icon
	const slime = document.createElement('img');
	slime.classList.add('slime-icon');

	slime.src =
		'https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fi.pinimg.com%2F736x%2Fb5%2Ff9%2Fbe%2Fb5f9be5972c275843034edf45e03a9b8.jpg&f=1&nofb=1&ipt=14a9110c97462059ecbfb66de674256415db7ea43fb2ae8b75b9ebddeacf26bb';

	selectedButton.appendChild(slime);

	// 🎉 Show celebration popup if correct
	if (isCorrect) {
		showCelebrationPopup();
		// Play correct answer sound
		if (soundEnabled) {
			correctSound.currentTime = 0;
			correctSound.play();
		}
		// Haptic feedback for correct answer
		vibrateDevice(100);
	} else {
		showWrongAnswerPopup();
		// Play wrong answer sound
		if (soundEnabled) {
			wrongSound.currentTime = 0;
			wrongSound.play();
		}
		// Haptic feedback for wrong answer
		vibrateDevice([50, 50, 50]);

		// Track wrong answer
		const correctAnswer = currentQuestion.answers.find(a => a.correct);
		wrongAnswers.push({
			question: currentQuestion.question,
			yourAnswer: selectedButton.textContent,
			correctAnswer: correctAnswer.text
		});
	}

	// score update
	if (isCorrect) {
		score++;
		scoreSpan.textContent = score;
	}

	// show correct/incorrect styles
	Array.from(answersContainer.children).forEach((button) => {
		button.disabled = true;

		if (button.dataset.correct === 'true') {
			button.classList.add('correct');
		} else if (button === selectedButton) {
			button.classList.add('incorrect');
		}
	});

	// next question
	setTimeout(() => {
		currentQuestionIndex++;

		if (currentQuestionIndex < activeQuestions.length) {
			showQuestion();
		} else {
			showResults();
		}
	}, isCorrect ? 1200 : 2600);
}
// Show Results
function showResults() {
	quizScreen.classList.remove('active');

	resultScreen.classList.add('active');

	// Switch to results music
	playMusic(resultsMusic);

	finalScoreSpan.textContent = score;

	const percentage = (score / activeQuestions.length) * 100;

	if (percentage === 100) {
		resultMessage.textContent = 'Perfect!';
		vibrateDevice([100, 50, 100, 50, 200]);
		// Play victory sound for perfect score
		if (soundEnabled) {
			victorySound.currentTime = 0;
			victorySound.play();
		}
	} else if (percentage === 0) {
		resultMessage.textContent = 'Keep Practicing!';
		// Play fail sound for zero score
		if (soundEnabled) {
			failSound.currentTime = 0;
			failSound.play();
		}
	} else if (percentage >= 60) {
		resultMessage.textContent = 'Great Job!';
	} else {
		resultMessage.textContent = 'Keep Practicing!';
	}

	// Show wrong answers review
	showWrongAnswers();
}

// Restart Quiz
function restartQuiz() {
	resultScreen.classList.remove('active');

	startQuiz();
}

// Show Celebration Popup
function showCelebrationPopup() {
	const popup = document.createElement('div');
	popup.classList.add('celebration-popup');

	const gifImg = document.createElement('img');
	gifImg.src = 'https://media1.tenor.com/m/Uk08PQu7Uc0AAAAC/that-time-i-got-reincarnated-as-a-slime-slime-anime.gif';
	gifImg.alt = 'Rimuru celebration';

	popup.appendChild(gifImg);
	document.body.appendChild(popup);

	// Remove popup after animation
	setTimeout(() => {
		popup.remove();
	}, 1500);
}

// Show Wrong Answer Popup
function showWrongAnswerPopup() {
	const popup = document.createElement('div');
	popup.classList.add('wrong-answer-popup');

	const gifImg = document.createElement('img');
	gifImg.src = 'https://media1.tenor.com/m/IvckUZP4KnEAAAAC/anime-rimuru.gif';
	gifImg.alt = 'Rimuru disappointed';

	popup.appendChild(gifImg);
	document.body.appendChild(popup);

	// Remove popup after animation (longer duration)
	setTimeout(() => {
		popup.remove();
	}, 2500);
}

// Vibrate Device (Haptic Feedback)
function vibrateDevice(pattern) {
	if ('vibrate' in navigator) {
		navigator.vibrate(pattern);
	}
}

// Show Wrong Answers Review
function showWrongAnswers() {
	wrongAnswersContainer.innerHTML = '';

	if (wrongAnswers.length === 0) {
		return;
	}

	const section = document.createElement('div');
	section.classList.add('wrong-answers-section');

	const title = document.createElement('h3');
	title.textContent = `Questions You Missed (${wrongAnswers.length})`;
	section.appendChild(title);

	wrongAnswers.forEach((item, index) => {
		const answerItem = document.createElement('div');
		answerItem.classList.add('wrong-answer-item');

		const question = document.createElement('p');
		question.textContent = `${index + 1}. ${item.question}`;

		const yourAnswer = document.createElement('p');
		yourAnswer.classList.add('your-answer');
		yourAnswer.textContent = `Your answer: ${item.yourAnswer}`;

		const correctAnswer = document.createElement('p');
		correctAnswer.classList.add('correct-answer');
		correctAnswer.textContent = `Correct answer: ${item.correctAnswer}`;

		answerItem.appendChild(question);
		answerItem.appendChild(yourAnswer);
		answerItem.appendChild(correctAnswer);

		section.appendChild(answerItem);
	});

	wrongAnswersContainer.appendChild(section);
}

// Share Score
function shareScore() {
	const percentage = Math.round((score / activeQuestions.length) * 100);
	const difficultyText = selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1);
	const text = `I scored ${score}/${activeQuestions.length} (${percentage}%) on ${difficultyText} mode in the That Time I Got Reincarnated as a Slime Quiz! 🎮✨`;

	// Try native share API first (mobile)
	if (navigator.share) {
		navigator.share({
			title: 'Slime Quiz Results',
			text: text,
			url: window.location.href
		}).catch(() => {
			// User cancelled or error
			copyToClipboard(text);
		});
	} else {
		// Fallback to clipboard
		copyToClipboard(text);
	}
}

// Copy to Clipboard
function copyToClipboard(text) {
	if (navigator.clipboard) {
		navigator.clipboard.writeText(text).then(() => {
			alert('Score copied to clipboard! 📋');
		}).catch(() => {
			fallbackCopy(text);
		});
	} else {
		fallbackCopy(text);
	}
}

// Fallback Copy Method
function fallbackCopy(text) {
	const textarea = document.createElement('textarea');
	textarea.value = text;
	textarea.style.position = 'fixed';
	textarea.style.opacity = '0';
	document.body.appendChild(textarea);
	textarea.select();
	try {
		document.execCommand('copy');
		alert('Score copied to clipboard! 📋');
	} catch (err) {
		alert('Could not copy score. Please screenshot your results!');
	}
	document.body.removeChild(textarea);
}

// Settings Functions
function openSettings() {
	settingsModal.classList.add('active');
	settingsBtn.classList.add('active');
}

function closeSettings() {
	settingsModal.classList.remove('active');
	settingsBtn.classList.remove('active');
}

function toggleSound() {
	soundEnabled = soundToggle.checked;
}

function toggleMusic() {
	musicEnabled = musicToggle.checked;

	if (!musicEnabled) {
		stopAllMusic();
	} else {
		// Resume appropriate music based on current screen
		if (startScreen.classList.contains('active')) {
			playMusic(introMusic);
		} else if (quizScreen.classList.contains('active')) {
			playMusic(gameplayMusic);
		} else if (resultScreen.classList.contains('active')) {
			playMusic(resultsMusic);
		}
	}
}

function restartFromSettings() {
	closeSettings();
	restartQuiz();
}

function quitToHome() {
	closeSettings();
	quizScreen.classList.remove('active');
	resultScreen.classList.remove('active');
	startScreen.classList.add('active');

	// Switch back to intro music
	playMusic(introMusic);

	// Reset quiz state
	currentQuestionIndex = 0;
	score = 0;
	wrongAnswers = [];
}

// Music Control Functions
function playMusic(music) {
	if (!musicEnabled) return;

	// Stop current music with fade out
	if (currentMusic && currentMusic !== music) {
		fadeOutMusic(currentMusic);
	}

	currentMusic = music;
	music.currentTime = 0;
	music.volume = 0;
	music.play().catch(e => console.log('Music play prevented:', e));

	// Fade in
	fadeInMusic(music);
}

function stopAllMusic() {
	[introMusic, gameplayMusic, resultsMusic].forEach(music => {
		fadeOutMusic(music);
	});
	currentMusic = null;
}

function fadeInMusic(music) {
	let volume = 0;
	const targetVolume = 0.3;
	const fadeInterval = setInterval(() => {
		if (volume < targetVolume) {
			volume += 0.02;
			music.volume = Math.min(volume, targetVolume);
		} else {
			clearInterval(fadeInterval);
		}
	}, 50);
}

function fadeOutMusic(music) {
	let volume = music.volume;
	const fadeInterval = setInterval(() => {
		if (volume > 0) {
			volume -= 0.02;
			music.volume = Math.max(volume, 0);
		} else {
			music.pause();
			clearInterval(fadeInterval);
		}
	}, 50);
}

// Start intro music on first user interaction
let musicStarted = false;

function startIntroMusic() {
	if (!musicStarted && musicEnabled) {
		playMusic(introMusic);
		musicStarted = true;
	}
}

// Listen for any user interaction to start music
document.addEventListener('click', startIntroMusic, { once: true });
document.addEventListener('keydown', startIntroMusic, { once: true });

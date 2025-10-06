const quizData = [
  {
    question: "Who was the first Prime Minister of independent India?",
    options: ["Jawaharlal Nehru", "Mahatma Gandhi", "Sardar Patel", "Rajendra Prasad"],
    answer: "Jawaharlal Nehru"
  },
  {
    question: "In which year India gained independence from British rule?",
    options: ["1947", "1950", "1935", "1942"],
    answer: "1947"
  },
  {
    question: "Who was the founder of the Mughal Empire in India?",
    options: ["Babur", "Akbar", "Aurangzeb", "Shah Jahan"],
    answer: "Babur"
  },
  {
    question: "The main architect of the Indian Constitution was?",
    options: ["B. R. Ambedkar", "Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel"],
    answer: "B. R. Ambedkar"
  },
  {
    question: "Which movement was launched by Gandhi in 1930?",
    options: ["Salt Satyagraha", "Quit India Movement", "Non-Cooperation Movement", "Civil Disobedience Movement"],
    answer: "Salt Satyagraha"
  },
  {
    question: "Who was the last Governor-General of independent India?",
    options: ["Lord Mountbatten", "C. Rajagopalachari", "Rajendra Prasad", "Jawaharlal Nehru"],
    answer: "C. Rajagopalachari"
  },
  {
    question: "The Battle of Plassey was fought in which year?",
    options: ["1757", "1764", "1857", "1776"],
    answer: "1757"
  },
  {
    question: "Who was the leader of the Indian Rebellion of 1857 in Kanpur?",
    options: ["Rani Lakshmibai", "Nana Sahib", "Mangal Pandey", "Begum Hazrat Mahal"],
    answer: "Nana Sahib"
  },
  {
    question: "Which city served as the capital of British India before Delhi?",
    options: ["Calcutta", "Bombay", "Chennai", "Madras"],
    answer: "Calcutta"
  },
  {
    question: "Who was the founder of the Maurya Empire?",
    options: ["Ashoka", "Chandragupta Maurya", "Bindusara", "Samudragupta"],
    answer: "Chandragupta Maurya"
  },
  {
    question: "Who built the Iron Pillar of Delhi?",
    options: ["Chandragupta Maurya", "Kumaragupta", "Chandragupta Vikramaditya", "Ashoka"],
    answer: "Chandragupta Vikramaditya"
  },
  {
    question: "When was the Indian National Congress founded?",
    options: ["1885", "1905", "1920", "1919"],
    answer: "1885"
  },
  {
    question: "Who was the first President of the Indian National Congress?",
    options: ["Womesh Chunder Bonnerjee", "Dadabhai Naoroji", "Bal Gangadhar Tilak", "Gopal Krishna Gokhale"],
    answer: "Womesh Chunder Bonnerjee"
  },
  {
    question: "Which freedom fighter is known as the 'Netaji'?",
    options: ["Subhas Chandra Bose", "Bhagat Singh", "Mahatma Gandhi", "Sardar Patel"],
    answer: "Subhas Chandra Bose"
  },
  {
    question: "The Non-Cooperation Movement was launched in which year?",
    options: ["1920", "1930", "1919", "1942"],
    answer: "1920"
  },
  {
    question: "Who was the first woman to become the President of the Indian National Congress?",
    options: ["Annie Besant", "Sarojini Naidu", "Indira Gandhi", "Vijaya Lakshmi Pandit"],
    answer: "Annie Besant"
  },
  {
    question: "The famous Dandi March was led to protest against?",
    options: ["Salt Tax", "Land Revenue", "Rowlatt Act", "Simon Commission"],
    answer: "Salt Tax"
  },
  {
    question: "Who is called the 'Father of the Indian Space Program'?",
    options: ["Vikram Sarabhai", "Homi Bhabha", "Satish Dhawan", "Abdul Kalam"],
    answer: "Vikram Sarabhai"
  },
  {
    question: "When was the Quit India Movement launched?",
    options: ["1942", "1930", "1920", "1919"],
    answer: "1942"
  },
  {
    question: "Who among the following was a social reformer as well as a freedom fighter?",
    options: ["Raja Ram Mohan Roy", "Mahatma Gandhi", "Dr. B. R. Ambedkar", "All of the above"],
    answer: "All of the above"
  },
  {
    question: "Who wrote the book 'Discovery of India'?",
    options: ["Jawaharlal Nehru", "Rabindranath Tagore", "Mahatma Gandhi", "Subhas Chandra Bose"],
    answer: "Jawaharlal Nehru"
  },
  {
    question: "Which Indian ruler is known for spreading Buddhism?",
    options: ["Ashoka", "Chandragupta Maurya", "Harsha", "Samudragupta"],
    answer: "Ashoka"
  },
  {
    question: "The first battle of Panipat was fought between?",
    options: ["Babur and Ibrahim Lodi", "Akbar and Hemu", "Shah Jahan and Dara Shikoh", "Tipu Sultan and British"],
    answer: "Babur and Ibrahim Lodi"
  },
  {
    question: "Who was the founder of the Gupta Empire?",
    options: ["Chandragupta I", "Samudragupta", "Chandragupta Maurya", "Ashoka"],
    answer: "Chandragupta I"
  },
  {
    question: "The Indian Constitution was adopted on?",
    options: ["26 January 1950", "15 August 1947", "26 November 1949", "26 November 1950"],
    answer: "26 November 1949"
  },
  {
    question: "Who was the viceroy of India during the Quit India Movement?",
    options: ["Lord Linlithgow", "Lord Mountbatten", "Lord Curzon", "Lord Ripon"],
    answer: "Lord Linlithgow"
  },
  {
    question: "Who among the following was NOT part of the Indian National Army (INA)?",
    options: ["Subhas Chandra Bose", "Captain Mohan Singh", "Bhagat Singh", "Prem Kumar Sahgal"],
    answer: "Bhagat Singh"
  },
  {
    question: "The famous Aligarh Movement was started by?",
    options: ["Sir Syed Ahmad Khan", "Maulana Azad", "Muhammad Iqbal", "Allama Tabatabai"],
    answer: "Sir Syed Ahmad Khan"
  },
  {
    question: "The Jallianwala Bagh Massacre took place in which year?",
    options: ["1919", "1920", "1942", "1930"],
    answer: "1919"
  },
  {
    question: "Who was the first Indian woman to become the Governor of an Indian state?",
    options: ["Sarojini Naidu", "Vijaya Lakshmi Pandit", "Indira Gandhi", "Rajkumari Amrit Kaur"],
    answer: "Sarojini Naidu"
  },
  {
    question: "The Champaran Satyagraha was led by?",
    options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Subhas Chandra Bose"],
    answer: "Mahatma Gandhi"
  }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;

const timerEl = document.getElementById('time');
const questionEl = document.querySelector('.question');
const optionsEl = document.querySelector('.options');
const resultEl = document.querySelector('.result');
const scoreEl = document.getElementById('score');
const totalEl = document.getElementById('total');
const restartBtn = document.querySelector('.restart-btn');

function loadQuestion() {
  if (currentQuestion >= quizData.length) {
    endQuiz();
    return;
  }
  clearInterval(timerInterval);
  timeLeft = 30;
  timerEl.textContent = timeLeft;
  startTimer();
  const currentQuiz = quizData[currentQuestion];
  questionEl.style.display = 'block';
  optionsEl.style.display = 'flex';
  questionEl.textContent = currentQuiz.question;
  optionsEl.innerHTML = '';
  currentQuiz.options.forEach(option => {
    const button = document.createElement('button');
    button.classList.add('option');
    button.textContent = option;
    button.onclick = () => checkAnswer(option, button);
    optionsEl.appendChild(button);
  });
  totalEl.textContent = quizData.length;
  resultEl.style.display = 'none';
  restartBtn.style.display = 'none';
}

function checkAnswer(selectedOption, button) {
  clearInterval(timerInterval);
  
  Array.from(optionsEl.children).forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === quizData[currentQuestion].answer) {
      btn.style.backgroundColor = '#4caf50'; // green
      btn.style.color = '#fff';
    }
    else {
      btn.style.backgroundColor = '#f44336'; // red
      btn.style.color = '#fff';
    }
  });

  if (selectedOption === quizData[currentQuestion].answer) {
    score++;
  }

  setTimeout(() => {
    currentQuestion++;
    loadQuestion();
  }, 1200);
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  clearInterval(timerInterval);
  questionEl.style.display = 'none';
  optionsEl.style.display = 'none';
  resultEl.style.display = 'block';
  scoreEl.textContent = score;
  restartBtn.style.display = 'block';
}

restartBtn.addEventListener('click', () => {
  currentQuestion = 0;
  score = 0;
  loadQuestion();
});

loadQuestion();
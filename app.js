function createCard(question, answer) {
  const card = document.createElement('div');
  card.className = 'flashcard';
  card.innerHTML = `
    <div class="front">${question}</div>
    <div class="back">${answer}</div>
  `;
  card.addEventListener('click', () => card.classList.toggle('flipped'));
  document.getElementById('card-container').appendChild(card);
}

// Fetch from backend
fetch('/generate', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({notes: "Your study notes here"})
})
.then(res => res.json())
.then(data => data.forEach(q => createCard(q.question, q.answer)));
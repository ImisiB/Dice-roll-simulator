setInterval(() => {
  let numbers = ['1', '2', '3', '4', '5', '6']

  let randomNumber = Math.floor(Math.random() * numbers.length);
  let randomElement = numbers[randomNumber];

  let roll = document.querySelector('.js-roll-dice')
  let diceContainer = document.querySelector('.js-dice-container')

  roll.addEventListener('click', () => {
    let diceHTML = '';
    if(randomElement === '1') {
      diceHTML = `<img class="dice" src="image/dice 1.png">`
      diceContainer.innerHTML = diceHTML;
      diceContainer.innerHTML += '<p class="dice-message">Dice rolled 1</p>'
    } else if(randomElement === '2') {
      diceHTML = `<img class="dice" src="image/dice 2.png">`
      diceContainer.innerHTML = diceHTML;
      diceContainer.innerHTML += '<p class="dice-message">Dice rolled 2</p>'
    } else if(randomElement === '3') {
      diceHTML = `<img class="dice" src="image/dice 3.png">`
      diceContainer.innerHTML = diceHTML;
      diceContainer.innerHTML += '<p class="dice-message">Dice rolled 3</p>'
    } else if(randomElement === '4') {
      diceHTML = `<img class="dice" src="image/dice 4.png">`
      diceContainer.innerHTML = diceHTML;
      diceContainer.innerHTML += '<p class="dice-message">Dice rolled 4</p>'
    } else if(randomElement === '5') {
      diceHTML = `<img class="dice" src="image/dice 5.png">`
      diceContainer.innerHTML = diceHTML;
      diceContainer.innerHTML += '<p class="dice-message">Dice rolled 5</p>'
    } else if(randomElement === '6') {
      diceHTML = `<img class="dice" src="image/dice 6.png">`
      diceContainer.innerHTML = diceHTML;
      diceContainer.innerHTML += '<p class="dice-message">Dice rolled 6</p>'
    } 
  })
}, 200);

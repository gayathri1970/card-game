let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let Message = "";
let messageEl = document.getElementById("message-el");
let sumEl = document.getElementById("sum-el");
let cardsEl = document.getElementById("cards-el");

function startGame() {
  isAlive = true;
  let FirstCard = getRandomCard();
  let secondCard = getRandomCard();
  cards = [FirstCard, secondCard];
  sum = FirstCard + secondCard;
  renderGame();
}

function getRandomCard() {
  let randomNumber = Math.floor(Math.random() * 13) + 1;
  //    return(randomNumber);
  if (randomNumber === 1) {
    return 11;
  } else if (randomNumber > 10) {
    return 10;
  } else {
    return randomNumber;
  }
}

function renderGame() {
  sumEl.textContent = "sum : " + sum;
  cardsEl.textContent = "Cards : ";
  for (let i = 0; i < cards.length; i++) {
    // console.log(cards[i]);
    cardsEl.textContent += cards[i] + " ";
  }
  if (sum <= 20) {
    Message = "Do you want to draw a new card?";
    //  console.log(Message)
  } else if (sum === 21) {
    Message = " you won blackJack";
    // console.log(Message)
    hasBlackJack = true;
    //  console.log("i'm from else if",hasBlackJack)
  } else {
    Message = " you'r out of the game!";
    // console.log(Message)
    isAlive = false;
  }
  // console.log(Message)
  messageEl.textContent = Message;
}
function newCard() {
  if (hasBlackJack === false && isAlive === true) {
    let card = getRandomCard();
    sum = sum + card;
    cards.push(card);
    renderGame();
  }
}


// let fruits=["apple","orange"]
// console.log(fruits);
// fruits.shift();
// console.log(fruits);
// fruits.unshift("i am added now");
// console.log(fruits);


// let hasSolvedChallege = true;
// let hasHint = true;
// if (hasSolvedChallege === true && hasHint === true) {
//   console.log("diaplay the solution");
// }

// let likesactionmovie = true;
// let likestommovie = true;
// if (likesactionmovie === true && likestommovie === true) {
//   console.log("mission impossible loading");
// }

// let randomNumber =Math.floor (Math.random()*10)+1;
// console.log(randomNumber)

// function rollDice(){
//     let randomDiceNumber=Math.floor (Math.random()*6)+1;
//     console.log(randomDiceNumber);
// }
// rollDice();
// function helper(){
//     let age=25;
//     if(age<30){
//         return "you're eligible";
//     }else{
//          return "you're not eligible";
//     }
// }
// let messageFromFn=helper();
// console.log(messageFromFn);

// let a=3;
// let b=6;
// function mult(){
//     return a*b;
// }
// let finalResult = mult();
// console.log(finalResult);

// let emojis=["smile","cool","blesseeed","angry","smile","laugh","new1","new1","new2","new3"];
// for(let i=0; i < emojis.length; i++){
//      console.log(emojis[i]);
//     }

// let sentences = ["good mrng","Get there soon","JS is cool","React is fun","had dinner?"];
// for(let i=0;i<sentences.length;i++){
//     console.log(sentences[i]);

// const dummyPtag = document.getElementById("dummy");
// dummyPtag.textContent += sentences[i] + " ";
// }
// for(let count=1;count<10; count=count+2){
//     console.log(count);
// }

// for(let count=1;count<=17; count=count+3){
//     console.log(count);
// }
// for(let count=15;count>=0; count=count-1){
//     console.log(count);
// }
// for(let count=15;count>0; count=count-1){
//     console.log(count);
// }
// let data=["orange",";apple",true,false,123,["hello",["inner array","test"],123,true,false]];
// console.log(data[5][1][0]);

// let cards=[4,30];
// cards.push("hello",101);
// console.log(cards);

// cards.pop();
// console.log(cards);

// cards.pop();
// console.log(cards);

// let newItem=["hey i am a array"];
// cards.push(newItem);
// console.log(cards);

// console.log(data[0]);
// console.log(data[1]);
// console.log(data[2]);
// console.log(data[3]);
// console.log(data[4]);
// console.log(data[5]);
// console.log(data[6]);
// let hasDiscountCode=true;
// function name(){
//     if(hasDiscountCode){
//         console.log("you can get 30% offer");
//         hasDiscountCode=false;
//         console.log(hasDiscountCode);
//     }
//     else{
//         console.log("sorry you dont nave a coupon")
//     }
// }
// name();
// name();
// console.log(4===3);
// console.log(5>2);
// console.log(12>12);
// console.log(3<0);
// console.log(3>=3);
// console.log(11<=11);
// console.log(3<=2);

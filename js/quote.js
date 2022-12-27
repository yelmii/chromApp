const quotes = [
  {
    quote:
      "아이들은 축복일 수도 아닐 수도 있다. 그러나 아이들을 낳아놓고 망치는 것은 분명 개탄할 일이다.",
    author: "Lois McMaster Bujold",
  },
  {
    quote: "나는 법을 가르칠 수 없는 자에게는 더 빨리 추락하는 법을 가르쳐라!",
    author: "Friedrich Nietzsche",
  },
  {
    quote: "지식과 목재는 잘 다듬어지기 전에는 많이 사용해선 안된다.",
    author: "Oliver Wendell Holmes",
  },
  {
    quote: "불운을 극복하는 유일한 것은 열심히 노력하는 것이다.",
    author: "Harry Golden",
  },
  {
    quote: "책으로 한 나라의 상당 부분을 다닐 수 있다.",
    author: "Andrew Lang",
  },
  {
    quote: "웃는 자가 승자일지니!",
    author: "Mary Pettibone Poole",
  },
  {
    quote: "겨울이 오면 봄도 멀지 않으리.",
    author: "Percy Bysshe Shelley",
  },
  {
    quote:
      "만약 매일매일이 휴일과 같다면 노는 것도 일하는 것 만큼이나 지루할 것이다.",
    author: "William Shakespeare",
  },
  {
    quote:
      "조금도 위험을 감수하지 않는 것이 인생에서 가장 위험한 일일 것이라 믿는다.",
    author: "Oprah Winfrey",
  },
  {
    quote: "인생이 어떻든 상관없이 인간은 복수를 꿈꾼다.",
    author: "Paul Gauguin",
  },
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = todaysQuote.quote;
author.innerText = todaysQuote.author;

const app = document.getElementById("app");

app.innerHTML = `
  <h1>LIFE DIALOGUE</h1>
  <p>自分と対話し、未来をつくる。</p>

  <section>
    <h2 id="question">今、どんな気持ちですか？</h2>
    <textarea id="answer" placeholder="自由に書いてください"></textarea>
    <button id="next">次へ進む</button>
    <p id="message"></p>
  </section>

  <section>
    <h2>これまでの記録</h2>
    <div id="history"></div>
  </section>
`;

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const next = document.getElementById("next");
const message = document.getElementById("message");
const historyBox = document.getElementById("history");

let step = 0;
let dialogue = [];
let currentQuestion = "今、どんな気持ちですか？";

function selectQuestion(value, step) {
  if (step === 1) {
    if (/不安|怖い|心配/.test(value)) {
      return "何があなたを不安にさせていますか？";
    }

    if (/嬉しい|楽しい|幸せ/.test(value)) {
      return "その気持ちを生み出したものは何ですか？";
    }

    if (/疲れ|辛い|苦しい|つらい/.test(value)) {
      return "今、自分に必要なものは何だと思いますか？";
    }

    if (/怒り|イライラ|腹が立つ/.test(value)) {
      return "本当は何を大切にしたかったのでしょう？";
    }

    if (/悲しい|寂しい|孤独/.test(value)) {
      return "その気持ちの奥に、どんな願いがありますか？";
    }

    return "なぜ、そう感じたのでしょう？";
  }

  if (step === 2) {
    return "その出来事を別の視点から見ると、何が見えてきますか？";
  }

  if (step === 3) {
    return "あなたが本当に大切にしたいことは何ですか？";
  }

  return "これから、どんな小さな行動を始めますか？";
}

function showHistory() {
  const records = JSON.parse(
    localStorage.getItem("lifeDialogueHistory") || "[]"
  );

  historyBox.innerHTML = "";

  if (records.length === 0) {
    historyBox.textContent = "まだ記録がありません。";
    return;
  }

  records.forEach((record) => {
    const article = document.createElement("article");
    const date = document.createElement("strong");
    const content = document.createElement("p");

    date.textContent = record.date;
    content.textContent = record.text;
    content.style.whiteSpace = "pre-wrap";

    article.appendChild(date);
    article.appendChild(content);
    historyBox.appendChild(article);
  });
}

next.addEventListener("click", () => {
  const value = answer.value.trim();

  if (!value) {
    message.textContent = "まずは言葉にしてみましょう。";
    return;
  }

  dialogue.push(currentQuestion + "\n" + value);

  answer.value = "";
  message.textContent = "";
  step++;

  if (step < 5) {
    currentQuestion = selectQuestion(value, step);
    question.textContent = currentQuestion;

    if (step === 4) {
      next.textContent = "対話を保存する";
    }

    return;
  }

  const records = JSON.parse(
    localStorage.getItem("lifeDialogueHistory") || "[]"
  );

  records.unshift({
    date: new Date().toLocaleString("ja-JP"),
    text: dialogue.join("\n\n")
  });

  localStorage.setItem(
    "lifeDialogueHistory",
    JSON.stringify(records)
  );

  message.textContent = "対話を保存しました。";

  step = 0;
  dialogue = [];
  currentQuestion = "今、どんな気持ちですか？";
  question.textContent = currentQuestion;
  next.textContent = "次へ進む";

  showHistory();
});

showHistory();

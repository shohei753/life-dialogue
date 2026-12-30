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

const questions = [
  "今、どんな気持ちですか？",
  "なぜ、そう感じたのでしょう？",
  "その気持ちの奥に、どんな願いがありますか？",
  "今回の対話で気付いたことは何ですか？",
  "その気付きを、明日からどう行動に移しますか？"
];

let step = 0;
let answers = [];

const question = document.getElementById("question");
const answer = document.getElementById("answer");
const next = document.getElementById("next");
const message = document.getElementById("message");
const history = document.getElementById("history");

function showHistory() {
  const records = JSON.parse(
    localStorage.getItem("lifeDialogueHistory") || "[]"
  );

  history.innerHTML = "";

  if (records.length === 0) {
    history.textContent = "まだ記録はありません。";
    return;
  }

  records.forEach((record) => {
    const article = document.createElement("article");
    const date = document.createElement("strong");
    const content = document.createElement("p");

    date.textContent = record.date;
    content.textContent = record.text;

    article.appendChild(date);
    article.appendChild(content);
    history.appendChild(article);
  });
}

next.addEventListener("click", () => {
  const value = answer.value.trim();

  if (!value) {
    message.textContent = "まずは言葉にしてみましょう。";
    return;
  }

  answers.push(value);
  answer.value = "";
  message.textContent = "";
  step++;

  if (step < questions.length) {
    question.textContent = questions[step];
    if (step === questions.length - 1) {
      next.textContent = "対話を保存する";
    }
    return;
  }

  const record = {
    date: new Date().toLocaleString("ja-JP"),
    text: questions.map((q, i) => q + "\n" + answers[i]).join("\n\n")
  };

  const records = JSON.parse(
    localStorage.getItem("lifeDialogueHistory") || "[]"
  );

  records.unshift(record);

  localStorage.setItem(
    "lifeDialogueHistory",
    JSON.stringify(records)
  );

  message.textContent = "対話を保存しました。";

  step = 0;
  answers = [];
  question.textContent = questions[0];
  next.textContent = "次へ進む";

  showHistory();
});

showHistory();

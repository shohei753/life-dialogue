const app = document.getElementById("app");
const app = document.getElementById("app");

app.innerHTML = `
  <h1>LIFE DIALOGUE</h1>
  <p>自分と対話し、未来をつくる。</p>

  <section>
    <h2 id="question">今、どんな気持ちですか？</h2>
    <textarea id="answer" placeholder="自由に書いてください"></textarea>
    <button id="next">次へ進む</button>
    <div id="result"></div>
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
const result = document.getElementById("result");
const history = document.getElementById("history");

function showHistory() {
  const records = JSON.parse(
    localStorage.getItem("lifeDialogueHistory") || "[]"
  );

  history.innerHTML = records.length
    ? records.map((item, index) => `
        <article style="text-align:left;padding:12px;border-bottom:1px solid #ccc">
          <strong>${item.date}</strong>
          <p>${item.text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>")}</p>
        </article>
      `).join("")
    : "<p>まだ記録はありません。</p>";
}

next.addEventListener("click", () => {
  const value = answer.value.trim();

  if (!value) {
    result.textContent = "まずは言葉にしてみましょう。";
    return;
  }

  answers.push(value);
  answer.value = "";
  result.textContent = "";

  step++;

  if (step < questions.length) {
    question.textContent = questions[step];
    next.textContent = step === questions.length - 1
      ? "対話を保存する"
      : "次へ進む";
  } else {
    const record = {
      date: new Date().toLocaleString("ja-JP"),
      text: questions.map((q, i) =>
        q + "\n" + answers[i]
      ).join("\n\n")
    };

    const records = JSON.parse(
      localStorage.getItem("lifeDialogueHistory") || "[]"
    );

    records.unshift(record);
    localStorage.setItem(
      "lifeDialogueHistory",
      JSON.stringify(records)
    );

    result.textContent = "対話を保存しました。お疲れさまでした。";
    step = 0;
    answers = [];
    question.textContent = questions[0];
    next.textContent = "次へ進む";
    showHistory();
  }
});

showHistory();
app.innerHTML = `
  <h1>LIFE DIALOGUE</h1>
  <p>自分と対話し、未来をつくる。</p>
  <section>
    <h2>今日の自分に問いかける</h2>
    <textarea id="reflection" placeholder="今、感じていることを書いてみましょう"></textarea>
    <button id="save">保存する</button>
    <p id="message"></p>
  </section>
`;

document.getElementById("save").addEventListener("click", () => {
  const value = document.getElementById("reflection").value;
  localStorage.setItem("lifeDialogueReflection", value);
  document.getElementById("message").textContent = "保存しました。";
});

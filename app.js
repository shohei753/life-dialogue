const app = document.getElementById("app");

app.innerHTML = `
  <h1>LIFE DIALOGUE</h1>
  <p>自分と対話し、未来をつくる。</p>

  <section id="menu">
    <h2>今日は何を深めますか？</h2>
    <button data-mode="self">自己理解</button>
    <button data-mode="psychology">心理学</button>
    <button data-mode="philosophy">哲学</button>
    <button data-mode="relationship">人間関係</button>
    <button data-mode="communication">会話トレーニング</button>
    <button data-mode="future">未来と行動</button>
  </section>

  <section id="dialogue" hidden>
    <h2 id="modeTitle"></h2>
    <p id="progress"></p>
    <h3 id="question"></h3>
    <textarea id="answer" placeholder="自由に書いてください"></textarea>
    <button id="next">次へ進む</button>
    <button id="back">メニューに戻る</button>
    <p id="message"></p>
  </section>

  <section>
    <p id="status"></p>
    <h2>これまでの記録</h2>
    <div id="history"></div>
  </section>
`;

const modes = {
  self: {
    title: "自己理解",
    questions: [
      "今、どんな気持ちですか？",
      "なぜ、そう感じたのでしょう？",
      "その気持ちの奥に、どんな願いがありますか？",
      "あなたが本当に大切にしたいことは何ですか？",
      "これから、どんな小さな行動を始めますか？"
    ]
  },
  psychology: {
    title: "心理学",
    questions: [
      "最近、心が動いた出来事は何ですか？",
      "そのとき、どんな感情や考えが生まれましたか？",
      "実際に起きた事実と、自分の解釈を分けるとどうなりますか？",
      "別の解釈をすると、どんな可能性がありますか？",
      "今回の気付きをどう活かしますか？"
    ]
  },
  philosophy: {
    title: "哲学",
    questions: [
      "今、深く考えてみたいことは何ですか？",
      "なぜ、それを大切だと考えていますか？",
      "その考えの前提には何がありますか？",
      "異なる価値観から見ると、何が見えてきますか？",
      "あなた自身は、どう生きたいですか？"
    ]
  },
  relationship: {
    title: "人間関係",
    questions: [
      "どんな人間関係について考えたいですか？",
      "あなたは相手に何を求めていますか？",
      "相手にはどんな気持ちや事情があると思いますか？",
      "お互いを尊重するために何ができますか？",
      "次に相手と会うとき、何を意識しますか？"
    ]
  },
  communication: {
    title: "会話トレーニング",
    questions: [
      "どんな会話を練習したいですか？",
      "相手はどんなことを伝えたいと思いますか？",
      "相手を理解するために、どんな質問ができますか？",
      "自分の気持ちをどう伝えますか？",
      "実際の会話を想定して、返答を書いてみましょう。"
    ]
  },
  future: {
    title: "未来と行動",
    questions: [
      "どんな未来を実現したいですか？",
      "なぜ、その未来を実現したいですか？",
      "今の自分にできることは何ですか？",
      "実現するための課題は何ですか？",
      "明日から始める具体的な行動は何ですか？"
    ]
  }
};

const menu = document.getElementById("menu");
const dialogueBox = document.getElementById("dialogue");
const modeTitle = document.getElementById("modeTitle");
const progress = document.getElementById("progress");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const next = document.getElementById("next");
const back = document.getElementById("back");
const message = document.getElementById("message");
const status = document.getElementById("status");
const historyBox = document.getElementById("history");

let mode = "";
let step = 0;
let dialogue = [];
let currentQuestion = "";

function selectQuestion(value) {
  if (mode === "self" && step === 1) {
    if (/不安|怖い|心配/.test(value)) {
      return "何があなたを不安にさせていますか？";
    }

    if (/嬉しい|楽しい|幸せ/.test(value)) {
      return "その気持ちを生み出したものは何ですか？";
    }

    if (/疲れ|辛い|苦しい|つらい/.test(value)) {
      return "今、自分に必要なものは何だと思いますか？";
    }

    if (/怒り|イライラ/.test(value)) {
      return "本当は何を大切にしたかったのでしょう？";
    }

    if (/悲しい|寂しい|孤独/.test(value)) {
      return "その気持ちの奥に、どんな願いがありますか？";
    }
  }

  return modes[mode].questions[step];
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

    date.textContent = record.date +
      (record.mode ? "｜" + record.mode : "");

    content.textContent = record.text;
    content.style.whiteSpace = "pre-wrap";

    article.appendChild(date);
    article.appendChild(content);
    historyBox.appendChild(article);
  });
}

function showQuestion(value = "") {
  currentQuestion = selectQuestion(value);
  question.textContent = currentQuestion;
  progress.textContent = (step + 1) + " / 5";

  next.textContent = step === 4
    ? "対話を保存する"
    : "次へ進む";
}

function startMode(selectedMode) {
  mode = selectedMode;
  step = 0;
  dialogue = [];

  menu.hidden = true;
  dialogueBox.hidden = false;

  modeTitle.textContent = modes[mode].title;
  answer.value = "";
  message.textContent = "";
  status.textContent = "";

  showQuestion();
}

function returnMenu() {
  dialogueBox.hidden = true;
  menu.hidden = false;
  answer.value = "";
  message.textContent = "";
}

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    startMode(button.dataset.mode);
  });
});

back.addEventListener("click", () => {
  if (dialogue.length > 0 || answer.value.trim()) {
    if (!confirm("途中の回答は保存されません。戻りますか？")) {
      return;
    }
  }

  returnMenu();
});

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
    showQuestion(value);
    return;
  }

  const records = JSON.parse(
    localStorage.getItem("lifeDialogueHistory") || "[]"
  );

  records.unshift({
    date: new Date().toLocaleString("ja-JP"),
    mode: modes[mode].title,
    text: dialogue.join("\n\n")
  });

  localStorage.setItem(
    "lifeDialogueHistory",
    JSON.stringify(records)
  );

  returnMenu();
  status.textContent = "対話を保存しました。";
  showHistory();
});

showHistory();

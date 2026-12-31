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
    <p id="lesson"></p>
    <p id="feedback"></p>
    <h3 id="question"></h3>
    <textarea id="answer" placeholder="自由に書いてください"></textarea>
    <button id="next">次へ進む</button>
    <button id="back">メニューに戻る</button>
    <p id="message"></p>
  </section>

  <section id="result" hidden>
    <h2>今回の学び</h2>
    <p id="summary"></p>
    <h3>次の行動</h3>
    <p id="action"></p>
    <button id="finish">メニューに戻る</button>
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
    lesson: "感情は、自分の価値観や欲求を知る手がかりになります。",
    questions: [
      "今、どんな気持ちですか？",
      "なぜ、そう感じたのでしょう？",
      "その気持ちの奥に、どんな願いがありますか？",
      "あなたが本当に大切にしたいことは何ですか？",
      "これから、どんな小さな行動を始めますか？"
    ],
    summary: "感情と願いを区別することは、自己理解を深める一つの方法です。"
  },

  psychology: {
    title: "心理学",
    lesson: "認知行動療法では、出来事に対する解釈と感情の関係に注目します。",
    questions: [
      "最近、心が動いた出来事は何ですか？",
      "そのとき、どんな感情や考えが生まれましたか？",
      "実際に起きた事実と、自分の解釈を分けるとどうなりますか？",
      "別の解釈をすると、どんな可能性がありますか？",
      "今回の気付きをどう活かしますか？"
    ],
    summary: "事実と解釈を区別し、複数の見方を検討することが、柔軟な思考につながります。"
  },

  philosophy: {
    title: "哲学",
    lesson: "ソクラテスの問答法では、問いを重ねながら考えの前提を検討します。",
    questions: [
      "今、深く考えてみたいことは何ですか？",
      "なぜ、それを大切だと考えていますか？",
      "その考えの前提には何がありますか？",
      "異なる価値観から見ると、何が見えてきますか？",
      "あなた自身は、どう生きたいですか？"
    ],
    summary: "自分の考えの前提を問い直すことで、新しい視点を発見できることがあります。"
  },

  relationship: {
    title: "人間関係",
    lesson: "相手への共感と、自分の気持ちを尊重することの両方が大切です。",
    questions: [
      "どんな人間関係について考えたいですか？",
      "あなたは相手に何を求めていますか？",
      "相手にはどんな気持ちや事情があると思いますか？",
      "お互いを尊重するために何ができますか？",
      "次に相手と会うとき、何を意識しますか？"
    ],
    summary: "相手の気持ちを決めつけず、自分と相手の両方の視点を大切にしましょう。"
  },

  communication: {
    title: "会話トレーニング",
    lesson: "傾聴とは、相手の言葉や気持ちを理解しようとする姿勢です。",
    questions: [
      "どんな相手との会話を練習したいですか？",
      "相手が「最近、仕事が大変なんだ」と話しました。どう返しますか？",
      "相手の気持ちを理解するために、どんな質問をしますか？",
      "相手が「なかなか相談できなくて」と話しました。どう返しますか？",
      "今回の会話で意識したいことは何ですか？"
    ],
    summary: "相手の話を受け止め、決めつけずに質問することが、理解を深めるきっかけになります。"
  },

  future: {
    title: "未来と行動",
    lesson: "目標を具体的な小さな行動に分けることで、実践しやすくなります。",
    questions: [
      "どんな未来を実現したいですか？",
      "なぜ、その未来を実現したいですか？",
      "今の自分にできることは何ですか？",
      "実現するための課題は何ですか？",
      "明日から始める具体的な行動は何ですか？"
    ],
    summary: "目標と日々の行動を結びつけ、実践した結果を振り返りましょう。"
  }
};

const $ = (id) => document.getElementById(id);

let mode = "";
let step = 0;
let dialogue = [];
let currentQuestion = "";
let lastAction = "";

function getRecords() {
  try {
    const records = JSON.parse(
      localStorage.getItem("lifeDialogueHistory") || "[]"
    );
    return Array.isArray(records) ? records : [];
  } catch {
    return [];
  }
}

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

    if (/怒り|イライラ|腹が立つ/.test(value)) {
      return "本当は何を大切にしたかったのでしょう？";
    }

    if (/悲しい|寂しい|孤独/.test(value)) {
      return "その気持ちの奥に、どんな願いがありますか？";
    }
  }

  return modes[mode].questions[step];
}

function createFeedback(value) {
  if (/不安|怖い|心配/.test(value)) {
    return "考えるヒント：今、自分で変えられることと、変えられないことを分けてみましょう。";
  }

  if (/嬉しい|楽しい|幸せ/.test(value)) {
    return "考えるヒント：その喜びが、自分のどんな価値観と結びついているか考えてみましょう。";
  }

  if (/疲れ|辛い|苦しい|つらい/.test(value)) {
    return "考えるヒント：自分に必要な休息や支えについても考えてみましょう。";
  }

  if (/怒り|イライラ/.test(value)) {
    return "考えるヒント：どんな期待や価値観が関係しているか考えてみましょう。";
  }

  if (/悲しい|寂しい|孤独/.test(value)) {
    return "考えるヒント：今の気持ちを無理に変えず、何を大切にしているか考えてみましょう。";
  }

  if (mode === "communication") {
    return "会話のヒント：相手の気持ちを決めつけず、理解を深める質問を意識しましょう。";
  }

  if (mode === "philosophy") {
    return "思考のヒント：その考えとは異なる立場も想像してみましょう。";
  }

  if (mode === "psychology") {
    return "心理学のヒント：事実、解釈、感情を区別して考えてみましょう。";
  }

  return "考えるヒント：自分の言葉の背景にある理由や願いにも目を向けてみましょう。";
}

function showHistory() {
  const records = getRecords();
  $("history").innerHTML = "";

  if (records.length === 0) {
    $("history").textContent = "まだ記録がありません。";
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

    if (record.summary) {
      const learning = document.createElement("p");
      learning.textContent = "学び：" + record.summary;
      article.appendChild(learning);
    }

    $("history").appendChild(article);
  });
}

function showQuestion(value = "") {
  currentQuestion = selectQuestion(value);

  $("question").textContent = currentQuestion;
  $("progress").textContent = (step + 1) + " / 5";

  $("next").textContent = step === 4
    ? "対話を保存する"
    : "次へ進む";
}

function startMode(selectedMode) {
  mode = selectedMode;
  step = 0;
  dialogue = [];
  lastAction = "";

  $("menu").hidden = true;
  $("result").hidden = true;
  $("dialogue").hidden = false;

  $("modeTitle").textContent = modes[mode].title;
  $("lesson").textContent = modes[mode].lesson;
  $("answer").value = "";
  $("message").textContent = "";
  $("feedback").textContent = "";
  $("status").textContent = "";

  showQuestion();
}

function returnMenu() {
  $("dialogue").hidden = true;
  $("result").hidden = true;
  $("menu").hidden = false;
  $("answer").value = "";
  $("message").textContent = "";
}

document.querySelectorAll("[data-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    startMode(button.dataset.mode);
  });
});

$("back").addEventListener("click", () => {
  if (dialogue.length > 0 || $("answer").value.trim()) {
    if (!confirm("途中の回答は保存されません。戻りますか？")) {
      return;
    }
  }

  returnMenu();
});

$("finish").addEventListener("click", returnMenu);

$("next").addEventListener("click", () => {
  const value = $("answer").value.trim();

  if (!value) {
    $("message").textContent = "まずは言葉にしてみましょう。";
    return;
  }

  if (step === 4) {
    const text = dialogue.concat(
      currentQuestion + "\n" + value
    ).join("\n\n");

    const records = getRecords();

    records.unshift({
      date: new Date().toLocaleString("ja-JP"),
      mode: modes[mode].title,
      text: text,
      summary: modes[mode].summary,
      action: value
    });

    try {
      localStorage.setItem(
        "lifeDialogueHistory",
        JSON.stringify(records)
      );
    } catch {
      $("message").textContent = "保存できませんでした。";
      return;
    }

    lastAction = value;

    $("answer").value = "";
    $("dialogue").hidden = true;
    $("result").hidden = false;

    $("summary").textContent = modes[mode].summary;
    $("action").textContent =
      "今回の回答：" + lastAction +
      "。実践できる小さな行動を一つ選びましょう。";

    $("status").textContent = "対話を保存しました。";

    showHistory();
    return;
  }

  dialogue.push(currentQuestion + "\n" + value);

  $("feedback").textContent = createFeedback(value);
  $("answer").value = "";
  $("message").textContent = "";

  step++;
  showQuestion(value);
});

showHistory();　// LIFE DIALOGUE Ver.6

const practiceScenarios = {
  listening: {
    title: "傾聴・共感",
    lesson: "相手の話を受け止め、理解することから始めましょう。",
    questions: [
      "相手が「最近、疲れているんだ」と話しました。どう返しますか？",
      "相手の気持ちを理解するために、何を質問しますか？",
      "相手が「誰にも相談できなくて」と話しました。どう返しますか？",
      "アドバイスを求められていない場合、どう接しますか？",
      "今回の学びを日常でどう活かしますか？"
    ],
    summary: "相手の話を遮らず、気持ちを受け止めることを意識しましょう。"
  },

  interest: {
    title: "興味付け・質問力",
    lesson: "相手の関心や価値観を理解することから対話を広げましょう。",
    questions: [
      "相手が「毎日同じことの繰り返しだ」と話しました。どう返しますか？",
      "相手が本当にやりたいことを知るには、何を質問しますか？",
      "自分の活動を押し付けずに伝えるには、どう話しますか？",
      "相手が興味を示したら、どんな質問をしますか？",
      "相手の意思を尊重するために何を意識しますか？"
    ],
    summary: "興味付けは説得ではなく、相互理解のきっかけをつくることです。"
  },

  love: {
    title: "恋愛・信頼関係",
    lesson: "お互いの気持ちと価値観を尊重しましょう。",
    questions: [
      "相手が「最近、忙しくて余裕がない」と話しました。どう返しますか？",
      "相手が安心して話せるように、何を質問しますか？",
      "相手の価値観を知るために、どんな会話をしますか？",
      "自分と相手の意見が違ったとき、どう伝えますか？",
      "信頼関係を育てるために何を実践しますか？"
    ],
    summary: "相手を変えようとするのではなく、お互いを理解することを大切にしましょう。"
  },

  work: {
    title: "仕事・問題解決",
    lesson: "問題の背景を理解し、相手と一緒に解決方法を考えましょう。",
    questions: [
      "同僚が「仕事がうまく進まない」と相談してきました。どう返しますか？",
      "問題の背景を知るために、何を質問しますか？",
      "事実と自分の解釈をどう区別しますか？",
      "相手と一緒に解決策を考えるには、どう話しますか？",
      "次の具体的な行動をどう決めますか？"
    ],
    summary: "解決策を押し付けず、問題の共有と協働を意識しましょう。"
  },

  daily: {
    title: "日常会話",
    lesson: "相手への関心と自然な自己開示を組み合わせましょう。",
    questions: [
      "相手が「今日は休みだった」と話しました。どう返しますか？",
      "会話を自然に広げる質問を考えてください。",
      "自分の経験を交えて、どう返しますか？",
      "相手の話から価値観を知るには、何を質問しますか？",
      "次の会話で何を意識しますか？"
    ],
    summary: "質問と自己開示のバランスを取り、自然な会話を楽しみましょう。"
  }
};

const practiceMenu = document.createElement("div");

const practiceHeading = document.createElement("h2");
practiceHeading.textContent = "実践会話トレーニング";
practiceMenu.appendChild(practiceHeading);

Object.entries(practiceScenarios).forEach(([key, scenario]) => {
  const modeKey = "practice_" + key;

  modes[modeKey] = scenario;

  const button = document.createElement("button");
  button.textContent = scenario.title;

  button.addEventListener("click", () => {
    startMode(modeKey);
  });

  practiceMenu.appendChild(button);
});

$("menu").appendChild(practiceMenu);

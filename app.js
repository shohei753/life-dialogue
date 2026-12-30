const app = document.getElementById("app");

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

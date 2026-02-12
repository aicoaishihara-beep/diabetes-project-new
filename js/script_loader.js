// ✅ script_loader.js (音声プレイヤー＋選択ボタン強調＋副言語視認性改良版)

// -------------------------------
//  グローバル変数
// -------------------------------
let mainLang = "ja"; // 主言語（初期値：日本語）
let subLang = "en";  // 副言語（初期値：英語）

// -------------------------------
//  ページ読み込み後の初期化
// -------------------------------
document.addEventListener("DOMContentLoaded", () => {
  console.log("✅ script_loader.js has been loaded!");

  // 各セクションボタンにクリックイベントを設定
  document.querySelectorAll(".section-button").forEach(button => {
    button.addEventListener("click", async () => {
      // ✅ アクティブ表示処理
      document.querySelectorAll(".section-button").forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      const file = button.dataset.file;
      await loadSection(file);
      updateLanguageDisplay();
    });
  });

  // 主言語ボタン
  document.querySelectorAll(".main-lang").forEach(btn => {
    btn.addEventListener("click", () => {
      mainLang = btn.dataset.lang;

      // ✅ アクティブ状態更新
      document.querySelectorAll(".main-lang").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      console.log("🎌 Main language set to:", mainLang);
      updateLanguageDisplay();
    });
  });

  // 副言語ボタン
  document.querySelectorAll(".sub-lang").forEach(btn => {
    btn.addEventListener("click", () => {
      subLang = btn.dataset.lang;

      // ✅ アクティブ状態更新
      document.querySelectorAll(".sub-lang").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      console.log("💬 Sub language set to:", subLang);
      updateLanguageDisplay();
    });
  });
});

// -------------------------------
//  セクションHTMLを読み込む
// -------------------------------
async function loadSection(file) {
  const container = document.getElementById("section-container");
  try {
    const response = await fetch(`sections/${file}`);
    if (!response.ok) throw new Error("HTTP error");
    const html = await response.text();
    container.innerHTML = html;
  } catch (error) {
    console.error("❌ Error loading section:", error);
    container.innerHTML = "<p>読み込みエラーが発生しました。</p>";
  }
}

// -------------------------------
//  言語表示を更新する関数
// -------------------------------
function updateLanguageDisplay() {
  const allBubbles = document.querySelectorAll(".bubble");

  allBubbles.forEach(bubble => {
    const ja = bubble.querySelector(".ja");
    const romaji = bubble.querySelector(".romaji");
    const en = bubble.querySelector(".en");
    const zh = bubble.querySelector(".zh");

    // すべて非表示
    [ja, romaji, en, zh].forEach(p => {
      if (p) {
        p.style.display = "none";
        p.classList.remove("sub-visible"); // 🔹副言語クラスを初期化
      }
    });

    // 主言語を表示
    if (mainLang === "ja") {
      if (ja) {
        ja.style.display = "block";
        ja.style.fontWeight = "bold";
        ja.style.fontSize = "1.1rem";
      }
      if (romaji) {
        romaji.style.display = "block";
        romaji.style.fontSize = "1.0rem";
        romaji.style.color = "#666";
      }
    } else if (mainLang === "en") {
      if (en) {
        en.style.display = "block";
        en.style.fontWeight = "bold";
        en.style.fontSize = "1.1rem";
      }
    } else if (mainLang === "zh") {
      if (zh) {
        zh.style.display = "block";
        zh.style.fontWeight = "bold";
        zh.style.fontSize = "1.1rem";
      }
    }

    // 副言語を表示（色をCSSクラスで統一管理）
    if (subLang !== "none" && subLang !== mainLang) {
      const subTarget = bubble.querySelector("." + subLang);
      if (subTarget) {
        subTarget.style.display = "block";
        subTarget.classList.add("sub-visible"); // ✅副言語用クラスを付与
      }
    }
  });

  // 音声プレイヤーを追加
  attachAudioPlayers(mainLang);
}

// -------------------------------
//  音声プレイヤー生成関数
// -------------------------------
function attachAudioPlayers(langCode) {
  const bubbles = document.querySelectorAll(".bubble");
  bubbles.forEach(bubble => {
    const audioId = bubble.dataset.audio;
    if (!audioId) return;

    // 古いプレイヤー削除
    const oldPlayer = bubble.querySelector(".audio-player");
    if (oldPlayer) oldPlayer.remove();

    // audioタグ生成
    const audioPath = `audio/${langCode}/${audioId}.mp3`;
    const audio = document.createElement("audio");
    audio.src = audioPath;
    audio.className = "player";
    audio.controls = false;

    // 再生ボタン
    const playBtn = document.createElement("button");
    playBtn.textContent = "▶️";
    playBtn.className = "play-btn";
    playBtn.addEventListener("click", () => {
      audio.play();
    });

    // 速度スライダー
    const speed = document.createElement("input");
    speed.type = "range";
    speed.min = "0.5";
    speed.max = "1.5";
    speed.step = "0.1";
    speed.value = "1.0";
    speed.className = "speed-slider";
    speed.addEventListener("input", () => {
      audio.playbackRate = parseFloat(speed.value);
    });

    // プレイヤー要素まとめ
    const wrapper = document.createElement("div");
    wrapper.className = "audio-player";
    wrapper.appendChild(playBtn);
    wrapper.appendChild(speed);
    wrapper.appendChild(audio);

    bubble.appendChild(wrapper);
  });
}

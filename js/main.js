console.log("main.js を読み込みました");

// 1. 質問のキーワード配列
const hobbyWords = ["趣味", "好きなこと", "休みの日", "休日"];
const foodWords = ["食べ物", "ごはん", "料理"];
const sportsWords = ["スポーツ", "サッカー", "練習", "試合"];
const gameWords = ["ゲーム", "配信"];
const nameWords = ["名前", "誰", "何者"];
const scheduleWords = ["予定", "1週間", "日曜日"];

// 2. ルールオブジェクトの配列（10-5）
const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "ピーマンが苦手です。" },
    { words: hobbyWords, reply: "サッカーとゲームとカジノです！" },
    { words: foodWords, reply: "ベスト3はラーメン、寿司、焼肉です。" },
    { words: sportsWords, reply: "サッカーをしています。水曜と土曜は公式戦です！" },
    { words: gameWords, reply: "CS:GOやVALORANTをプレイします！" },
    { words: scheduleWords, reply: "平日は練習や配信、日曜日は友達とパーティーです。" },
    { words: nameWords, reply: "無冠の帝王、ネイマールjrです！" }
];

// 3. 状態（送った回数：11-4）
let count = 0;

// キーワードが含まれるか調べる関数
function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

// ルール配列から返事を探す関数（10-5）
function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

// 吹き出しの部品を作る
// 吹き出しの中に文を入れる
// 吹き出しに class を付ける
// 会話の箱に吹き出しを足す
// いちばん下までスクロールする（10-3・11-6）
function addMessage(text, who) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    bubble.className = "bubble " + who;
    document.getElementById("log").appendChild(bubble);
    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
}

// 質問に答えて吹き出しを積む関数（10-5）
function answer() {
    const question = document.getElementById("question").value;
    addMessage(question, "user");

    const message = findReply(question);
    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
}

// 打つたびに文字数を出す関数（11-3）
function showLength() {
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

// 会話を消して回数を0に戻す関数（11-5）
function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

// フォーム送信時の処理（11-2〜11-4）
function send(event) {
    event.preventDefault();
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

// あいさつする関数
function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent = name + "さん、来てくれてありがとう！";
}

// おすすめデータの配列（10-A）
const favorites = [
    { name: "サッカー", comment: "休日の試合や練習が一番の楽しみです。" },
    { name: "ゲーム", comment: "CS:GOやVALORANTをよくプレイします。" },
    { name: "カジノ", comment: "ポーカーの大会に出るのも好きです。" }
];

// ① 入力された言葉と、カードを入れる箱を取り出す
// ② 箱の中身を空にする
// ③ おすすめの配列から1つずつ取り出す
// ④ 名前か一言に、打った言葉が含まれていたらカードを作って足す
function showFavorites() {
    const word = document.getElementById("filter-word").value;
    const recommendBox = document.getElementById("recommend");
    recommendBox.textContent = "";

    for (const item of favorites) {
        if (item.name.includes(word) || item.comment.includes(word)) {
            const card = document.createElement("div");
            card.classList.add("card");

            const title = document.createElement("h3");
            title.textContent = item.name;

            const text = document.createElement("p");
            text.textContent = item.comment;

            card.appendChild(title);
            card.appendChild(text);
            recommendBox.appendChild(card);
        }
    }
}

// ページを開いたときに最初のカード一覧を表示する
showFavorites();

// イベントリスナーの登録（11-1〜11-A）
document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("greet-button").addEventListener("click", greet);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);
document.getElementById("filter-word").addEventListener("input", showFavorites);
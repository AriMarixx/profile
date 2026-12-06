console.log("main.js を読み込みました");


const hobbyWords = ["趣味", "好きなこと", "休みの日", "休日"];
const foodWords = ["食べ物", "ごはん", "料理"];
const sportsWords = ["スポーツ", "サッカー", "練習", "試合"];
const gameWords = ["ゲーム", "配信"];
const nameWords = ["名前", "誰", "何者"];
const scheduleWords = ["予定", "1週間", "日曜日"];

function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");
    replyBox.classList.remove("unknown");
    let message = "";

    if (hasWord(question, foodWords) && question.includes("嫌い")) {
        message = "ピーマンが苦手です。";
    } else if (hasWord(question, hobbyWords)) {
        message = "サッカーとゲームとカジノです！";
    } else if (hasWord(question, foodWords)) {
        message = "ベスト3はラーメン、寿司、焼肉です。";
    } else if (hasWord(question, sportsWords)) {
        message = "サッカーをしています。水曜と土曜は公式戦です！";
    } else if (hasWord(question, gameWords)) {
        message = "CS:GOやVALORANTをプレイします！";
    } else if (hasWord(question, scheduleWords)) {
        message = "平日は練習や配信、日曜日は友達とパーティーです。";
    } else if (hasWord(question, nameWords)) {
        message = "無冠の帝王、ネイマールjrです！";
    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }

    replyBox.textContent = message;
}
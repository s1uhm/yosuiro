const BASE = "https://s1uhm.github.io/yosuiro/api";

// 一覧
const list = await fetch(`${BASE}/spots.json`).then(r => r.json());

// 詳細(QRのURLから取り出したIDを使う)
const id = new URLSearchParams(location.search).get("id"); // 例: kw-001
const detail = await fetch(`${BASE}/spots/${id}.json`).then(r => r.json());
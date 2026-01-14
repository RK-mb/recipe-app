// const recipes = [
//   {
//     name: "親子丼",
//     genre: ["和食"],
//     ingredients: ["鶏肉", "卵", "玉ねぎ"]
//   },
//   {
//     name: "チキン南蛮",
//     genre: ["和食"],
//     ingredients: ["鶏肉", "卵"]
//   },
//   {
//     name: "オムライス",
//     genre: ["洋食"],
//     ingredients: ["卵", "玉ねぎ", "ご飯"]
//   },
//   {
//     name: "麻婆豆腐",
//     genre: ["中華"],
//     ingredients: ["豆腐", "ひき肉"]
//   }
// ];

document.getElementById("search").addEventListener("click", () => {
    const genre = document.getElementById("genre").value;
    const input = document.getElementById("ingredients").value;

    const ingredients = input
        .split("、")
        .map(i => i.trim())
        .filter(i => i);        //この行いる？

    const results = recipes
        .map(r => {
            let score = 0;

            if (genre && r.genre.includes(genre)) score += 3;

            ingredients.forEach(i => {
                if (r.ingredients.includes(i)) score += 1;
            });

            return { ...r, score };     //これ何を返してるの？
        })
        .filter(r => {
            if(genre){
                return r.score >= 3
            }else if(genre && i){
                return r.score >= 4
            }else{
                return r.score > 0
            }
        })
        .sort((a, b) => b.score - a.score);

    const ul = document.getElementById("results");
    ul.innerHTML = "";

    if (results.length == 0) {
        ul.innerHTML = "<li>該当する献立がありません</li>";
        return;
    }

    results.forEach(r => {
        const li = document.createElement("li");
        li.textContent = `${r.name} (一致度: ${r.score})`;
        ul.appendChild(li);
    });
});
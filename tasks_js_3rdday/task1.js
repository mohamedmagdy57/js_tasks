let text = prompt("Enter your text:").trim().toLowerCase();
let word = prompt("Enter the word you want to search for:").trim().toLowerCase();

let pos = text.indexOf(word);

if (pos !== -1) {
    alert(`Exists at position:` + pos);
} else {
    alert("Not found");
}

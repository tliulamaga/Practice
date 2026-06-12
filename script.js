function flipText() {
 let p1 = document.getElementById("demo");
    if (p1.innerHTML === "First") {
    p1.innerHTML = "Second"    
    } else {
        p1.innerHTML = "First";
    }
}
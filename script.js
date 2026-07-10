const button = document.getElementById("sendBtn");

button.addEventListener("click", async () => {

    const prompt = document.getElementById("prompt").value;

    const res = await fetch("http://localhost:3000/generate", {
        method: "POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            prompt: prompt
        })
    });

    const data = await res.json();

    document.getElementById("response").innerText = data.response;

});
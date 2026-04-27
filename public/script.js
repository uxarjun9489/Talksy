async function loadMessages(){

    const res = await fetch("/messages");
    const messages = await res.json();

    const chat = document.getElementById("chat");
    chat.innerHTML = "";

    messages.forEach(m => {

        const div = document.createElement("div");
        div.innerText = m.user + ": " + m.text;

        chat.appendChild(div);

    });
}

async function sendMessage(){

    const user = document.getElementById("username").value;
    const text = document.getElementById("message").value;

    await fetch("/send",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({user,text})
    });

    document.getElementById("message").value="";

    loadMessages();
}

setInterval(loadMessages,1000);
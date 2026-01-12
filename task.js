const baseURL = "https://jsonplaceholder.typicode.com/posts";
let postsDiv = document.getElementById("posts");

// --------------------- Load Posts ---------------------
document.getElementById("loadBtn").addEventListener("click", () => {
    postsDiv.innerHTML = "<p>Loading...</p>";

    fetch(baseURL)
        .then(res => res.json())
        .then(data => {
            postsDiv.innerHTML = "";
            data.slice(0, 6).forEach(post => {
                const div = document.createElement("div");
                div.innerHTML = `
                    <h3>User ID: ${post.userId}</h3>
                    <h3>Post ID: ${post.id}</h3>
                    <h4>Title:${post.title}</h4>
                    <p>Body:${post.body}</p>
                `;
                postsDiv.appendChild(div);
            });
        })
        .catch(err => console.error("Posts load error:", err));
});

// --------------------- Create New Post ---------------------
document.getElementById("postBtn")
.addEventListener("click", () => {
    fetch(baseURL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: "orange bd",
            body: "This is a new post body create for orange bd.",
           
        })
    })
    .then(res => res.json())
    .then(data => {
        const div = document.createElement("div");

        div.innerHTML = `
            <h2>ID: ${data.id}</h2>
            <h2>${data.title}</h2>
            <p>${data.body}</p>
        `;
        postsDiv.appendChild(div);
    })
    .catch(err => console.error("Post creation error:", err));
});

// --------------------- Update Post (PUT) ---------------------
document.getElementById("updateBtn")
.addEventListener("click", () => {
    fetch(`${baseURL}/1`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: 1,
            title: "Updated Title",
            body: "Updated body content",
            userId: 1
        })
    })
    .then(res => res.json())
    .then(data => {
        const firstCard = postsDiv.querySelector(".card");
        if(firstCard){
            firstCard.querySelector("h4").innerText = data.title;
            firstCard.querySelector("p").innerText = data.body;
        }
        alert(`Post Updated! New Title: ${data.title}`);
    })
    .catch(err => console.error("Update error:", err));
});

// --------------------- Patch Post ---------------------
document.getElementById("patchBtn")
.addEventListener("click", () => {
    fetch(`${baseURL}/1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Patched Title" })
    })
    .then(res => res.json())
    .then(data => {
        const firstCard = postsDiv.querySelector(".card");
        if(firstCard){
            firstCard.querySelector("h4").innerText = data.title;
        }
        alert(`Post Patched! New Title: ${data.title}`);
    })
    .catch(err => console.error("Patch error:", err));
});

// --------------------- Delete Post ---------------------
document.getElementById("deleteBtn")
.addEventListener("click", () => {
    fetch(`${baseURL}/1`, { method: "DELETE" })
        .then(() => {
            const firstCard = postsDiv.querySelector(".card");
            if(firstCard) firstCard.remove();
            alert("Post Deleted!");
        })
        .catch(err => console.error("Delete error:", err));
});

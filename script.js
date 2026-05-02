// "Banco de dados" fake
let posts = [
  {
    id: 1,
    title: "Raça: Felino Lunar",
    category: "Raça",
    author: "Tsumiki",
    content: "Uma raça ágil com conexão com a lua...",
    votes: 42,
    comments: [
      { user: "user1", text: "Muito roubado kkkkk" }
    ]
  }
];

// ELEMENTOS
const feed = document.querySelector(".feed");
const publishBtn = document.querySelector(".editor button");

// RENDERIZA POSTS
function renderPosts() {
  feed.innerHTML = "";

  posts.forEach(post => {
    const article = document.createElement("article");
    article.classList.add("post");
    article.dataset.id = post.id;

    article.innerHTML = `
      <h3>${post.title}</h3>
      <p class="author">por @${post.author}</p>

      <div class="content">${post.content}</div>

      <div class="actions">
        <button class="upvote">⬆</button>
        <span>${post.votes}</span>
        <button class="downvote">⬇</button>
      </div>

      <div class="comments">
        ${post.comments.map(c => `<p><strong>@${c.user}:</strong> ${c.text}</p>`).join("")}
      </div>

      <input class="comment-input" type="text" placeholder="Comentar...">
    `;

    // EVENTOS
    article.querySelector(".upvote").onclick = () => {
      post.votes++;
      renderPosts();
    };

    article.querySelector(".downvote").onclick = () => {
      post.votes--;
      renderPosts();
    };

    const input = article.querySelector(".comment-input");
    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter" && input.value.trim() !== "") {
        post.comments.push({
          user: "anon",
          text: input.value
        });
        renderPosts();
      }
    });

    feed.appendChild(article);
  });
}

// CRIAR NOVO POST
publishBtn.onclick = () => {
  const title = document.querySelector(".editor input").value;
  const category = document.querySelector(".editor select").value;
  const content = document.querySelector(".rich-editor").innerHTML;

  if (!title || !content) {
    alert("Preenche direito aí 😾");
    return;
  }

  const newPost = {
    id: Date.now(),
    title: `${category}: ${title}`,
    category,
    author: "anon",
    content,
    votes: 0,
    comments: []
  };

  posts.unshift(newPost);

  // limpa editor
  document.querySelector(".editor input").value = "";
  document.querySelector(".rich-editor").innerHTML = "";

  renderPosts();
};

// INIT
renderPosts();
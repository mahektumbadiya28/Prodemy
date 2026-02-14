// Create Post
const postBtn = document.getElementById("postBtn");
const postInput = document.getElementById("postInput");
const feed = document.getElementById("feed");

postBtn.addEventListener("click", () => {
  const text = postInput.value.trim();
  if (text === "") return;

  const post = document.createElement("div");
  post.classList.add("post");

  post.innerHTML = `
        <div class="post-header">
            <div class="avatar">VT</div>
            <div>
                <h4>Vedant Tuvar</h4>
                <span>Just now</span>
            </div>
        </div>
        <p>${text}</p>
        <div class="post-actions">
            <button class="like-btn"><i class="bi bi-heart"></i> <span>0</span></button>
            <button class="comment-toggle"><i class="bi bi-chat"></i> Comment</button>
        </div>
        <div class="comments">
            <input type="text" placeholder="Write a comment...">
        </div>
    `;

  feed.prepend(post);
  postInput.value = "";
});

// Like & Comment Toggle
document.addEventListener("click", function (e) {
  if (e.target.closest(".like-btn")) {
    const btn = e.target.closest(".like-btn");
    const count = btn.querySelector("span");
    let number = parseInt(count.textContent);

    if (btn.classList.contains("liked")) {
      btn.classList.remove("liked");
      count.textContent = number - 1;
    } else {
      btn.classList.add("liked");
      count.textContent = number + 1;
    }
  }

  if (e.target.closest(".comment-toggle")) {
    const post = e.target.closest(".post");
    const commentBox = post.querySelector(".comments");
    commentBox.style.display =
      commentBox.style.display === "block" ? "none" : "block";
  }
});

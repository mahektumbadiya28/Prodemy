const API_URL = "http://localhost:5001";
const feed = document.getElementById("feed");
const postBtn = document.getElementById("postBtn");
const postInput = document.getElementById("postInput");
const currentUserId = localStorage.getItem("user_id");
const currentUserName = localStorage.getItem("username");

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  if (currentUserName) {
    postInput.placeholder = `What's on your mind, ${currentUserName}?`;
  }
  loadPosts();
});

// Fetch and Render Posts
async function loadPosts() {
  try {
    const res = await fetch(`${API_URL}/community/posts`);
    const posts = await res.json();

    feed.innerHTML = ""; // Clear feed

    posts.forEach(post => {
      const postEl = document.createElement("div");
      postEl.className = "post";
      postEl.dataset.id = post._id;

      // Extract initials safely
      const initials = post.userInitials || "UU";

      // Render Comments
      const commentsHtml = (post.comments || []).map(c => `
        <div class="comment-item" style="margin-top:10px; padding:10px; background:var(--surface-light); border-radius:8px; font-size:14px;">
          <strong>${c.userName}</strong>: ${c.content}
        </div>
      `).join("");

      postEl.innerHTML = `
        <div class="post-header">
            <div class="avatar">${initials}</div>
            <div>
                <h4>${post.userName}</h4>
                <span style="font-size:12px; color:var(--text-muted)">Posted recently</span>
            </div>
        </div>
        <p style="margin:16px 0;">${post.content}</p>
        
        <div class="post-actions" style="display:flex; gap:16px; margin-bottom:16px;">
            <button class="like-btn" style="background:transparent; border:none; cursor:pointer; color:var(--text-muted);"><i class="bi bi-heart"></i> <span>${post.likes || 0}</span></button>
            <button class="comment-toggle" style="background:transparent; border:none; cursor:pointer; color:var(--text-muted);"><i class="bi bi-chat"></i> Comment (${(post.comments || []).length})</button>
        </div>

        <div class="comments" style="display:none; border-top:1px solid var(--glass-border); padding-top:16px;">
            ${commentsHtml}
            <div style="display:flex; gap:10px; margin-top:12px;">
                <input type="text" class="comment-input" placeholder="Write a comment..." style="flex:1; padding:10px; border-radius:8px; border:1px solid var(--glass-border);">
                <button class="submit-comment-btn" style="padding:10px 16px; background:var(--primary); color:white; border:none; border-radius:8px; cursor:pointer;">Reply</button>
            </div>
        </div>
      `;

      feed.appendChild(postEl);
    });
  } catch (error) {
    console.error("Error loading posts:", error);
    feed.innerHTML = "<p>Error loading feed.</p>";
  }
}

// Create New Post
postBtn.addEventListener("click", async () => {
  const text = postInput.value.trim();
  if (text === "" || !currentUserId) return;

  try {
    const res = await fetch(`${API_URL}/community/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: currentUserId, content: text })
    });

    if (res.ok) {
      postInput.value = "";
      loadPosts(); // Reload feed
    }
  } catch (error) {
    console.error("Error creating post:", error);
  }
});

// Handle Interactions & Comments (Event Delegation)
document.addEventListener("click", async function (e) {
  // Toggle Comments
  if (e.target.closest(".comment-toggle")) {
    const postEl = e.target.closest(".post");
    const commentBox = postEl.querySelector(".comments");
    commentBox.style.display = commentBox.style.display === "block" ? "none" : "block";
  }

  // Submit Comment
  if (e.target.closest(".submit-comment-btn")) {
    if (!currentUserId) {
      alert("Please login to comment.");
      return;
    }

    const postEl = e.target.closest(".post");
    const postId = postEl.dataset.id;
    const inputEl = postEl.querySelector(".comment-input");
    const text = inputEl.value.trim();

    if (text === "") return;

    try {
      const res = await fetch(`${API_URL}/community/posts/${postId}/comment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: currentUserId, content: text })
      });

      if (res.ok) {
        loadPosts(); // Reload feed to show new comment
      }
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  }
});

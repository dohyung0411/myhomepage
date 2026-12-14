const commentList = document.getElementById('commentList');
const commentStatus = document.getElementById('comment-status');
const commentKey = 'dohyeong-comments';

function showCommentCount() {
  const count = commentList.children.length;
  commentStatus.textContent = count ? `댓글 ${count}개 · 댓글을 누르면 삭제됩니다.` : '아직 등록된 댓글이 없습니다.';
}

function saveComments() {
  const comments = Array.from(commentList.querySelectorAll('.comment-text'), (item) => item.textContent);
  showCommentCount();
  if (!saveSetting(commentKey, JSON.stringify(comments))) {
    commentStatus.textContent += ' 이 브라우저에서는 새로 열면 댓글이 초기화됩니다.';
  }
}

function appendComment(text) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  const message = document.createElement('span');
  message.className = 'comment-text';
  message.textContent = text;
  const label = document.createElement('span');
  label.textContent = '삭제';
  button.type = 'button';
  button.appendChild(message);
  button.appendChild(label);
  item.appendChild(button);
  item.onclick = function () {
    this.parentElement.removeChild(this);
    saveComments();
  };
  commentList.appendChild(item);
}

function askComment() {
  const text = window.prompt('댓글을 입력해 주세요. 최대 200자까지 입력할 수 있습니다.');
  if (text === null) return;
  if (!text.trim()) {
    commentStatus.textContent = '댓글 내용을 입력해 주세요.';
    return;
  }
  if (text.trim().length > 200) {
    commentStatus.textContent = '댓글은 200자 이내로 입력해 주세요.';
    return;
  }
  appendComment(text.trim());
  saveComments();
}

let savedComments;
try {
  savedComments = JSON.parse(readSetting(commentKey) || '[]');
} catch {
  savedComments = [];
}
if (Array.isArray(savedComments)) {
  savedComments.filter((text) => typeof text === 'string').forEach(appendComment);
}
showCommentCount();
document.getElementById('add-comment').onclick = askComment;
window.addEventListener('load', askComment, { once: true });

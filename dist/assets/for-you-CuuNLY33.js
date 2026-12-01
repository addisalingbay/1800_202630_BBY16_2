const f="modulepreload",h=function(i){return"/"+i},d={},v=function(m,o,y){let l=Promise.resolve();if(o&&o.length>0){let b=function(e){return Promise.all(e.map(s=>Promise.resolve(s).then(a=>({status:"fulfilled",value:a}),a=>({status:"rejected",reason:a}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),t=r?.nonce||r?.getAttribute("nonce");l=b(o.map(e=>{if(e=h(e),e in d)return;d[e]=!0;const s=e.endsWith(".css"),a=s?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${e}"]${a}`))return;const n=document.createElement("link");if(n.rel=s?"stylesheet":f,s||(n.as="script"),n.crossOrigin="",n.href=e,t&&n.setAttribute("nonce",t),document.head.appendChild(n),s)return new Promise((p,u)=>{n.addEventListener("load",p),n.addEventListener("error",()=>u(new Error(`Unable to preload CSS for ${e}`)))})}))}function c(r){const t=new Event("vite:preloadError",{cancelable:!0});if(t.payload=r,window.dispatchEvent(t),!t.defaultPrevented)throw r}return l.then(r=>{for(const t of r||[])t.status==="rejected"&&c(t.reason);return m().catch(c)})},x=`<!DOCTYPE html>\r
<html lang="en" data-bs-theme="dark">\r
\r
<head>\r
  <meta charset="UTF-8">\r
  <meta name="viewport" content="width=device-width, initial-scale=1">\r
  <title>ScamMedia | For You</title>\r
  <link rel="icon" type="image/x-icon" href="../../images/mr_hacker.ico">\r
\r
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">\r
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">\r
  <link href="../css/for-you.css" rel="stylesheet">\r
</head>\r
\r
<body class="scam-theme">\r
\r
  <main class="container feed-width py-3" id="for-you-page">\r
    <h1 class="display-6 fw-bold mb-3" id="greeting">Hi <span id="greeting-username">there</span></h1>\r
\r
    <section id="post-feed" aria-label="For You feed"></section>\r
\r
    <div id="feed-sentinel" class="text-center py-4" aria-live="polite">\r
      <span class="visually-hidden">Loading posts...</span>\r
    </div>\r
  </main>\r
\r
  <div id="post-details" class="post-details" role="dialog" aria-modal="true" aria-label="Post details"\r
    aria-hidden="true" inert>\r
    <div class="post-details-panel feed-width mx-auto d-flex flex-column h-100 bg-body">\r
      <header class="d-flex align-items-center justify-content-between px-3 py-2 flex-shrink-0">\r
        <button type="button" id="post-details-back" class="btn btn-link text-body p-0 fs-2 lh-1"\r
          aria-label="Back to feed">\r
          <i class="bi bi-arrow-left"></i>\r
        </button>\r
\r
        <button type="button" id="post-details-bookmark" class="btn btn-link text-body p-0 fs-3 lh-1 post-action"\r
          data-bookmark-button aria-label="Save post" aria-pressed="false">\r
          <i class="bi bi-bookmark"></i>\r
        </button>\r
      </header>\r
\r
      <div id="post-details-scroll" class="post-details-scroll flex-grow-1 px-3 pb-3">\r
        <div id="post-details-post"></div>\r
\r
        <section class="mt-3" aria-labelledby="comments-heading">\r
          <h2 id="comments-heading" class="h6 text-body-secondary mb-2">\r
            Comments <span id="comments-count" class="badge text-bg-secondary rounded-pill">0</span>\r
          </h2>\r
          <div id="comments-list" class="d-flex flex-column gap-2"></div>\r
          <p id="comments-empty" class="text-body-secondary small text-center py-3 mb-0 d-none">\r
            no comments yet\r
          </p>\r
        </section>\r
      </div>\r
\r
      <footer id="comment-launch-bar"\r
        class="comment-bar comment-launch-bar flex-shrink-0 bg-body-secondary border-top px-3 py-2">\r
        <div class="d-flex align-items-center gap-2">\r
          <div class="post-avatar post-avatar-sm user-avatar" role="img" aria-label="Your profile picture"></div>\r
          <input type="text" id="comment-launch" class="form-control form-control-sm rounded-pill"\r
            placeholder="Write a comment..." aria-label="Write a comment" aria-haspopup="dialog" autocomplete="off"\r
            readonly>\r
\r
          <button type="button" class="btn btn-link text-body p-0 fs-5 lh-1 post-action" aria-label="Send comment">\r
            <i class="bi bi-send"></i>\r
          </button>\r
          <button type="button" class="btn btn-link text-body p-0 fs-5 lh-1 post-action" aria-label="Add emoji">\r
            <i class="bi bi-emoji-smile"></i>\r
          </button>\r
          <button type="button" class="btn btn-link text-body p-0 fs-5 lh-1 post-action" aria-label="Add image">\r
            <i class="bi bi-image"></i>\r
          </button>\r
        </div>\r
      </footer>\r
    </div>\r
  </div>\r
\r
  <div id="comments-overlay" class="comments-overlay" role="dialog" aria-modal="true"\r
    aria-labelledby="comments-overlay-title" aria-hidden="true" inert>\r
    <div class="comments-panel feed-width mx-auto d-flex flex-column h-100 bg-body">\r
      <header class="overlay-header flex-shrink-0 px-3 py-2">\r
        <button type="button" id="comments-back" class="btn btn-link text-body p-0 fs-2 lh-1" aria-label="Back to post">\r
          <i class="bi bi-arrow-left"></i>\r
        </button>\r
        <h2 id="comments-overlay-title" class="h5 fw-bold text-center mb-0">Comments</h2>\r
        <span aria-hidden="true"></span>\r
      </header>\r
\r
      <div id="comments-overlay-scroll" class="comments-overlay-scroll flex-grow-1 px-3 pb-3">\r
        <div id="comments-overlay-list" class="d-flex flex-column gap-2"></div>\r
        <p id="comments-overlay-empty" class="text-body-secondary small text-center py-5 mb-0 d-none">\r
          no comments yet\r
        </p>\r
      </div>\r
\r
      <footer class="comment-bar flex-shrink-0 bg-body-secondary border-top px-3 py-2">\r
        <div class="d-flex align-items-end gap-2">\r
          <div class="post-avatar post-avatar-sm user-avatar mb-1" role="img" aria-label="Your profile picture"></div>\r
          <textarea id="comment-textarea" class="form-control form-control-sm comment-textarea" rows="1"\r
            placeholder="Write a comment..." aria-label="Write a comment" maxlength="1000"\r
            autocomplete="off"></textarea>\r
\r
          <button type="button" id="comment-send" class="btn btn-link text-body p-0 fs-5 lh-1 mb-1"\r
            aria-label="Send comment" disabled>\r
            <i class="bi bi-send"></i>\r
          </button>\r
          <button type="button" class="btn btn-link text-body p-0 fs-5 lh-1 mb-1 post-action" aria-label="Add emoji">\r
            <i class="bi bi-emoji-smile"></i>\r
          </button>\r
          <button type="button" class="btn btn-link text-body p-0 fs-5 lh-1 mb-1 post-action" aria-label="Add image">\r
            <i class="bi bi-image"></i>\r
          </button>\r
        </div>\r
      </footer>\r
    </div>\r
  </div>\r
\r
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"><\/script>\r
  <script type="module" src="../js/for-you.js"><\/script>\r
</body>\r
\r
</html>`;export{v as _,x as f};

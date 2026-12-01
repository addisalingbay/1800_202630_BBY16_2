import{d as O,b as $,g as j}from"./firebaseConfig-BvpW-B1M.js";const q=O($,"posts","Tags");function x(){return{keywords:"",tags:[],scam:null,date:null}}function N(t){return!!(t.keywords||t.tags.length||t.scam||t.date)}function T(t){const i=t.scamCount+t.notScamCount;return i?t.scamCount/i:0}function H(t,i){const s=i.keywords.toLowerCase().split(/\s+/).filter(Boolean),f=t.filter(l=>{if(s.length){const c=[l.title,l.description,l.username,...l.tags].join(" ").toLowerCase();if(!s.every(n=>c.includes(n)))return!1}return!(i.tags.length&&!i.tags.some(n=>l.tags.includes(n)))}),v=i.date==="oldest"?1:-1;return f.sort((l,c)=>{if(i.scam){const n=i.scam==="most"?-1:1,u=T(l)-T(c);if(u)return n*u;const m=l.scamCount-c.scamCount;if(m)return n*m}return v*(l.createdAt-c.createdAt)}),f}function P(){return`
    <div id="filters-overlay" class="filters-overlay" role="dialog" aria-modal="true"
      aria-labelledby="filters-title" aria-hidden="true" inert>
      <div class="filters-panel card bg-body-tertiary border-0 rounded-3 overflow-hidden">
        <header class="filters-header bg-body-secondary px-3 py-2">
          <span aria-hidden="true"></span>
          <h2 id="filters-title" class="h4 fw-bold text-center mb-0">Filter</h2>
          <button type="button" id="filters-close" class="btn btn-link text-body p-0 fs-3 lh-1 ms-auto"
            aria-label="Close filters"><i class="bi bi-x-lg"></i></button>
        </header>

        <form id="filters-form" class="p-3" novalidate>
          <label for="filters-keywords" class="form-label small fw-bold mb-1">Keywords:</label>
          <input type="text" id="filters-keywords" class="form-control mb-3" maxlength="100"
            placeholder="Search title, description, user..." autocomplete="off">

          <div id="filters-tags-label" class="small fw-bold mb-1">Tags:</div>
          <div class="filters-tag-bar form-control d-flex align-items-center gap-2 mb-2"
            role="group" aria-labelledby="filters-tags-label">
            <button type="button" id="filters-add-tag" class="btn btn-sm btn-outline-secondary rounded-circle filters-add-tag"
              aria-label="Add tags" aria-expanded="false" aria-controls="filters-tag-picker">
              <i class="bi bi-plus-lg"></i>
            </button>
            <div id="filters-selected-tags" class="d-flex flex-wrap gap-1"></div>
          </div>

          <div id="filters-tag-picker" class="p-2 bg-body-secondary rounded-3 mb-3 d-none">
            <div id="filters-available-tags" class="d-flex flex-wrap gap-1"></div>
            <div id="filters-tag-status" class="form-text mt-0"></div>
          </div>

          <div class="filters-group bg-body-secondary rounded-3 px-3 py-2 mb-3" role="radiogroup" aria-labelledby="filters-scam-label">
            <span id="filters-scam-label" class="fw-bold">Scam rating:</span>
            <div class="form-check form-check-reverse m-0">
              <input class="form-check-input" type="radio" name="filters-scam" id="filters-scam-most" value="most">
              <label class="form-check-label small" for="filters-scam-most">Most Likely</label>
            </div>
            <div class="form-check form-check-reverse m-0">
              <input class="form-check-input" type="radio" name="filters-scam" id="filters-scam-least" value="least">
              <label class="form-check-label small" for="filters-scam-least">Least Likely</label>
            </div>
          </div>

          <div class="filters-group bg-body-secondary rounded-3 px-3 py-2 mb-3" role="radiogroup" aria-labelledby="filters-date-label">
            <span id="filters-date-label" class="fw-bold">Date:</span>
            <div class="form-check form-check-reverse m-0">
              <input class="form-check-input" type="radio" name="filters-date" id="filters-date-latest" value="latest">
              <label class="form-check-label small" for="filters-date-latest">Latest</label>
            </div>
            <div class="form-check form-check-reverse m-0">
              <input class="form-check-input" type="radio" name="filters-date" id="filters-date-oldest" value="oldest">
              <label class="form-check-label small" for="filters-date-oldest">Oldest</label>
            </div>
          </div>

          <div class="d-flex gap-3">
            <button type="button" id="filters-clear" class="btn btn-outline-secondary fw-bold rounded-3 flex-fill">Clear All</button>
            <button type="submit" id="filters-apply" class="btn btn-primary fw-bold rounded-3 flex-fill">Apply</button>
          </div>
        </form>
      </div>
    </div>`}function M(t,i){document.body.insertAdjacentHTML("beforeend",P());const s=document.getElementById("filters-overlay"),f=document.getElementById("filters-form"),v=document.getElementById("filters-close"),l=document.getElementById("filters-keywords"),c=document.getElementById("filters-clear"),n=document.getElementById("filters-add-tag"),u=document.getElementById("filters-tag-picker"),m=document.getElementById("filters-available-tags"),w=document.getElementById("filters-selected-tags"),b=document.getElementById("filters-tag-status");let g=x(),o=[],p=[],h=!1;function E(e,d){const r=document.createElement("button");if(r.type="button",r.className=`badge rounded-pill fw-normal ${d?"text-bg-secondary border-0":"filters-tag-available"}`,r.textContent=e,d){const a=document.createElement("i");a.className="bi bi-x ms-1",a.setAttribute("aria-hidden","true"),r.append(a)}return r.setAttribute("aria-label",d?`Remove tag ${e}`:`Add tag ${e}`),r.addEventListener("click",()=>{d?o=o.filter(a=>a!==e):o.includes(e)||o.push(e),k()}),r}function k(){m.replaceChildren(),w.replaceChildren(),p.filter(e=>!o.includes(e)).forEach(e=>m.append(E(e,!1))),o.forEach(e=>w.append(E(e,!0))),h&&(p.length?o.length>=p.length?b.textContent="All tags selected.":b.textContent="":b.textContent="No tags available yet.")}async function I(){if(!h){b.textContent="Loading tags...";try{const e=await j(q),d=e.exists()?e.data():{},r=Object.keys(d).sort((a,D)=>a.localeCompare(D,void 0,{numeric:!0})).map(a=>d[a]).filter(a=>typeof a=="string"&&a.trim()).map(a=>a.trim());p=[...new Set(r)],h=!0}catch(e){console.error("Could not load tags:",e),b.textContent="Could not load tags. Close and reopen the tag list to try again.";return}k()}}function L(e){u.classList.toggle("d-none",!e),n.setAttribute("aria-expanded",String(e)),e&&I()}n.addEventListener("click",()=>{L(u.classList.contains("d-none"))});function C(e,d){f.querySelectorAll(`input[name="${e}"]`).forEach(r=>{r.checked=r.value===d})}function A(e){l.value=e.keywords,o=[...e.tags],C("filters-scam",e.scam),C("filters-date",e.date),L(!1),k()}function S(){return{keywords:l.value.trim(),tags:[...o],scam:f.querySelector('input[name="filters-scam"]:checked')?.value??null,date:f.querySelector('input[name="filters-date"]:checked')?.value??null}}function F(){A(g),s.inert=!1,s.setAttribute("aria-hidden","false"),s.classList.add("is-open"),l.focus({preventScroll:!0})}function y(){s.classList.remove("is-open"),s.setAttribute("aria-hidden","true"),s.inert=!0,t.focus({preventScroll:!0})}function B(e){g=e,t.classList.toggle("has-filters",N(g)),y(),i(g)}t.addEventListener("click",F),v.addEventListener("click",y),s.addEventListener("click",e=>{e.target===s&&y()}),document.addEventListener("keydown",e=>{e.key==="Escape"&&s.classList.contains("is-open")&&y()}),f.addEventListener("submit",e=>{e.preventDefault(),B(S())}),c.addEventListener("click",()=>{A(x()),B(x())})}export{x as d,H as f,M as i};

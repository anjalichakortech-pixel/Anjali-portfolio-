    // ---------- DATA ----------
    const ROLES = ['Engineering Student', 'AI Enthusiast', 'Video Editor', 'Graphic Designer'];
    const MARQUEE = ['AI Video Creation','Engineering Student','Creative Direction','Intrography','UniBridge','AAKSHA','Visual Storytelling','Startup Exploration','Python & C','Graphic Design'];

    const ABOUT_PILLARS = [
      { index:'01', title:'Artificial Intelligence', desc:'Exploring generative AI workflows, creative tooling, and practical AI-first product concepts.' },
      { index:'02', title:'Visual Storytelling', desc:'Combining video editing, AI video creation, and graphic design into crisp digital narratives.' },
      { index:'03', title:'Foundations & Code', desc:'Building strong engineering fundamentals with HTML, CSS, C programming, and Python.' },
      { index:'04', title:'Startup Mindset', desc:'Curious about entrepreneurship, product thinking, and solving meaningful real-world problems.' },
    ];

    const SKILL_CATS = ['All','AI & Media','Engineering','Design & Growth'];
    const SKILLS = [
      { name:'AI Video Creation', cat:'AI & Media', grad:'from-violet-500 to-fuchsia-500', desc:'Concept-driven visuals, reels, and cinematic storytelling using modern AI video pipelines.' },
      { name:'Video Editing', cat:'AI & Media', grad:'from-purple-500 to-blue-500', desc:'Pacing, transitions, sound syncing, color polish, and engaging narrative cuts.' },
      { name:'Graphic Design', cat:'Design & Growth', grad:'from-cyan-400 to-blue-500', desc:'Clean typography, social visuals, posters, brand aesthetics, and modern compositions.' },
      { name:'HTML', cat:'Engineering', grad:'from-blue-500 to-cyan-400', desc:'Semantic document architecture and accessible web foundations for responsive interfaces.' },
      { name:'CSS', cat:'Engineering', grad:'from-indigo-400 to-cyan-400', desc:'Responsive grids, glassmorphic aesthetics, fluid typography, and smooth interface styling.' },
      { name:'C Programming', cat:'Engineering', grad:'from-violet-400 to-indigo-500', desc:'Core programming logic, problem solving, memory concepts, and algorithmic thinking.' },
      { name:'Python Fundamentals', cat:'Engineering', grad:'from-cyan-500 to-violet-500', desc:'Essential scripting, syntax, data structures, and readiness for AI experimentation.' },
      { name:'AI Tools', cat:'AI & Media', grad:'from-fuchsia-500 to-cyan-400', desc:'Prompt engineering, rapid ideation, workflow automation, and creative AI experimentation.' },
      { name:'Digital Marketing', cat:'Design & Growth', grad:'from-blue-400 to-violet-500', desc:'Audience psychology, visual positioning, hooks, and digital reach strategies.' },
      { name:'Content Creation', cat:'Design & Growth', grad:'from-purple-400 to-cyan-400', desc:'Crafting educational, inspiring, and creative digital content for modern audiences.' },
    ];

    const ARTWORKS = {
      intrography: `<div class="relative h-full w-full overflow-hidden bg-[#0a0820]"><div class="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(139,92,246,.45),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(6,182,212,.35),transparent_55%)]"></div><svg viewBox="0 0 400 260" class="h-full w-full" fill="none"><path d="M40 30 L130 85 L270 85 L360 30 M40 230 L130 175 L270 175 L360 230" stroke="#a78bfa" stroke-opacity=".55" stroke-width="1"/><rect x="130" y="85" width="140" height="90" stroke="#22d3ee" stroke-opacity=".65" fill="rgba(139,92,246,.1)"/><rect x="40" y="30" width="320" height="200" stroke="rgba(255,255,255,.14)"/><rect x="156" y="138" width="88" height="26" rx="8" fill="rgba(167,139,250,.22)" stroke="#c4b5fd"/><circle cx="292" cy="112" r="14" fill="rgba(34,211,238,.22)" stroke="#67e8f9"/><path d="M292 126 V178" stroke="rgba(255,255,255,.35)"/></svg></div>`,
      unibridge: `<div class="relative h-full w-full overflow-hidden bg-[#061024]"><div class="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(59,130,246,.45),transparent_55%),radial-gradient(circle_at_25%_80%,rgba(6,182,212,.35),transparent_55%)]"></div><svg viewBox="0 0 400 260" class="h-full w-full" fill="none"><path d="M55 180 Q200 45 345 180" stroke="#38bdf8" stroke-width="2.2"/><path d="M85 180 Q200 88 315 180" stroke="#a5b4fc" stroke-opacity=".5" stroke-dasharray="4 4"/><line x1="40" y1="180" x2="360" y2="180" stroke="rgba(255,255,255,.22)"/><circle cx="55" cy="180" r="7" fill="#818cf8"/><circle cx="125" cy="126" r="6" fill="#818cf8"/><circle cx="200" cy="112" r="11" fill="#22d3ee"/><circle cx="275" cy="126" r="6" fill="#818cf8"/><circle cx="345" cy="180" r="7" fill="#22d3ee"/><line x1="200" y1="112" x2="200" y2="180" stroke="#22d3ee" stroke-opacity=".5"/></svg></div>`,
      aaksha: `<div class="relative h-full w-full overflow-hidden bg-[#061321]"><div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,.38),transparent_55%),radial-gradient(circle_at_20%_20%,rgba(124,58,237,.32),transparent_50%)]"></div><svg viewBox="0 0 400 260" class="h-full w-full" fill="none"><line x1="133" y1="25" x2="133" y2="235" stroke="rgba(255,255,255,.1)" stroke-dasharray="3 5"/><line x1="266" y1="25" x2="266" y2="235" stroke="rgba(255,255,255,.1)" stroke-dasharray="3 5"/><path d="M55 58V38H75 M345 58V38H325" stroke="#22d3ee" stroke-width="2"/><path d="M55 202V222H75 M345 202V222H325" stroke="#a78bfa" stroke-width="2"/><circle cx="200" cy="130" r="68" stroke="rgba(103,232,249,.55)" stroke-width="1.5"/><circle cx="200" cy="130" r="50" stroke="rgba(167,139,250,.45)" stroke-dasharray="8 6"/><circle cx="200" cy="130" r="28" fill="rgba(34,211,238,.16)" stroke="#22d3ee" stroke-width="1.5"/><circle cx="200" cy="130" r="9" fill="#e0f2fe"/></svg></div>`,
      creative: `<div class="relative h-full w-full overflow-hidden bg-[#120721]"><div class="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(232,121,249,.34),transparent_52%),radial-gradient(circle_at_75%_70%,rgba(59,130,246,.36),transparent_55%)]"></div><svg viewBox="0 0 400 260" class="h-full w-full" fill="none"><rect x="64" y="42" width="220" height="132" rx="14" stroke="rgba(232,121,249,.45)" fill="rgba(139,92,246,.1)"/><rect x="112" y="64" width="224" height="132" rx="14" stroke="rgba(34,211,238,.45)" fill="rgba(15,23,42,.55)"/><circle cx="224" cy="130" r="24" fill="rgba(255,255,255,.08)" stroke="#a78bfa" stroke-width="2"/><path d="M218 119 L236 130 L218 141 Z" fill="#f8fafc"/></svg></div>`
    };

    const PROJECT_CATS = ['All','AI Products','Web Platforms','Creative Media'];
    const PROJECTS = [
      { id:'intrography', index:'01', title:'Intrography', subtitle:'AI Interior Design', cat:'AI Products', tagline:'Reimagining interior spaces through generative AI concepts and visual harmony.', desc:'An AI-powered interior design concept that helps envision room transformations, lighting moods, and cohesive spatial aesthetics from simple visual prompts and ideas.', highlights:['Concept visualization for modern living and workspace interiors','Prompt-driven mood, texture, and palette exploration','Focus on accessible design inspiration for everyday spaces','Bridging spatial creativity with generative AI workflows'], skills:['AI Tools','Graphic Design','Content Creation','HTML / CSS'], placeholder:'/images/projects/intrography.png', theme:'intrography' },
      { id:'unibridge', index:'02', title:'UniBridge', subtitle:'Student Opportunity Platform', cat:'Web Platforms', tagline:'Connecting students with meaningful learning paths, projects, and growth opportunities.', desc:'A student-focused platform concept designed to bridge the gap between learners and opportunities—bringing together collaboration, discovery, and skill-building resources in one clean hub.', highlights:['Centralized discovery hub tailored for college students','Structured layout focused on clarity and accessibility','Supports project collaboration and continuous learning','Designed with an entrepreneurial, community-first vision'], skills:['HTML','CSS','Graphic Design','AI Tools'], placeholder:'/images/projects/unibridge.png', theme:'unibridge' },
      { id:'aaksha', index:'03', title:'AAKSHA', subtitle:'AI Photography Coach', cat:'AI Products', tagline:'Guiding creators toward sharper framing, balanced lighting, and visual storytelling.', desc:'An AI photography coaching concept aimed at helping aspiring photographers and creators elevate composition, lighting sense, and creative framing through intelligent visual feedback.', highlights:['Composition & framing guidance inspired by design principles','Lighting and mood awareness for mobile and camera creators','Interactive learning-oriented coaching flow','Merges visual aesthetics with accessible AI assistance'], skills:['AI Tools','Python Fundamentals','Graphic Design','Content Creation'], placeholder:'/images/projects/aaksha.png', theme:'aaksha' },
      { id:'ai-creative-content', index:'04', title:'AI Creative Content', subtitle:'Video, Visuals & Digital Storytelling', cat:'Creative Media', tagline:'Crafting futuristic visuals, AI-assisted videos, and engaging digital media experiments.', desc:'An ongoing creative showcase exploring AI video creation, kinetic editing, graphic design compositions, and digital marketing storytelling crafted for modern social platforms.', highlights:['AI-assisted short-form video concepts and visual experiments','Dynamic pacing, transitions, and aesthetic sound design','Cohesive graphic design systems and digital poster work','Iterative experimentation with emerging creative AI tools'], skills:['AI Video Creation','Video Editing','Graphic Design','Digital Marketing'], placeholder:'/images/projects/ai-content.png', theme:'creative' },
    ];

    const EXPERIENCE = [
      { idx:'01', tag:'Entrepreneurship & Exposure', title:'IIT Bombay E-Summit 2026 Visit', desc:'Visited IIT Bombay E-Summit 2026 to immerse in India’s startup energy, observe founders and innovators, and explore how bold ideas translate into real-world ventures.', grad:'from-violet-500 to-blue-500' },
      { idx:'02', tag:'Ecosystem Curiosity', title:'Technology & Startup Exploration', desc:'Actively studying emerging AI products, creator workflows, and early-stage startup journeys to understand how technology and design combine to create lasting value.', grad:'from-blue-500 to-cyan-400' },
      { idx:'03', tag:'Hands-On Building', title:'Creative & Technical Project Development', desc:'Conceptualizing and crafting interdisciplinary projects—including Intrography, UniBridge, AAKSHA, and AI Creative Content—by merging visual design with foundational engineering.', grad:'from-cyan-400 to-purple-500' },
      { idx:'04', tag:'First-Year Journey', title:'Continuous Learning & Skill Building', desc:'Consistently expanding capabilities across HTML, CSS, C programming, Python fundamentals, AI tools, video editing, graphic design, and digital marketing.', grad:'from-purple-500 to-fuchsia-400' },
    ];

    const VISION = [
      { idx:'01', title:'Become an AI Professional', desc:'Deepen technical mastery in AI fundamentals, applied tools, and intelligent software systems that amplify human creativity.' },
      { idx:'02', title:'Build Innovative Digital Products', desc:'Turn thoughtful concepts into polished, visually memorable digital experiences that feel intuitive and genuinely useful.' },
      { idx:'03', title:'Explore Startups & Entrepreneurship', desc:'Stay close to the builder ecosystem—learning from real problems, iterating quickly, and creating scalable ventures.' },
      { idx:'04', title:'Create Meaningful Tech Solutions', desc:'Design technology with clarity, empathy, and purpose so innovation makes everyday life smarter and more inspiring.' },
    ];

    const GALLERY_CATS = ['All','Personal','IIT Bombay E-Summit','Certificates','Projects'];
    const GALLERY = [
      { id:'portrait-main', title:'Anjali Chakor — Studio Portrait', cat:'Personal', caption:'Official professional portrait of Anjali Chakor. Original photograph preserved without alteration.', img:'images/anjali-portrait.jpg', featured:true },
      { id:'esummit-1', title:'IIT Bombay E-Summit 2026 — Campus Moment', cat:'IIT Bombay E-Summit', caption:'Placeholder slot ready for your IIT Bombay E-Summit 2026 campus photograph.', hint:'images/gallery/esummit-campus.jpg', accent:'from-violet-600/35 via-indigo-900/40 to-cyan-600/25' },
      { id:'intro-shot', title:'Intrography — AI Interior Concept', cat:'Projects', caption:'Placeholder slot for Intrography interface previews or generated room visuals.', hint:'images/gallery/intrography-preview.jpg', accent:'from-purple-600/35 via-slate-900/50 to-blue-600/25' },
      { id:'cert-1', title:'Certificate Showcase — Slot 01', cat:'Certificates', caption:'Placeholder slot ready for your verified workshop, course, or event certificate.', hint:'images/gallery/certificate-01.jpg', accent:'from-cyan-500/30 via-blue-900/45 to-violet-600/25' },
      { id:'uni-shot', title:'UniBridge — Platform Preview', cat:'Projects', caption:'Placeholder slot for UniBridge UI screens and student platform snapshots.', hint:'images/gallery/unibridge-preview.jpg', accent:'from-blue-600/35 via-slate-900/50 to-cyan-500/30' },
      { id:'esummit-2', title:'IIT Bombay E-Summit 2026 — Event Highlight', cat:'IIT Bombay E-Summit', caption:'Placeholder slot ready for your speaker session or E-Summit event photo.', hint:'images/gallery/esummit-highlight.jpg', accent:'from-indigo-600/35 via-violet-900/40 to-fuchsia-500/20' },
      { id:'aaksha-shot', title:'AAKSHA — Photography Coach Frame', cat:'Projects', caption:'Placeholder slot for AAKSHA app mockups or AI composition coaching examples.', hint:'images/gallery/aaksha-preview.jpg', accent:'from-cyan-600/35 via-slate-900/50 to-indigo-600/25' },
      { id:'cert-2', title:'Certificate Showcase — Slot 02', cat:'Certificates', caption:'Placeholder slot for future certifications, event passes, or milestones.', hint:'images/gallery/certificate-02.jpg', accent:'from-violet-500/30 via-slate-900/50 to-cyan-500/25' },
      { id:'cc-shot', title:'AI Creative Content — Reel Cover', cat:'Projects', caption:'Placeholder slot for AI video edits, posters, or graphic design showcase frames.', hint:'images/gallery/ai-creative-cover.jpg', accent:'from-fuchsia-600/30 via-violet-900/45 to-blue-600/25' },
    ];

    // ---------- PRELOADER ----------
    (function runPreloader(){
      const start = performance.now(), dur = 1050;
      const pctEl = document.getElementById('preload-pct');
      const barEl = document.getElementById('preload-bar');
      const loader = document.getElementById('preloader');
      function step(now){
        const r = Math.min((now - start)/dur, 1);
        const eased = 1 - Math.pow(1 - r, 3);
        const val = Math.round(eased * 100);
        pctEl.textContent = String(val).padStart(3,'0') + '%';
        barEl.style.width = val + '%';
        if(r < 1) requestAnimationFrame(step);
        else setTimeout(() => loader.classList.add('done'), 160);
      }
      requestAnimationFrame(step);
    })();

    // ---------- RENDER SECTIONS ----------
    document.getElementById('marquee-content').innerHTML = [...MARQUEE, ...MARQUEE].map((w,i)=>`
      <div class="flex items-center gap-10">
        <span class="font-display text-xl font-bold uppercase tracking-[0.08em] sm:text-2xl ${i%2===0?'text-slate-200/80':'text-stroke-subtle'}">${w}</span>
        <span class="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-400"></span>
      </div>`).join('');

    document.getElementById('about-pillars').innerHTML = ABOUT_PILLARS.map(p=>`
      <div class="reveal glass-panel glass-hover rounded-2xl p-6">
        <span class="font-mono text-xs text-cyan-300/80">${p.index}</span>
        <h3 class="mt-3 font-display text-lg font-semibold text-white">${p.title}</h3>
        <p class="mt-2 text-sm leading-relaxed text-slate-400">${p.desc}</p>
      </div>`).join('');

    // Skills
    let activeSkillCat = 'All';
    function renderSkills(){
      document.getElementById('skill-filters').innerHTML = SKILL_CATS.map(c=>`
        <button type="button" data-sc="${c}" class="rounded-full px-4 py-1.5 text-xs font-medium transition ${activeSkillCat===c?'pill-active':'text-slate-400 hover:text-white'}">${c}</button>`).join('');
      const list = activeSkillCat==='All'?SKILLS:SKILLS.filter(s=>s.cat===activeSkillCat);
      document.getElementById('skills-grid').innerHTML = list.map(s=>`
        <div class="glass-panel glass-hover group relative flex flex-col justify-between overflow-hidden rounded-2xl p-5">
          <div class="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${s.grad} opacity-60"></div>
          <div>
            <div class="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.grad} p-[1px]">
              <div class="flex h-full w-full items-center justify-center rounded-[11px] bg-[#070816] text-xs font-bold text-white">✦</div>
            </div>
            <h3 class="font-display text-base font-semibold text-white">${s.name}</h3>
            <p class="mt-2 text-xs leading-relaxed text-slate-400">${s.desc}</p>
          </div>
          <div class="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">${s.cat}</div>
        </div>`).join('');
      document.querySelectorAll('[data-sc]').forEach(btn=>btn.onclick=()=>{activeSkillCat=btn.dataset.sc;renderSkills();});
    }
    renderSkills();

    // Projects
    let activeProjCat = 'All';
    function renderProjects(){
      document.getElementById('project-filters').innerHTML = PROJECT_CATS.map(c=>`
        <button type="button" data-pc="${c}" class="rounded-full px-4 py-1.5 text-xs font-medium transition ${activeProjCat===c?'pill-active':'text-slate-400 hover:text-white'}">${c}</button>`).join('');
      const list = activeProjCat==='All'?PROJECTS:PROJECTS.filter(p=>p.cat===activeProjCat);
      document.getElementById('projects-grid').innerHTML = list.map(p=>`
        <article class="glass-panel glass-hover group cursor-pointer overflow-hidden rounded-3xl p-3" data-proj="${p.id}">
          <div class="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08]">
            <div class="h-full w-full transition-transform duration-700 group-hover:scale-105">${ARTWORKS[p.theme]}</div>
            <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050614]/85 via-transparent to-transparent"></div>
            <span class="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-200 backdrop-blur-md">${p.index} · ${p.cat}</span>
            <span class="absolute bottom-3 left-3.5 rounded-full border border-white/10 bg-black/45 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-300 backdrop-blur-md">Concept Preview</span>
          </div>
          <div class="p-4 sm:p-5">
            <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/90">${p.subtitle}</p>
            <h3 class="mt-1.5 font-display text-2xl font-bold text-white">${p.title}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-400">${p.tagline}</p>
            <div class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-4">
              <div class="flex flex-wrap gap-1.5">${p.skills.slice(0,3).map(s=>`<span class="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-300">${s}</span>`).join('')}</div>
              <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300 group-hover:text-cyan-300">View Details →</span>
            </div>
          </div>
        </article>`).join('');
      document.querySelectorAll('[data-pc]').forEach(btn=>btn.onclick=()=>{activeProjCat=btn.dataset.pc;renderProjects();});
      document.querySelectorAll('[data-proj]').forEach(el=>el.onclick=()=>openProjectModal(el.dataset.proj));
    }
    renderProjects();

    // Experience
    document.getElementById('experience-list').innerHTML = EXPERIENCE.map(item=>`
      <div class="reveal relative">
        <div class="absolute -left-[2.05rem] top-6 flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br ${item.grad} p-[1px] shadow-[0_0_24px_-4px_rgba(139,92,246,.75)] sm:-left-[2.85rem] sm:h-8 sm:w-8">
          <div class="flex h-full w-full items-center justify-center rounded-full bg-[#060714] font-mono text-[10px] text-cyan-200">•</div>
        </div>
        <div class="glass-panel glass-hover rounded-3xl p-6 sm:p-7">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan-300/90">${item.tag}</span>
            <span class="font-mono text-xs text-slate-500">${item.idx}</span>
          </div>
          <h3 class="mt-2 font-display text-xl font-bold text-white sm:text-2xl">${item.title}</h3>
          <p class="mt-2.5 text-sm leading-relaxed text-slate-300/90 sm:text-base">${item.desc}</p>
        </div>
      </div>`).join('');

    // Vision
    document.getElementById('vision-grid').innerHTML = VISION.map(v=>`
      <div class="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-md transition hover:border-cyan-400/35 hover:bg-white/[0.05]">
        <div class="flex items-center justify-between">
          <span class="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-cyan-200">✦</span>
          <span class="font-mono text-[11px] text-slate-500">${v.idx}</span>
        </div>
        <h3 class="mt-4 font-display text-lg font-semibold text-white">${v.title}</h3>
        <p class="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">${v.desc}</p>
      </div>`).join('');

    // Gallery
    let activeGalCat = 'All';
    let currentGalList = GALLERY;
    function renderGallery(){
      document.getElementById('gallery-filters').innerHTML = GALLERY_CATS.map(c=>`
        <button type="button" data-gc="${c}" class="rounded-full px-3.5 py-1.5 text-xs font-medium transition ${activeGalCat===c?'pill-active':'text-slate-400 hover:text-white'}">${c}</button>`).join('');
      currentGalList = activeGalCat==='All'?GALLERY:GALLERY.filter(g=>g.cat===activeGalCat);
      document.getElementById('gallery-grid').innerHTML = currentGalList.map((g,i)=>`
        <button type="button" data-gidx="${i}" class="glass-panel glass-hover group relative flex flex-col overflow-hidden rounded-3xl p-2.5 text-left ${g.featured && activeGalCat==='All'?'sm:col-span-2 sm:row-span-2':''}">
          <div class="relative w-full overflow-hidden rounded-[1.25rem] border border-white/[0.08] ${g.featured && activeGalCat==='All'?'aspect-[4/5] sm:h-full sm:min-h-[420px] sm:aspect-auto':'aspect-[4/3]'}">
            ${g.img ? `
              <img src="${g.img}" alt="${g.title}" class="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040511]/90 via-transparent to-transparent"></div>
              <div class="absolute bottom-3.5 left-4 right-4">
                <span class="mb-1 inline-block rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-200">Original Photo</span>
                <h3 class="font-display text-xl font-bold text-white sm:text-2xl">${g.title}</h3>
                <p class="mt-1 line-clamp-2 text-xs text-slate-300">${g.caption}</p>
              </div>
            ` : `
              <div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${g.accent} p-5 text-center">
                <div class="flex h-12 w-12 items-center justify-center rounded-2xl border border-dashed border-white/25 bg-black/30 text-lg text-cyan-200">+</div>
                <p class="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-200/90">Photo Placeholder</p>
                <p class="mt-1 max-w-[180px] truncate rounded bg-black/35 px-2 py-0.5 font-mono text-[9px] text-slate-300">${g.hint}</p>
              </div>
            `}
            <span class="absolute left-3 top-3 rounded-full border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-slate-200 backdrop-blur-md">${g.cat}</span>
          </div>
          ${!g.img ? `<div class="px-2 pb-1.5 pt-3"><h3 class="font-display text-sm font-semibold text-white group-hover:text-cyan-200">${g.title}</h3><p class="mt-1 line-clamp-2 text-xs text-slate-400">${g.caption}</p></div>` : ''}
        </button>`).join('');
      document.querySelectorAll('[data-gc]').forEach(btn=>btn.onclick=()=>{activeGalCat=btn.dataset.gc;renderGallery();});
      document.querySelectorAll('[data-gidx]').forEach(btn=>btn.onclick=()=>openLightbox(Number(btn.dataset.gidx)));
    }
    renderGallery();

    // ---------- PROJECT MODAL ----------
    const projModal = document.getElementById('project-modal');
    const projBody = document.getElementById('project-modal-body');
    function openProjectModal(id){
      const p = PROJECTS.find(x=>x.id===id);
      if(!p) return;
      projBody.innerHTML = `
        <div class="relative h-56 w-full overflow-hidden border-b border-white/[0.08] sm:h-64">
          ${ARTWORKS[p.theme]}
          <div class="absolute inset-0 bg-gradient-to-t from-[#070818] via-[#070818]/30 to-transparent"></div>
          <div class="absolute bottom-5 left-6 right-6">
            <span class="inline-block rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-200">Project ${p.index} · ${p.cat}</span>
            <h3 class="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">${p.title}</h3>
            <p class="font-mono text-xs uppercase tracking-[0.18em] text-cyan-300">${p.subtitle}</p>
          </div>
        </div>
        <div class="space-y-6 p-6 sm:p-8">
          <div>
            <h4 class="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400">Overview</h4>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-200/90 sm:text-base">${p.desc}</p>
          </div>
          <div>
            <h4 class="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400">Key Focus Areas</h4>
            <ul class="mt-3 grid gap-3 sm:grid-cols-2">${p.highlights.map(h=>`<li class="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3.5 text-sm text-slate-300"><span class="mr-2 text-cyan-300">✓</span>${h}</li>`).join('')}</ul>
          </div>
          <div>
            <h4 class="font-mono text-[11px] uppercase tracking-[0.26em] text-slate-400">Skills &amp; Tools Applied</h4>
            <div class="mt-3 flex flex-wrap gap-2">${p.skills.map(s=>`<span class="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs text-cyan-100">${s}</span>`).join('')}</div>
          </div>
          <div class="rounded-2xl border border-dashed border-violet-400/30 bg-violet-500/[0.06] p-4 text-xs text-slate-300">
            <strong class="text-white">Screenshot Slot Ready:</strong> Place your real screenshot at <code class="rounded bg-black/40 px-1.5 py-0.5 text-cyan-300">${p.placeholder}</code>.
          </div>
        </div>`;
      projModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeProjectModal(){ projModal.classList.remove('open'); document.body.style.overflow = ''; }
    document.getElementById('project-modal-close').onclick = closeProjectModal;
    projModal.onclick = e => { if(e.target === projModal) closeProjectModal(); };

    // ---------- LIGHTBOX ----------
    const lbModal = document.getElementById('lightbox-modal');
    const lbBody = document.getElementById('lightbox-body');
    let lbIndex = 0;
    function renderLightbox(){
      const item = currentGalList[lbIndex];
      if(!item) return;
      lbBody.innerHTML = `
        <div class="flex max-h-[64vh] min-h-[280px] items-center justify-center overflow-hidden bg-black/50">
          ${item.img ? `<img src="${item.img}" alt="${item.title}" class="max-h-[64vh] w-full object-contain"/>` : `
            <div class="flex h-80 w-full flex-col items-center justify-center bg-gradient-to-br ${item.accent} p-8 text-center">
              <div class="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-white/30 bg-black/35 text-2xl text-cyan-200">+</div>
              <p class="mt-4 font-display text-xl font-semibold text-white">Upload Ready Placeholder</p>
              <p class="mt-2 max-w-md text-xs text-slate-300">Place your photo at <code class="rounded bg-black/45 px-2 py-0.5 text-cyan-300">${item.hint}</code></p>
            </div>`}
        </div>
        <div class="flex flex-col gap-2 p-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="font-mono text-[10px] uppercase tracking-[0.24em] text-cyan-300">${item.cat} · ${lbIndex+1} / ${currentGalList.length}</p>
            <h3 class="mt-1 font-display text-2xl font-bold text-white">${item.title}</h3>
            <p class="mt-1 text-sm text-slate-400">${item.caption}</p>
          </div>
          <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">← → Navigate · Esc Close</span>
        </div>`;
    }
    function openLightbox(idx){ lbIndex = idx; renderLightbox(); lbModal.classList.add('open'); document.body.style.overflow = 'hidden'; }
    function closeLightbox(){ lbModal.classList.remove('open'); document.body.style.overflow = ''; }
    document.getElementById('lb-close').onclick = closeLightbox;
    document.getElementById('lb-prev').onclick = e => { e.stopPropagation(); lbIndex = (lbIndex - 1 + currentGalList.length) % currentGalList.length; renderLightbox(); };
    document.getElementById('lb-next').onclick = e => { e.stopPropagation(); lbIndex = (lbIndex + 1) % currentGalList.length; renderLightbox(); };
    lbModal.onclick = e => { if(e.target === lbModal) closeLightbox(); };
    window.addEventListener('keydown', e => {
      if(e.key === 'Escape'){ closeProjectModal(); closeLightbox(); }
      if(lbModal.classList.contains('open')){
        if(e.key === 'ArrowLeft'){ lbIndex = (lbIndex - 1 + currentGalList.length) % currentGalList.length; renderLightbox(); }
        if(e.key === 'ArrowRight'){ lbIndex = (lbIndex + 1) % currentGalList.length; renderLightbox(); }
      }
    });

    // ---------- ROTATING ROLES ----------
    let rIdx = 0;
    const roleEl = document.getElementById('rotating-role');
    setInterval(() => {
      roleEl.classList.remove('role-in');
      roleEl.classList.add('role-out');
      setTimeout(() => {
        rIdx = (rIdx + 1) % ROLES.length;
        roleEl.textContent = ROLES[rIdx];
        roleEl.classList.remove('role-out');
        roleEl.classList.add('role-in');
      }, 360);
    }, 2800);

    // ---------- COPY EMAIL ----------
    document.getElementById('copy-email-btn').onclick = async () => {
      const lbl = document.getElementById('copy-email-label');
      try { await navigator.clipboard.writeText('your.email@example.com'); } catch {}
      lbl.textContent = 'Copied ✓';
      lbl.classList.add('text-cyan-300');
      setTimeout(() => { lbl.textContent = 'Copy Email'; lbl.classList.remove('text-cyan-300'); }, 2200);
    };

    // ---------- MOBILE DRAWER ----------
    const mobBtn = document.getElementById('mobile-menu-btn');
    const mobDrawer = document.getElementById('mobile-drawer');
    const iconOpen = document.getElementById('menu-icon-open');
    const iconClose = document.getElementById('menu-icon-close');
    function toggleMob(forceClose){
      const isOpen = forceClose ? false : mobDrawer.classList.contains('hidden');
      mobDrawer.classList.toggle('hidden', !isOpen);
      mobDrawer.classList.toggle('flex', isOpen);
      iconOpen.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }
    mobBtn.onclick = () => toggleMob();
    document.querySelectorAll('.mob-link').forEach(a => a.onclick = () => toggleMob(true));

    // ---------- PORTRAIT 3D TILT ----------
    const pWrap = document.getElementById('portrait-tilt-wrap');
    const pCard = document.getElementById('portrait-tilt-card');
    pWrap.addEventListener('mousemove', e => {
      const r = pWrap.getBoundingClientRect();
      const x = (e.clientX - r.left)/r.width - 0.5;
      const y = (e.clientY - r.top)/r.height - 0.5;
      pCard.style.transform = `rotateY(${x*14}deg) rotateX(${-y*14}deg)`;
    });
    pWrap.addEventListener('mouseleave', () => { pCard.style.transform = 'rotateY(0deg) rotateX(0deg)'; });

    // ---------- SCROLL REVEAL, PROGRESS, SPY & TIMELINE BEAM ----------
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if(en.isIntersecting) en.target.classList.add('visible'); });
    }, { threshold: 0.14 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    const navLinks = document.querySelectorAll('.nav-link');
    const sections = ['home','about','skills','projects','experience','vision','gallery','connect'];
    window.addEventListener('scroll', () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const prog = docH > 0 ? (window.scrollY / docH) * 100 : 0;
      document.getElementById('scroll-progress').style.width = prog + '%';

      const y = window.scrollY + window.innerHeight * 0.34;
      let current = 'home';
      sections.forEach(id => {
        const el = document.getElementById(id);
        if(el && el.offsetTop <= y) current = id;
      });
      navLinks.forEach(link => {
        const active = link.dataset.nav === current;
        link.classList.toggle('pill-active', active);
        link.classList.toggle('text-slate-400', !active);
      });

      // Timeline beam
      const exp = document.getElementById('experience');
      if(exp){
        const rect = exp.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (window.innerHeight * 0.78 - rect.top) / (rect.height * 0.85)));
        document.getElementById('timeline-beam').style.transform = `scaleY(${ratio})`;
      }
    }, { passive: true });

    // ---------- CUSTOM CURSOR ----------
    if(window.matchMedia('(pointer: fine)').matches){
      const ring = document.getElementById('cursor-ring');
      const dot = document.getElementById('cursor-dot');
      let rx = -100, ry = -100, mx = -100, my = -100;
      window.addEventListener('mousemove', e => {
        mx = e.clientX; my = e.clientY;
        dot.style.left = mx + 'px'; dot.style.top = my + 'px';
        dot.style.opacity = 1; ring.style.opacity = 1;
        ring.classList.toggle('hover', !!e.target.closest('a,button,article'));
      }, { passive: true });
      (function loopCursor(){
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
        requestAnimationFrame(loopCursor);
      })();
    }

    // ---------- THREE.JS 3D SCENE (with Canvas 2D starfield fallback) ----------
    (function init3D(){
      const host = document.getElementById('scene3d');
      if(window.THREE){
        try {
          const renderer = new THREE.WebGLRenderer({ antialias:true, alpha:true });
          renderer.setSize(window.innerWidth, window.innerHeight);
          renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer.setClearColor(0x000000, 0);
          host.appendChild(renderer.domElement);

          const scene = new THREE.Scene();
          scene.fog = new THREE.FogExp2(0x03030a, 0.032);
          const camera = new THREE.PerspectiveCamera(45, window.innerWidth/window.innerHeight, 0.1, 100);
          camera.position.set(0, 0, 12);

          scene.add(new THREE.AmbientLight(0x8b5cf6, 0.35));
          const pL = new THREE.PointLight(0x8b5cf6, 60, 40); pL.position.set(-7,5,6); scene.add(pL);
          const cL = new THREE.PointLight(0x06b6d4, 55, 40); cL.position.set(7,-4,7); scene.add(cL);

          const group = new THREE.Group();
          group.position.set(window.innerWidth>=1024?3.2:0, 0.2, -2);
          scene.add(group);

          const core = new THREE.Mesh(
            new THREE.IcosahedronGeometry(2.05, 1),
            new THREE.MeshPhysicalMaterial({ color:0x0b0f2a, emissive:0x2e1065, emissiveIntensity:.45, metalness:.35, roughness:.18, transparent:true, opacity:.62, flatShading:true })
          );
          group.add(core);
          const wire = new THREE.Mesh(
            new THREE.IcosahedronGeometry(2.45, 2),
            new THREE.MeshBasicMaterial({ color:0x67e8f9, wireframe:true, transparent:true, opacity:.13 })
          );
          group.add(wire);
          const knot = new THREE.Mesh(
            new THREE.TorusKnotGeometry(1.15, 0.22, 96, 12, 2, 3),
            new THREE.MeshStandardMaterial({ color:0x60a5fa, emissive:0x4c1d95, emissiveIntensity:.5, wireframe:true, transparent:true, opacity:.3 })
          );
          group.add(knot);
          const r1 = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.018, 16, 120), new THREE.MeshBasicMaterial({ color:0xa78bfa, transparent:true, opacity:.42 }));
          r1.rotation.set(Math.PI*.42, Math.PI*.15, 0); group.add(r1);
          const r2 = new THREE.Mesh(new THREE.TorusGeometry(4.15, 0.014, 16, 120), new THREE.MeshBasicMaterial({ color:0x22d3ee, transparent:true, opacity:.28 }));
          r2.rotation.set(Math.PI*.58, -Math.PI*.28, 0); group.add(r2);

          const count = window.innerWidth>=1024 ? 850 : 420;
          const pos = new Float32Array(count*3), col = new Float32Array(count*3);
          const pal = [new THREE.Color(0xa78bfa), new THREE.Color(0x60a5fa), new THREE.Color(0x22d3ee), new THREE.Color(0xe2e8f0)];
          for(let i=0;i<count;i++){
            pos[i*3]=(Math.random()-.5)*34; pos[i*3+1]=(Math.random()-.5)*28; pos[i*3+2]=(Math.random()-.5)*24-3;
            const c = pal[i%pal.length]; col[i*3]=c.r; col[i*3+1]=c.g; col[i*3+2]=c.b;
          }
          const pg = new THREE.BufferGeometry();
          pg.setAttribute('position', new THREE.BufferAttribute(pos,3));
          pg.setAttribute('color', new THREE.BufferAttribute(col,3));
          const pts = new THREE.Points(pg, new THREE.PointsMaterial({ size:.055, vertexColors:true, transparent:true, opacity:.72, blending:THREE.AdditiveBlending, depthWrite:false }));
          scene.add(pts);

          let mx=0, my=0, cx=0, cy=0;
          window.addEventListener('mousemove', e => { mx=(e.clientX/window.innerWidth)*2-1; my=-(e.clientY/window.innerHeight)*2+1; }, { passive:true });
          window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth/window.innerHeight; camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
          });
          const clock = new THREE.Clock();
          (function animate(){
            requestAnimationFrame(animate);
            const t = clock.getElapsedTime();
            cx += (mx-cx)*0.045; cy += (my-cy)*0.045;
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            const sp = docH>0 ? window.scrollY/docH : 0;
            core.rotation.set(t*.14, t*.2, 0);
            wire.rotation.set(-t*.09, t*.13, 0);
            knot.rotation.set(t*.25, 0, t*.18);
            r1.rotation.z = t*.22; r2.rotation.z = -t*.16;
            pts.rotation.y = t*.018 + cx*.08; pts.rotation.x = cy*.05;
            const desk = window.innerWidth>=1024;
            const targetX = (desk?3.2:0) - Math.sin(sp*Math.PI*1.4)*(desk?2.8:0.4);
            group.position.x += (targetX - group.position.x)*0.05;
            group.position.y = 0.2 - sp*2.1 + Math.sin(t*.5)*.16;
            group.rotation.y += (cx*.35 - group.rotation.y)*0.04;
            group.rotation.x += (-cy*.22 - group.rotation.x)*0.04;
            camera.position.x += (cx*.55 - camera.position.x)*0.04;
            camera.position.y += (cy*.35 - camera.position.y)*0.04;
            camera.lookAt(0, -sp*.8, 0);
            renderer.render(scene, camera);
          })();
          return;
        } catch {}
      }
      // Graceful 2D fallback starfield if WebGL/CDN unavailable
      const cv = document.getElementById('bg-canvas-fallback');
      const ctx = cv.getContext('2d');
      function size(){ cv.width=window.innerWidth; cv.height=window.innerHeight; }
      size(); window.addEventListener('resize', size);
      const stars = Array.from({length:120}, ()=>({ x:Math.random()*cv.width, y:Math.random()*cv.height, r:Math.random()*1.6+.4, v:Math.random()*.25+.08, c:['#a78bfa','#60a5fa','#22d3ee'][Math.floor(Math.random()*3)] }));
      (function draw(){
        ctx.clearRect(0,0,cv.width,cv.height);
        stars.forEach(s=>{
          s.y -= s.v; if(s.y<0) s.y = cv.height;
          ctx.fillStyle = s.c; ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
        });
        requestAnimationFrame(draw);
      })();
    })();
  

/* An explorable set of connections. No libraries, accounts or remote requests. */
(() => {
  const mounts = new WeakMap();
  const copy = {
    en: {
      intro: 'Pick an interest. See where it leads.', hint: 'Click to explore · drag to rearrange', center: 'Me, in the\nmaking.', centerLabel: 'Show all connections', filter: 'Follow a color', all: 'Every thread', blue: 'Technology', red: 'Expression', yellow: 'People', reset: 'Reset map', random: 'Surprise me ↗', related: 'WHERE IT BECOMES REAL', open: 'Explore the projects ↗', studio: 'Step into the studio ↗', about: 'More about me ↗', note: 'Different interests. Unexpected connections.', startTitle: 'Curiosity never stays in one lane.', startBody: 'A painting can become a product. A paper book can become an interface. These are a few of the connections that keep me making.', startTag: 'THE CONNECTIONS ARE THE POINT', startProjects: [['Atelier Post', 'Art → a publishing tool'], ['Pagetap', 'Languages → a reading interface'], ['Celle-là', 'Fashion → a product experiment']], nodes: {
        ai: ['AI & technology', 'From “what if?” to something useful.', 'Tools are most interesting when they answer a real need. My AI projects explore language, local execution and the boundaries of what a model can actually do.', [['Gemma4all', 'Phone-to-computer tasks, local models and explicit execution boundaries.'], ['Pagetap', 'Contextual explanations that stay close to the page.']]],
        art: ['Art & color', 'Making room for a little more color.', 'Painting, exhibitions and contemporary art are part of how I look at the world. Atelier Post began with a personal need: sharing my own paintings without cropping them.', [['Atelier Post', 'Original proportions, series-based organization and Reels generation.'], ['My Studio', 'A space for painting, visual play and color studies.']]],
        fashion: ['Fashion', 'The one you have your eye on.', 'A love of clothes and visual expression meets the practical decisions of shopping. Celle-là turns a specific wish into a product brief: the right item, size and target price.', [['Celle-là', 'A shopping watchlist for European fashion and beauty buyers.'], ['Visual design', 'Interfaces, icons and store visuals designed with care.']]],
        human: ['Human behavior', 'Start with how a person feels.', 'From user interviews at Didi to a small energy journal, I am drawn to the gap between what people do and what they actually need.', [['About You', 'A quick record of what restores or drains energy, without a streak to maintain.'], ['User research', 'Interviews, empathy maps and journeys translated into product decisions.']]],
        business: ['Business', 'An idea needs a way into the world.', 'Finance, growth and independent products all ask the same practical question: what creates value, and what makes it sustainable?', [['Celle-là', 'Shared fetching designed around operating cost.'], ['拼豆星球', 'In-app purchases chosen after weighing the cost of other revenue models.']]],
        languages: ['Languages', 'A different language. A different lens.', 'French literature brought me into new cultures; building products gives me another way to connect them. I rewrite localized copy for the way people speak, rather than translate it word for word.', [['Pagetap', 'Tap a word or select a sentence directly on a photo of a foreign-language book.'], ['Across cultures', 'Chinese, English, French and conversational Japanese.']]]
      }
    },
    zh: {
      intro: '点开一个兴趣，看看它通向哪里。', hint: '点击探索 · 拖动重新排列', center: '一直在\n创造的我', centerLabel: '查看所有连接', filter: '沿着颜色探索', all: '全部线索', blue: '技术', red: '表达', yellow: '人和商业', reset: '重置地图', random: '随意走走 ↗', related: '当兴趣变成具体的作品', open: '探索产品实验室 ↗', studio: '走进艺术工作室 ↗', about: '更多关于我 ↗', note: '看似不同的兴趣，意料之外的连接。', startTitle: '好奇心从来不沿着一条路走。', startBody: '一幅画可以长成一个产品，一本纸书可以变成一种界面。这些不断产生的连接，让我一直在创造。', startTag: '有趣的是，它们彼此相连', startProjects: [['Atelier Post', '艺术 → 画作发布工具'], ['Pagetap', '语言 → 纸书阅读界面'], ['Celle-là', '时尚 → 产品实验']], nodes: {
        ai: ['AI 与技术', '把「如果可以」变成真正可用。', '当工具回应一个真实需求时，它才变得有趣。我用 AI 探索语言、端侧执行，以及模型真正能做到什么。', [['Gemma4all', '从手机发起任务，让电脑上的本地模型执行；先定义边界，再接入模型。'], ['Pagetap', '贴近原文的语境解释，让 AI 成为阅读的一部分。']]],
        art: ['艺术与色彩', '给生活留出更多颜色。', '画画、看展、学习当代艺术，是我观察世界的方式。Atelier Post 从自己的需要开始：完整地分享画作，不裁掉它的一部分。', [['Atelier Post', '保留原图比例、按系列组织画作，并生成 Reels。'], ['My Studio', '留给绘画、视觉探索和色彩实验的空间。']]],
        fashion: ['时尚', '就是你一直想要的那一件。', '对衣服和视觉表达的兴趣，也会落到很实际的购物决策上。Celle-là 把一个愿望写成需求：什么品类、什么尺码、什么价格。', [['Celle-là', '为欧洲时装与美妆买家关注目标商品。'], ['视觉设计', '亲手设计界面、图标与商店视觉，让气质保持一致。']]],
        human: ['人的行为', '先问一个人有什么感受。', '从滴滴的用户访谈，到一个小小的能量日记，我始终对「人们在做什么」和「他们真正需要什么」之间的距离感兴趣。', [['About You', '一秒记录回血或掉电的事情，没有必须坚持的打卡。'], ['用户研究', '把访谈、同理心地图与旅程图转化为产品决策。']]],
        business: ['商业', '让想法找到通向世界的路。', '金融、增长和独立产品，都让我反复思考同一个问题：什么创造真实价值，又如何让它持续下去？', [['Celle-là', '让同一商品共享抓取，围绕运行成本设计方案。'], ['拼豆星球', '权衡运维成本，选择内购而不是广告与联盟。']]],
        languages: ['语言', '换一种语言，也换一双眼睛。', '法语文学带我走进不同文化，做产品又让我找到连接它们的另一种方式。做本地化时，我按当地语感重写，而不是逐字翻译。', [['Pagetap', '直接在外语纸书的照片上点词、划句。'], ['跨文化', '中文、英语、法语，以及日常会话水平的日语。']]]
      }
    },
    fr: {
      intro: 'Choisissez un intérêt. Suivez le fil.', hint: 'Cliquez pour explorer · déplacez les idées', center: 'Moi, toujours\nen devenir.', centerLabel: 'Voir toutes les connexions', filter: 'Suivre une couleur', all: 'Tous les fils', blue: 'Technologie', red: 'Expression', yellow: 'Humain & activité', reset: 'Réinitialiser', random: 'Au hasard ↗', related: 'QUAND LES IDÉES PRENNENT FORME', open: 'Explorer les projets ↗', studio: 'Entrer dans l’atelier ↗', about: 'En savoir plus ↗', note: 'Des intérêts différents. Des liens inattendus.', startTitle: 'La curiosité ne suit pas une seule voie.', startBody: 'Un tableau peut devenir un produit. Un livre papier, une interface. Ce sont ces connexions qui me donnent envie de créer.', startTag: 'TOUT EST DANS LES CONNEXIONS', startProjects: [['Atelier Post', 'Art → outil de publication'], ['Pagetap', 'Langues → interface de lecture'], ['Celle-là', 'Mode → expérience produit']], nodes: {
        ai: ['IA & technologie', 'Du « et si ? » à un outil utile.', 'Un outil devient intéressant lorsqu’il répond à un besoin réel. Mes projets explorent les langues, les modèles locaux et les limites concrètes de l’IA.', [['Gemma4all', 'Des tâches du téléphone vers un modèle local sur ordinateur, avec des limites explicites.'], ['Pagetap', 'Des explications contextuelles, au plus près du texte.']]],
        art: ['Art & couleur', 'Faire un peu plus de place à la couleur.', 'Peindre, voir des expositions et étudier l’art contemporain nourrissent mon regard. Atelier Post répond d’abord à un besoin personnel : partager mes tableaux sans les recadrer.', [['Atelier Post', 'Proportions préservées, organisation par séries et génération de Reels.'], ['My Studio', 'Un espace pour la peinture et les explorations visuelles.']]],
        fashion: ['Mode', 'Cette pièce que l’on a en tête.', 'Le goût des vêtements et de l’expression visuelle rencontre les décisions très concrètes de l’achat. Celle-là transforme un souhait en besoin précis : article, taille et prix cible.', [['Celle-là', 'Une veille pour les acheteurs européens de mode et de beauté.'], ['Design visuel', 'Interfaces, icônes et visuels de boutique conçus avec soin.']]],
        human: ['Comportements', 'Commencer par le ressenti.', 'Des entretiens utilisateurs chez Didi à un journal d’énergie, je m’intéresse à l’écart entre ce que font les gens et ce dont ils ont vraiment besoin.', [['About You', 'Noter ce qui recharge ou épuise, sans série à maintenir.'], ['Recherche utilisateur', 'Transformer entretiens et parcours en décisions produit.']]],
        business: ['Activité & valeur', 'Une idée a besoin de rencontrer le monde.', 'La finance, la croissance et les produits indépendants posent une même question : qu’est-ce qui crée de la valeur, et comment la rendre durable ?', [['Celle-là', 'Mutualiser la collecte de données pour maîtriser les coûts.'], ['拼豆星球', 'Choisir les achats intégrés après avoir évalué les coûts des autres modèles.']]],
        languages: ['Langues', 'Une autre langue, un autre regard.', 'La littérature française m’a ouvert à d’autres cultures. Les produits sont une autre façon de les relier. Pour la localisation, je réécris selon les usages, plutôt que de traduire mot à mot.', [['Pagetap', 'Toucher un mot ou sélectionner une phrase sur la photo d’un livre.'], ['Entre les cultures', 'Chinois, anglais, français et japonais conversationnel.']]]
      }
    }
  };
  const seed = [
    { id: 'ai', x: 167, y: 105, group: 'blue', sign: '✳', route: 'lab', pairs: ['languages','art','human'] },
    { id: 'art', x: 462, y: 108, group: 'red', sign: '✿', route: 'studio', pairs: ['fashion','ai'] },
    { id: 'fashion', x: 541, y: 288, group: 'red', sign: '✂', route: 'lab', pairs: ['business','art'] },
    { id: 'human', x: 462, y: 463, group: 'yellow', sign: '♡', route: 'lab', pairs: ['ai','business'] },
    { id: 'business', x: 162, y: 462, group: 'yellow', sign: '↗', route: 'lab', pairs: ['fashion','human'] },
    { id: 'languages', x: 93, y: 283, group: 'blue', sign: 'Aa', route: 'lab', pairs: ['ai','human'] }
  ];
  const safe = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.mountCuriosity = function(container, lang = 'en', onNavigate = () => {}) {
    if (!container || !(container instanceof Element)) return;
    mounts.get(container)?.abort();
    const controller = new AbortController();
    mounts.set(container, controller);
    const signal = controller.signal;
    const t = copy[lang] || copy.en;
    const nodes = seed.map(item => ({...item}));
    let selected = null, filter = 'all', ignoreClick = false;
    container.innerHTML = `<div class="curiosity-experience">
      <div class="curiosity-toolbar"><p>${safe(t.intro)}</p><button type="button" class="curiosity-reset">↺ ${safe(t.reset)}</button></div>
      <div class="curiosity-filters" role="group" aria-label="${safe(t.filter)}">${['all','blue','red','yellow'].map(k=>`<button type="button" data-filter="${k}" class="curiosity-filter ${k === 'all' ? 'is-active' : ''}" aria-pressed="${k === 'all'}">${k!=='all'?`<span class="curiosity-dot ${k}" aria-hidden="true"></span>`:''}${safe(t[k])}</button>`).join('')}</div>
      <div class="curiosity-layout"><div class="curiosity-canvas-wrap"><div class="curiosity-canvas" aria-label="${safe(t.intro)}">
        <svg class="curiosity-lines" viewBox="0 0 640 560" aria-hidden="true"><defs><pattern id="curiosity-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="currentColor" opacity=".13"/></pattern></defs><rect width="640" height="560" fill="url(#curiosity-dots)"/>${nodes.map(n=>`<path data-line="${n.id}" class="curiosity-line"/>`).join('')}<path class="curiosity-cross-line"/></svg>
        <button type="button" class="curiosity-center" aria-label="${safe(t.centerLabel)}"><span aria-hidden="true">✴</span>${safe(t.center).replace(/\n/g,'<br>')}</button>
        ${nodes.map((n,i)=>`<button type="button" class="curiosity-node curiosity-${n.group}" data-node="${n.id}" aria-pressed="false" style="left:${n.x/6.4}%;top:${n.y/5.6}%"><span class="curiosity-node-mark" aria-hidden="true">${n.sign}</span><span>${safe(t.nodes[n.id][0])}</span><span class="curiosity-node-index" aria-hidden="true">0${i+1}</span></button>`).join('')}
      </div><p class="curiosity-instruction"><span>${safe(t.hint)}</span><button type="button" class="curiosity-random">${safe(t.random)}</button></p></div>
      <aside class="curiosity-detail" aria-live="polite" aria-atomic="true"></aside></div><p class="curiosity-caption">↳ ${safe(t.note)}</p></div>`;
    const canvas = container.querySelector('.curiosity-canvas');
    const detail = container.querySelector('.curiosity-detail');
    const cross = container.querySelector('.curiosity-cross-line');
    const draw = () => {
      nodes.forEach(n => {
        const path = container.querySelector(`[data-line="${n.id}"]`);
        const dx = n.x - 317, dy = n.y - 281;
        path.setAttribute('d', `M 317 281 Q ${317+dx*.56-dy*.17} ${281+dy*.42+dx*.13} ${n.x} ${n.y}`);
        path.classList.toggle('is-selected', selected === n.id);
        path.classList.toggle('is-muted', filter !== 'all' && n.group !== filter);
        const button = container.querySelector(`[data-node="${n.id}"]`);
        button.style.left = `${n.x/6.4}%`;
        button.style.top = `${n.y/5.6}%`;
        button.classList.toggle('is-selected', selected === n.id);
        button.classList.toggle('is-muted', filter !== 'all' && n.group !== filter);
        button.setAttribute('aria-pressed', String(selected === n.id));
      });
      const n = nodes.find(n => n.id === selected);
      cross.setAttribute('d', n ? n.pairs.map(id => {
        const other = nodes.find(v => v.id === id);
        return `M ${n.x} ${n.y} Q 317 281 ${other.x} ${other.y}`;
      }).join(' ') : '');
    };
    const show = id => {
      selected = id;
      const n = nodes.find(n => n.id === id);
      const data = n ? t.nodes[id] : null;
      detail.dataset.color = n?.group || 'all';
      detail.innerHTML = `<span class="curiosity-detail-kicker">${safe(data ? data[0] : t.startTag)}</span><div class="curiosity-detail-symbol" aria-hidden="true">${n?.sign || '✳'}</div><h3>${safe(data ? data[1] : t.startTitle)}</h3><p>${safe(data ? data[2] : t.startBody)}</p><h4>${safe(t.related)}</h4><ul>${(data ? data[3] : t.startProjects).map(p=>`<li><strong>${safe(p[0])}</strong><span>${safe(p[1])}</span></li>`).join('')}</ul><button type="button" class="curiosity-detail-link" data-route="${n?.route || 'lab'}">${safe(n?.route === 'studio' ? t.studio : t.open)}</button>`;
      draw();
    };
    container.addEventListener('click', event => {
      const filterButton = event.target.closest('[data-filter]');
      if (filterButton) {
        filter = filterButton.dataset.filter;
        container.querySelectorAll('[data-filter]').forEach(b => {
          b.classList.toggle('is-active', b === filterButton);
          b.setAttribute('aria-pressed', String(b === filterButton));
        });
        if(filter!=='all') show(nodes.find(n=>n.group===filter).id); else show(null);
        return;
      }
      const nodeButton = event.target.closest('[data-node]');
      if (nodeButton) { if (!ignoreClick) show(nodeButton.dataset.node); ignoreClick = false; return; }
      if(event.target.closest('.curiosity-center')) { show(null); return; }
      if(event.target.closest('.curiosity-reset')) {
        nodes.forEach((n,i) => Object.assign(n, seed[i])); filter = 'all';
        container.querySelectorAll('[data-filter]').forEach(b=>{const active=b.dataset.filter==='all';b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
        show(null); return;
      }
      if(event.target.closest('.curiosity-random')) { const choices=nodes.filter(n=>n.id!==selected && (filter==='all'||n.group===filter)); show(choices[Math.floor(Math.random()*choices.length)].id); return; }
      const routeButton = event.target.closest('[data-route]');
      if(routeButton) onNavigate(routeButton.dataset.route);
    }, {signal});
    let drag = null;
    canvas.addEventListener('pointerdown', event => {
      const target = event.target.closest('[data-node]');
      if (!target || event.button !== 0) return;
      const node = nodes.find(n=>n.id===target.dataset.node);
      const rect = canvas.getBoundingClientRect();
      drag={node,target,pointerId:event.pointerId,startX:event.clientX,startY:event.clientY,x:node.x,y:node.y,rect,moved:false};
      target.setPointerCapture(event.pointerId);
    }, {signal});
    canvas.addEventListener('pointermove', event => {
      if(!drag || event.pointerId!==drag.pointerId) return;
      const dx=event.clientX-drag.startX, dy=event.clientY-drag.startY;
      if(Math.hypot(dx,dy)>6) drag.moved=true;
      if(!drag.moved) return;
      event.preventDefault();
      drag.target.classList.add('is-dragging');
      drag.node.x=Math.max(82,Math.min(558,drag.x+dx/drag.rect.width*640));
      drag.node.y=Math.max(70,Math.min(490,drag.y+dy/drag.rect.height*560));
      draw();
    },{signal,passive:false});
    const finishDrag = event => {
      if(!drag || event.pointerId!==drag.pointerId) return;
      ignoreClick=drag.moved;
      drag.target.classList.remove('is-dragging');
      if(drag.target.hasPointerCapture(event.pointerId)) drag.target.releasePointerCapture(event.pointerId);
      drag=null;
    };
    canvas.addEventListener('pointerup',finishDrag,{signal});
    canvas.addEventListener('pointercancel',finishDrag,{signal});
    show(null);
    return () => controller.abort();
  };
})();

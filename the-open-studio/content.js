/* The Open Studio — editable, source-grounded content.
 * Resume source: references/resume.txt. No project URLs or publication dates
 * have been inferred. Update all three language strings when editing a record.
 */
window.STUDIO_CONTENT = {
  email: 'geraldineliyanjin@gmail.com',
  projects: [
    {
      id: 'pagetap', name: 'Pagetap', category: 'reading', color: '#e9ed9d', tag: 'LANGUAGE × PRODUCT',
      summary: {
        en: 'Stay inside the book. Tap a word, understand the sentence.',
        zh: '留在书的世界里。点一个词，读懂它所在的句子。',
        fr: 'Rester dans le livre. Toucher un mot, comprendre sa phrase.'
      },
      why: {
        en: 'Reading a paper book in another language should not mean constantly switching between the page and a dictionary. I wanted the photograph of the page to become the interface.',
        zh: '读外语纸书，不该总在书和词典之间切换。我想让书页照片本身成为界面。',
        fr: 'Lire un livre papier dans une autre langue ne devrait pas imposer un va-et-vient permanent avec le dictionnaire. Je voulais faire de la photo de la page une interface.'
      },
      approach: {
        en: 'On-device OCR preserves word positions so readers can tap words and select sentences directly on the photo. The dictionary is free; AI explains meaning in context. A Cloudflare proxy handles caching, rate limits and subscription checks, allowing model changes without an app release.',
        zh: '本机 OCR 保留词坐标，可以直接在照片上点词、划句。词典免费，AI 只解释语境义；Cloudflare 代理统一处理缓存、限流与订阅校验，换模型无需发版。',
        fr: 'La reconnaissance de texte sur l’appareil conserve la position des mots : on les touche et on sélectionne les phrases sur la photo. Le dictionnaire est gratuit ; l’IA explique le sens en contexte. Un proxy Cloudflare gère le cache, les limites et les abonnements, sans nouvelle version pour changer de modèle.'
      },
      learning: {
        en: 'A useful AI interaction can be small: answer the question in front of the reader, then let them get back to reading.',
        zh: '好的 AI 交互可以很小：回答读者眼前的问题，然后把注意力还给阅读。',
        fr: 'Une interaction IA utile peut rester discrète : répondre à la question du lecteur, puis le laisser reprendre sa lecture.'
      }
    },
    {
      id: 'celle-la', name: 'Celle-là', category: 'life', color: '#f0b6ca', tag: 'FASHION × TECHNOLOGY',
      summary: {
        en: 'The right piece, in your size, at your price.',
        zh: '盯住想要的那件，等到合适的尺码和价格。',
        fr: 'La bonne pièce, à votre taille, à votre prix.'
      },
      why: {
        en: 'An interest in fashion became a practical question: how can a European fashion or beauty shopper keep track of the exact thing they want?',
        zh: '对时尚的兴趣变成了一个具体问题：怎样替欧洲时装美妆买家，盯住他们真正想要的那一件？',
        fr: 'Mon intérêt pour la mode est devenu une question concrète : comment suivre précisément l’article qu’une personne cherche parmi les offres européennes de mode et de beauté ?'
      },
      approach: {
        en: 'Describe the category, size and target price in one sentence. The product calculates the final purchase price and sends tiered alerts. Server collection, the browser extension and iOS fallback reading share one script; the same item is fetched once.',
        zh: '用一句话描述品类、尺码和目标价，自动换算到手价并分级提醒。服务端抓取、浏览器插件与 iOS 端补读共用一套脚本，同一商品只抓一次。',
        fr: 'Une phrase précise la catégorie, la taille et le prix cible. Le produit calcule le prix final et envoie des alertes graduées. Le serveur, l’extension et la lecture complémentaire sur iOS partagent le même script : un article n’est collecté qu’une fois.'
      },
      learning: {
        en: 'Taste and infrastructure belong in the same conversation. A personal shopping need also becomes a problem of shared data and operating cost.',
        zh: '审美和基础设施可以放在一起思考。一个个人购物需求，也关乎数据复用和运营成本。',
        fr: 'Le goût et l’infrastructure peuvent se penser ensemble. Un besoin personnel d’achat pose aussi des questions de données partagées et de coût de fonctionnement.'
      }
    },
    {
      id: 'atelier-post', name: 'Atelier Post', category: 'creative', color: '#bfd2ec', tag: 'ART × MAKING',
      summary: {
        en: 'A little publishing tool, made for my own paintings.',
        zh: '为自己的画作，做一个顺手的发布工具。',
        fr: 'Un petit outil de publication, conçu pour mes propres peintures.'
      },
      why: {
        en: 'Making a painting and sharing it are different kinds of work. I built a tool around the way I wanted my own paintings to be presented.',
        zh: '画一幅画，和把它好好展示出来，是两件事。我按自己发布画作的需要，做了一个工具。',
        fr: 'Peindre et partager son travail sont deux activités différentes. J’ai construit un outil autour de la manière dont je voulais présenter mes peintures.'
      },
      approach: {
        en: 'Frame each work in its original aspect ratio without cropping, organise paintings into series, and generate a Reels video in one step.',
        zh: '保留原图比例装裱，不裁切作品；按系列组织画作，并一键生成 Reels 视频。',
        fr: 'Encadrer chaque œuvre dans ses proportions d’origine, sans recadrage, organiser les peintures en séries et générer une vidéo Reels en une étape.'
      },
      learning: {
        en: 'A creative tool should respect the work it carries. Here, preserving the painting’s proportions is part of the product, not a finishing touch.',
        zh: '创作工具应该尊重它承载的作品。保留画作比例，是产品本身的一部分。',
        fr: 'Un outil créatif doit respecter l’œuvre qu’il présente. Préserver les proportions fait partie du produit lui-même.'
      }
    },
    {
      id: 'gemma4all', name: 'Gemma4all', category: 'ai', color: '#c9cfba', tag: 'LOCAL AI × AGENCY',
      summary: {
        en: 'A small local model, doing useful work on your own computer.',
        zh: '让本地小模型，在自己的电脑上干点实事。',
        fr: 'Un petit modèle local qui travaille sur votre propre ordinateur.'
      },
      why: {
        en: 'What would a useful personal agent look like if the work stayed on your devices, without paying for hosted model tokens?',
        zh: '如果任务留在自己的设备上，不支付云端模型 token 费用，一个真正有用的个人 Agent 会是什么样？',
        fr: 'À quoi ressemblerait un agent personnel utile si le travail restait sur ses appareils, sans coût de tokens dans le cloud ?'
      },
      approach: {
        en: 'Send a task from a phone and let Gemma 4 execute locally on the computer. Tool and permission schemas come before model integration. Actions that change state require human approval, with an event history that can be replayed.',
        zh: '手机发送任务，电脑上的 Gemma 4 在端侧执行。先设计工具、权限和执行边界，再接模型；改动状态需要人工审批，全程事件溯源、可回放。',
        fr: 'Envoyer une tâche depuis le téléphone et laisser Gemma 4 l’exécuter localement sur l’ordinateur. Les outils, permissions et limites précèdent l’intégration du modèle. Les modifications nécessitent une validation humaine, avec un historique rejouable.'
      },
      learning: {
        en: 'An agent’s boundaries are a design decision. Clear permissions and traceable actions matter as much as the model itself.',
        zh: 'Agent 的边界是一项设计决定。清楚的权限和可追溯的动作，与模型本身同样重要。',
        fr: 'Les limites d’un agent sont un choix de conception. Des permissions claires et des actions traçables comptent autant que le modèle.'
      }
    },
    {
      id: 'zero-gradient', name: 'Zero Gradient', category: 'research', color: '#e5bba8', tag: 'RESEARCH × EXPERIMENT',
      summary: {
        en: 'What happens when you train a language model without backpropagation?',
        zh: '不用反向传播，语言模型能走到哪里？',
        fr: 'Jusqu’où entraîner un modèle de langage sans rétropropagation ?'
      },
      why: {
        en: 'I wanted to examine an alternative training route by building it, measuring its limits and comparing explanations for what did not work.',
        zh: '我想亲手检验另一条训练路径：把它做出来，测量边界，再比较那些解释失败的假设。',
        fr: 'Je voulais tester une autre voie d’entraînement en la construisant, en mesurant ses limites et en comparant les explications de ses échecs.'
      },
      approach: {
        en: 'Train a 4.16-billion-parameter mixture-of-experts language model on a single T4 without backpropagation. Five experimental stages map its limits; controlled comparisons locate an architectural bottleneck. The work was organised into a paper draft.',
        zh: '在单张 T4 上，不用反向传播训练 4.16B 参数的 MoE 语言模型。用五阶段实验界定能力边界，再以对照实验定位架构瓶颈，整理成论文稿。',
        fr: 'Entraîner un modèle de langage à mélange d’experts de 4,16 milliards de paramètres sur une seule T4, sans rétropropagation. Cinq étapes expérimentales en délimitent les capacités ; des comparaisons contrôlées identifient un goulot architectural. Le travail a été structuré en projet d’article.'
      },
      learning: {
        en: 'An experiment can be valuable because it makes a boundary clearer. The draft is an account of the investigation, not a claim of publication.',
        zh: '把边界弄清楚，本身就是实验的价值。论文稿记录的是这次研究，不代表已经发表。',
        fr: 'Clarifier une limite est déjà un résultat utile. Le manuscrit documente cette recherche ; il ne constitue pas une publication annoncée.'
      }
    },
    {
      id: 'about-you', name: 'About You', category: 'life', color: '#efe2a7', tag: 'FEELING × DESIGN',
      summary: {
        en: 'An energy diary that cares about feelings, not streaks.',
        zh: '不打卡的能量日记。关心感受，不关心连续天数。',
        fr: 'Un journal d’énergie attentif au ressenti, pas aux séries quotidiennes.'
      },
      why: {
        en: 'Self-reflection does not have to become another performance target. I wanted a place for noticing what gives energy and what takes it away.',
        zh: '自我觉察，不必再变成一项绩效。我想留一个空间，看见什么让人回血，什么让人掉电。',
        fr: 'L’introspection ne devrait pas devenir un objectif de performance supplémentaire. Je voulais un espace pour remarquer ce qui donne de l’énergie et ce qui en prend.'
      },
      approach: {
        en: 'Record an energising or draining moment in a second. In the evening, answer just one question. The experience is built around feelings rather than KPIs or check-ins.',
        zh: '一秒记下回血或掉电的事，晚上只回答一个问题。体验围绕感受，而不是 KPI 或打卡。',
        fr: 'Noter en une seconde un moment ressourçant ou épuisant. Le soir, répondre à une seule question. L’expérience s’organise autour du ressenti plutôt que d’indicateurs ou de pointages.'
      },
      learning: {
        en: 'Choosing what not to measure can be a meaningful product decision.',
        zh: '决定不去衡量什么，也是一项重要的产品选择。',
        fr: 'Décider de ce que l’on ne mesure pas peut être un choix de produit essentiel.'
      }
    },
    {
      id: 'bead-planet', name: '拼豆星球 / Bead Planet', category: 'creative', color: '#cbbee5', tag: 'CRAFT × PLAY',
      summary: {
        en: 'From a photograph to a bead pattern, then into a little world.',
        zh: '从一张照片，到一张拼豆图纸，再到自己的豆豆世界。',
        fr: 'D’une photo à un motif de perles, puis à un petit univers.'
      },
      why: {
        en: 'A photograph can be the starting point for something made by hand. I wanted to connect digital pattern-making with the pleasure of collecting finished pieces.',
        zh: '一张照片可以是亲手创作的起点。我想把数字图纸，和完成后收藏作品的乐趣连接起来。',
        fr: 'Une photo peut devenir le point de départ d’un objet fait main. Je voulais relier la création numérique de motifs au plaisir de collectionner ses réalisations.'
      },
      approach: {
        en: 'Convert a photo into a bead pattern with colour codes, then collect completed work in a bead world. After weighing operating costs, I chose in-app purchases instead of advertising or affiliate revenue.',
        zh: '照片一键转成带色号的拼豆图纸，拼完收进豆豆世界。权衡运营成本后，放弃广告与联盟模式，只做内购。',
        fr: 'Transformer une photo en motif avec références de couleurs, puis conserver les créations terminées dans un univers de perles. Après avoir évalué les coûts d’exploitation, j’ai choisi les achats intégrés plutôt que la publicité ou l’affiliation.'
      },
      learning: {
        en: 'A business model changes the daily work a product requires. Simplicity can be a deliberate commercial choice.',
        zh: '商业模式会改变产品每天需要做的工作。简单，也可以是一项主动的商业选择。',
        fr: 'Le modèle économique change le travail quotidien d’un produit. La simplicité peut être un choix commercial délibéré.'
      }
    },
    {
      id: 'pig-office', name: '猪班 / Pig Office', category: 'creative', color: '#f2b7ba', tag: 'WORLD-BUILDING × PLAY',
      summary: {
        en: 'An office full of pigs. The punchline is the workplace.',
        zh: '一家由猪组成的公司。猪不是笑点，职场才是。',
        fr: 'Un bureau peuplé de cochons. La satire vise le travail.'
      },
      why: {
        en: 'Workplace absurdities became material for a playful fictional world and a game for letting off steam.',
        zh: '职场里的荒诞，变成了一个带点童趣的虚构世界，也变成让人解压的游戏。',
        fr: 'Les absurdités du travail sont devenues la matière d’un univers fictif et d’un jeu pour décompresser.'
      },
      approach: {
        en: 'I independently designed the world, gameplay and visuals. Each round produces a shareable results image, carrying the joke beyond the game itself.',
        zh: '独立完成世界观、玩法与视觉。每局生成一张可以分享的战绩图，让故事延伸到游戏之外。',
        fr: 'J’ai conçu seule l’univers, les mécaniques et les visuels. Chaque partie produit une image de résultat à partager, pour prolonger la plaisanterie au-delà du jeu.'
      },
      learning: {
        en: 'A product can begin with a point of view. Its world, interaction and sharing format can all express the same idea.',
        zh: '产品也可以从一个观点开始。世界观、交互和分享形式，都可以表达同一个想法。',
        fr: 'Un produit peut commencer par un regard. Son univers, ses interactions et son format de partage peuvent porter la même idée.'
      }
    },
    {
      id: 'ai-showrunner', name: 'AI Showrunner', category: 'ai', color: '#bec5ec', tag: 'STORY × MULTIMODAL AI',
      summary: {
        en: 'One sentence, a vertical story, and a cast that stays recognisable.',
        zh: '从一句话到竖屏短剧，让角色始终是同一个角色。',
        fr: 'D’une phrase à une fiction verticale, avec des personnages cohérents.'
      },
      why: {
        en: 'Generating isolated images is different from building a story. I explored how a multimodal pipeline could keep a cast visually consistent across a short drama.',
        zh: '生成独立的画面，和讲完一个故事，是不同的问题。我尝试用多模态流程，维持短剧中角色的视觉一致。',
        fr: 'Générer des images isolées et construire un récit sont deux problèmes différents. J’ai exploré une chaîne multimodale capable de maintenir la cohérence visuelle des personnages.'
      },
      approach: {
        en: 'A one-sentence prompt starts a multimodal AIGC pipeline for vertical short dramas. A vision model reviews the output and supports character consistency.',
        zh: '一句话启动生成竖屏短剧的多模态 AIGC 流水线，由视觉模型自动评审，保持角色一致性。',
        fr: 'Une consigne d’une phrase lance une chaîne de génération multimodale pour des fictions verticales. Un modèle de vision évalue les sorties et soutient la cohérence des personnages.'
      },
      learning: {
        en: 'Generation needs a review loop. Keeping the output coherent is part of the creative system.',
        zh: '生成需要评审回路。维持输出的一致，是创作系统的一部分。',
        fr: 'La génération a besoin d’une boucle d’évaluation. La cohérence des sorties fait partie du système créatif.'
      }
    }
  ],
  journey: [
    {
      period: '2019–2023',
      title: {en: 'A language opens a world.', zh: '一种语言，打开一个世界。', fr: 'Une langue ouvre un monde.'},
      body: {en: 'French language and culture at Beijing International Studies University, alongside a minor in Internet and New Media. Learning to look through more than one cultural lens.', zh: '在北京第二外国语学院学习法语语言与文化，辅修网络与新媒体。学习用不止一种文化的视角观察世界。', fr: 'Langue et culture françaises à l’Université des études internationales de Beijing, avec une mineure en Internet et nouveaux médias. Apprendre à regarder à travers plusieurs cultures.'}
    },
    {
      period: '2022–2023',
      title: {en: 'Listen first. Then build.', zh: '先听见人，再改进产品。', fr: 'Écouter d’abord. Construire ensuite.'},
      body: {en: 'At DiDi, interviews and user journeys became service improvements. At ByteDance’s Feishu, customer workflows became positioning, website changes and growth experiments.', zh: '在滴滴，把访谈和用户旅程转成服务改进；在字节跳动飞书，把客户工作流转成产品定位、官网改版和增长实验。', fr: 'Chez DiDi, transformer entretiens et parcours utilisateurs en améliorations de service. Chez Feishu, à ByteDance, traduire les usages clients en positionnement, pages web et expériences de croissance.'}
    },
    {
      period: '2023–2026',
      title: {en: 'Learn how the world prices things.', zh: '理解世界如何为事物定价。', fr: 'Comprendre comment le monde fixe les prix.'},
      body: {en: 'A Master in Management focused on finance at ESCP, between Paris and London. Another set of tools for understanding how ideas meet economic reality.', zh: '在巴黎和伦敦完成 ESCP 管理学硕士，专注金融。多一套工具，理解想法如何遇见商业现实。', fr: 'Un Master in Management à ESCP, orienté finance, entre Paris et Londres. D’autres outils pour comprendre comment les idées rencontrent la réalité économique.'}
    },
    {
      period: '2024–2025',
      title: {en: 'Make complexity usable.', zh: '让复杂的事，变得可执行。', fr: 'Rendre la complexité utilisable.'},
      body: {en: 'At HSBC and BNP Paribas in Paris, I worked on pricing, liquidity, cross-border client needs and automation. Models mattered; so did making the answer clear enough to act on.', zh: '在巴黎的汇丰和法国巴黎银行，接触定价、流动性、跨国客户需求与自动化。模型很重要，把答案说清楚、推到执行同样重要。', fr: 'Chez HSBC et BNP Paribas à Paris, travailler sur les prix, la liquidité, les besoins transfrontaliers et l’automatisation. Les modèles comptent ; rendre leur réponse claire et applicable aussi.'}
    },
    {
      period: '2026–2027',
      title: {en: 'Give art its own space.', zh: '给艺术，留出自己的位置。', fr: 'Faire une place à l’art.'},
      body: {en: 'Contemporary art courses at the École du Louvre, September 2026 to March 2027. Painting, exhibitions and a love of bold colour remain part of how I see and make.', zh: '2026 年 9 月至 2027 年 3 月，在卢浮宫学院学习当代艺术。画画、看展和大胆的色彩，始终是我观察和创造的一部分。', fr: 'Cours d’art contemporain à l’École du Louvre, de septembre 2026 à mars 2027. Peindre, visiter des expositions et aimer les couleurs franches restent au cœur de mon regard.'}
    },
    {
      period: 'ONGOING / 持续发生',
      title: {en: 'Make the next possibility real.', zh: '把下一种可能，亲手做出来。', fr: 'Donner forme à la prochaine possibilité.'},
      body: {en: 'Independently building products, exploring AI and sharing work in public. Languages, business, art and technology keep finding their way into the same projects.', zh: '独立做产品、探索 AI、公开分享和试错。语言、商业、艺术和技术，逐渐在同一个项目里相遇。', fr: 'Créer des produits en indépendante, explorer l’IA et partager mon travail. Langues, commerce, art et technologie se retrouvent dans les mêmes projets.'}
    }
  ],
  now: {
    updated: '2026-11-29',
    updateNote: {
      en: 'A manually edited snapshot for November 2026. Updated when life moves, not by an automated feed.',
      zh: '2026 年 11 月的手动记录。生活发生变化时，再回来更新。',
      fr: 'Un instantané de novembre 2026, mis à jour manuellement au fil de la vie.'
    },
    items: [
      {kind:'building', title:{en:'Small products, real needs.',zh:'小产品，真实的需要。',fr:'Petits produits, besoins réels.'}, text:{en:'Building independent digital products, from reading and shopping to creative publishing. Exploring distribution with short videos, communities and small growth experiments.',zh:'独立开发数字产品，涉及阅读、购物和创作发布；用短视频、社群和小规模增长实验探索分发。',fr:'Créer des produits indépendants autour de la lecture, des achats et de la publication créative. Explorer leur diffusion par les vidéos courtes, les communautés et de petites expériences de croissance.'}},
      {kind:'creating', title:{en:'More room for colour.',zh:'给色彩，多一点空间。',fr:'Plus de place à la couleur.'}, text:{en:'Painting, visiting exhibitions and studying contemporary art at the École du Louvre. Drawn to Matisse, Van Gogh and colours that are not afraid of each other.',zh:'画画、看展，在卢浮宫学院学习当代艺术。喜欢马蒂斯、梵高，也喜欢毫不怯场的撞色。',fr:'Peindre, visiter des expositions et étudier l’art contemporain à l’École du Louvre. Attirée par Matisse, Van Gogh et les couleurs qui osent se rencontrer.'}},
      {kind:'learning', title:{en:'Understand it by making it.',zh:'弄懂它的方法，是做出来。',fr:'Comprendre en faisant.'}, text:{en:'Exploring AI engineering, local models, product growth and the economics of independent creation. Asking what deserves to exist before deciding how to build it.',zh:'探索 AI 工程、本地模型、产品增长和独立创作的商业逻辑。先问什么值得存在，再决定怎样做。',fr:'Explorer l’ingénierie IA, les modèles locaux, la croissance produit et l’économie de la création indépendante. Se demander ce qui mérite d’exister avant de décider comment le construire.'}},
      {kind:'exploring', title:{en:'The interesting intersections.',zh:'去那些有意思的交界处。',fr:'Aux croisements intéressants.'}, text:{en:'Open to teams and collaborators where technology, creativity and business meet. Especially people who try things, listen carefully and stay honest about the results.',zh:'寻找技术、创意和商业交汇处的团队与合作伙伴。想和敢尝试、认真倾听、对结果诚实的人一起做事。',fr:'Ouverte aux équipes et collaborations qui relient technologie, créativité et commerce. Avec des personnes qui essaient, écoutent et restent honnêtes sur les résultats.'}}
    ]
  },
  notes: [
    {
      id: 'attention', category: 'PRODUCT OBSERVATION',
      title: {en: 'Give the attention back.',zh:'把注意力，还给正在做的事。',fr:'Rendre l’attention à ce qui compte.'},
      body: {
        en: 'Pagetap starts from a small interruption: you are reading, meet an unfamiliar word, and leave the book to look it up. The design keeps the photograph of the page as the interface, with words and sentences you can touch.\n\nThe product question is less “how much AI can fit here?” and more “what does the reader need to continue?” A dictionary and an explanation of meaning in context serve different needs. Keeping that distinction also helps define where a paid AI service is useful.',
        zh: 'Pagetap 从一次很小的中断开始：正在读书，遇到生词，离开书页去查词。设计让照片本身成为界面，词语和句子可以直接触碰。\n\n产品的问题不只是“这里能放多少 AI”，而是“读者需要什么才能继续读下去”。词典释义和语境解释是两种需要。区分它们，也帮助界定付费 AI 服务真正有用的位置。',
        fr: 'Pagetap part d’une petite interruption : lire, rencontrer un mot inconnu, quitter la page pour le chercher. La photo de la page reste l’interface ; les mots et les phrases deviennent directement accessibles.\n\nLa question est moins « combien d’IA peut-on ajouter ? » que « de quoi le lecteur a-t-il besoin pour continuer ? ». Le dictionnaire et l’explication en contexte répondent à des besoins distincts. Cette distinction aide aussi à définir où un service IA payant est utile.'
      }
    },
    {
      id: 'constraints', category: 'MAKING OBSERVATION',
      title: {en: 'Constraints are part of the design.',zh:'约束，也是设计材料。',fr:'Les contraintes font partie du design.'},
      body: {
        en: 'Celle-là shares collection logic across a server, browser extension and iOS reading path. Bead Planet chooses in-app purchases after weighing the work required by advertising and affiliate models. In both cases, operating a product is part of designing it.\n\nAs an independent maker, the business model, the architecture and the experience cannot stay in separate boxes. A good feature needs to make sense for the person using it and for the person who will maintain it.',
        zh: 'Celle-là 让服务端、浏览器插件和 iOS 补读共用抓取逻辑。拼豆星球权衡广告与联盟模式所需的运营工作后，选择内购。运营产品，本身就是设计产品的一部分。\n\n对独立创作者来说，商业模式、技术架构和用户体验不能各自待在一个盒子里。一个好功能，既要对使用它的人有意义，也要让维护它的人持续做得下去。',
        fr: 'Celle-là partage sa logique de collecte entre serveur, extension et iOS. Bead Planet choisit les achats intégrés après avoir évalué le travail lié à la publicité et à l’affiliation. Exploiter le produit fait partie de sa conception.\n\nPour une créatrice indépendante, modèle économique, architecture et expérience ne peuvent rester dans des cases séparées. Une fonction doit être utile à la personne qui s’en sert et soutenable pour celle qui l’entretient.'
      }
    },
    {
      id: 'creative-tools', category: 'CREATIVE OBSERVATION',
      title: {en: 'Tools can leave room for feeling.',zh:'工具里，也可以留着感受。',fr:'Les outils peuvent laisser place au ressenti.'},
      body: {
        en: 'Atelier Post preserves a painting’s original proportions instead of cropping it to fit a template. About You asks for a moment of energy, rather than a daily performance score. Both begin by deciding what deserves to be protected.\n\nVisual decisions and product decisions are connected. The format of a frame, the absence of a streak counter, and the question asked in the evening all shape the way a person feels while using a tool.',
        zh: 'Atelier Post 保留画作原本的比例，而不是裁切它去适应模板。About You 记录一个能量瞬间，而不是给每天的表现打分。它们都先决定：有什么值得被保护。\n\n视觉决定和产品决定是相通的。画框的比例、不出现的连续打卡、晚上被问到的那个问题，都会影响一个人使用工具时的感受。',
        fr: 'Atelier Post préserve les proportions originales d’une peinture plutôt que de la recadrer pour un modèle. About You accueille un moment d’énergie plutôt qu’un score quotidien. Les deux commencent par choisir ce qu’il faut préserver.\n\nLes choix visuels et les choix de produit se rejoignent. Les proportions d’un cadre, l’absence d’un compteur de jours ou la question du soir façonnent le ressenti d’une personne face à l’outil.'
      }
    }
  ],
  about: {
    en: [
      'Hello, I’m Yanjin. I like making things. And making things happen. My background moves between French language and culture, business and finance, user research, AI and contemporary art. Curiosity is the thread that connects them.',
      'Sometimes I turn an everyday frustration into a product. Sometimes I paint, visit an exhibition, or get absorbed in colours and clothes. I built Atelier Post for my own paintings, Pagetap for reading foreign-language books, and an entire fictional office populated by pigs.',
      'Based in Paris, I want to work with people who think independently, care about what they make, and are willing to try. I’m interested in turning a vague idea into something useful, connecting the user, the technology and the business along the way.'
    ],
    zh: [
      '你好，我是彦瑾。我喜欢创造东西，也喜欢让事情真正发生。从法语语言与文化，到商业与金融、用户研究、AI 和当代艺术，好奇心一直是连接它们的线。',
      '有时，我把日常的不方便做成一个产品。有时，我画画、看展，沉浸在色彩与穿搭里。我为自己的画作做了 Atelier Post，为外语纸书做了 Pagetap，也设计过一家全部由猪组成的虚构公司。',
      '现在生活在巴黎。我想和独立思考、认真创作、愿意尝试的人一起做事。把一个模糊的想法推进成有用的东西，连接用户、技术和商业，是我希望带给团队的能力。'
    ],
    fr: [
      'Bonjour, moi c’est Yanjin. J’aime créer des choses. Et les faire exister. Mon parcours traverse la langue et la culture françaises, le commerce et la finance, la recherche utilisateur, l’IA et l’art contemporain. La curiosité en est le fil conducteur.',
      'Parfois, je transforme un petit problème du quotidien en produit. Parfois, je peins, visite une exposition ou explore les couleurs et les vêtements. J’ai créé Atelier Post pour mes peintures, Pagetap pour lire dans une autre langue, et même une entreprise fictive peuplée de cochons.',
      'Installée à Paris, je souhaite travailler avec des personnes indépendantes d’esprit, attentives à leurs créations et prêtes à essayer. J’aime donner une forme utile à une idée encore floue, en reliant les utilisateurs, la technologie et le modèle économique.'
    ]
  }
};

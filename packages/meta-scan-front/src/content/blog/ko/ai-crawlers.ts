import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "ai-crawlers",
  lang: "ko",
  title: "AI 크롤러(GPTBot 등) 허용·차단 설정 가이드",
  description:
    "우리 콘텐츠를 AI 학습에는 안 쓰이게 하면서 ChatGPT·Perplexity 검색 답변에는 나오게 할 수 있을까요. AI 크롤러 종류와 정책 고르는 법, 개발자에게 보낼 요청까지 쉽게 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  summary: [
    "**AI 크롤러**는 AI 회사가 웹페이지를 자동으로 방문해 내용을 가져가는 프로그램입니다. 회사마다 용도별로 따로 운영합니다. **모델 학습용**, **AI 검색·답변용**, **사용자가 요청했을 때만 방문하는 용** 세 갈래입니다.",
    "이 구분을 알면 \"학습에는 쓰지 말고, 검색 답변에는 우리 브랜드가 나오게\" 같은 정책을 고를 수 있습니다. 반대로 구분 없이 전부 막으면 ChatGPT·Perplexity 답변에서 출처로 인용될 기회도 함께 사라집니다.",
    "설정은 robots.txt라는 규칙 파일에서 합니다. 다만 robots.txt는 '지켜 달라는 약속'이라서, 확실히 막아야 한다면 서버나 CDN 단계의 차단이 따로 필요합니다.",
  ],
  sections: [
    {
      heading: "왜 마케터·PM이 이 설정을 알아야 하나",
      blocks: [
        {
          type: "p",
          text: "AI 크롤러 설정은 보통 개발팀이나 보안팀이 정합니다. 그런데 이 설정 하나가 \"우리 브랜드가 AI 답변에 나오는가\"를 직접 좌우합니다. 저작권 걱정으로 AI 크롤러를 일괄 차단했더니, 학습뿐 아니라 검색 답변 노출까지 막혀 버리는 일이 생길 수 있습니다.",
        },
        {
          type: "p",
          text: "그래서 이 결정은 기술 문제이기 전에 사업 결정입니다. \"우리 콘텐츠가 AI 학습에 쓰이는 것을 허용할 것인가\"와 \"AI 검색 답변에 우리가 출처로 나오기를 원하는가\"는 서로 다른 질문이고, 각각 따로 답할 수 있습니다.",
        },
      ],
    },
    {
      heading: "주요 AI 크롤러 한눈에 보기",
      blocks: [
        {
          type: "p",
          text: "표의 '이름'은 크롤러가 방문할 때 자신을 밝히는 이름(user-agent)입니다. robots.txt에서 이 이름으로 규칙을 적습니다.",
        },
        {
          type: "table",
          head: ["이름", "회사", "용도"],
          rows: [
            ["GPTBot", "OpenAI", "모델 학습용 데이터 수집"],
            ["OAI-SearchBot", "OpenAI", "ChatGPT 검색 결과에 사이트 노출"],
            ["ChatGPT-User", "OpenAI", "ChatGPT 사용자가 요청할 때 방문"],
            ["ClaudeBot", "Anthropic", "모델 학습용 데이터 수집"],
            ["Claude-SearchBot", "Anthropic", "검색 결과 품질 향상용 수집"],
            ["Claude-User", "Anthropic", "사용자 요청 시 방문"],
            ["PerplexityBot", "Perplexity", "Perplexity 검색 결과에 사이트 노출"],
            ["Perplexity-User", "Perplexity", "사용자 요청 시 방문"],
            ["Google-Extended", "Google", "Gemini 학습·근거 활용 여부 제어용 표시"],
            ["Applebot-Extended", "Apple", "Apple 생성형 모델 학습 활용 여부 제어용 표시"],
            ["CCBot", "Common Crawl", "공개 웹 아카이브(여러 AI 학습 데이터의 출처)"],
          ],
        },
        {
          type: "p",
          text: "Google-Extended와 Applebot-Extended는 별도의 크롤러가 아니라 [robots.txt](/ko/blog/robots-txt)에 쓰는 '활용 여부 표시'입니다. 실제 방문은 Googlebot·Applebot이 하고, 이 표시는 가져간 데이터를 생성형 AI에 써도 되는지만 정합니다. 구글은 Google-Extended를 막아도 구글 검색 노출이나 순위에는 영향이 없다고 안내합니다.",
        },
      ],
    },
    {
      heading: "우리 회사에 맞는 정책 고르기",
      blocks: [
        {
          type: "table",
          head: ["목표", "학습용 크롤러", "검색·답변용 크롤러"],
          rows: [
            ["AI 검색 노출 최대화", "허용", "허용"],
            ["검색 답변에는 나오되 학습에는 안 쓰이게", "차단", "허용"],
            ["AI와 거리 두기", "차단", "차단"],
          ],
        },
        {
          type: "list",
          items: [
            "**발견이 곧 매출인 서비스**(무료 도구, 브랜드 블로그, 제품 소개 페이지): 첫 번째나 두 번째 선택이 일반적입니다.",
            "**콘텐츠 자체가 상품인 경우**(유료 기사, 회원 전용 자료): 학습용 차단을 검토하고, 유료 영역만 폴더 단위로 막는 방법도 있습니다.",
            "**세 번째 선택의 대가**: 검색·답변용까지 막으면 AI 답변에서 출처로 인용될 기회도 사라집니다. 경쟁사가 대신 인용될 수 있다는 점까지 고려해 결정하세요.",
          ],
        },
        {
          type: "callout",
          label: "결정 전에 확인",
          text: "이미 가져간 데이터는 robots.txt를 바꿔도 지워지지 않습니다. robots.txt는 앞으로의 방문에만 적용됩니다.",
        },
      ],
    },
    {
      heading: "실제 설정은 이렇게 생겼습니다",
      blocks: [
        {
          type: "p",
          text: "개발자가 직접 작성하겠지만, 어떤 모양인지 알아 두면 요청과 검토가 쉬워집니다. 아래는 '학습은 차단, 검색은 허용' 예시입니다. `Disallow: /`는 전부 막기, `Allow: /`는 전부 허용이라는 뜻입니다.",
        },
        {
          type: "code",
          text: "User-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: Google-Extended\nDisallow: /\n\nUser-agent: CCBot\nDisallow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: https://우리도메인.com/sitemap.xml",
        },
        {
          type: "p",
          text: "자주 놓치는 점이 하나 있습니다. 크롤러는 자기 이름이 적힌 규칙 묶음이 있으면 그것만 따르고, 모두에게 적용되는 `User-agent: *` 묶음은 무시합니다. 그래서 관리자 페이지처럼 모두에게 막아야 하는 경로는 이름별 묶음에도 반복해서 적어야 합니다.",
        },
      ],
    },
    {
      heading: "robots.txt만으로 부족한 경우",
      blocks: [
        {
          type: "list",
          items: [
            "**사용자 요청형 방문**: ChatGPT-User처럼 사용자가 시켜서 페이지를 여는 경우는 자동 수집과 다르게 robots.txt를 다룰 수 있다고 각 회사가 안내합니다. 최신 공식 문서를 확인하세요.",
            "**규칙을 무시하는 봇**: 이름을 숨기거나 robots.txt를 무시하는 수집 프로그램은 서버 방화벽이나 CDN의 봇 관리 기능으로만 막을 수 있습니다.",
            "**이름 사칭**: 크롤러 이름은 누구나 흉내 낼 수 있습니다. OpenAI 등은 크롤러의 IP 주소 범위를 공개하므로, 방문 기록을 분석할 때는 IP도 함께 대조해야 합니다.",
          ],
        },
        {
          type: "callout",
          label: "반대 상황도 있습니다",
          text: "Cloudflare 같은 CDN은 AI 크롤러를 한 번에 막는 기능을 제공하고, 설정에 따라 새로 추가한 도메인에 기본으로 켜질 수 있습니다. robots.txt는 열어 뒀는데 [AI 검색](/ko/blog/ai-search-citation)에 전혀 나오지 않는다면 CDN 설정을 확인해 달라고 요청하세요.",
        },
      ],
    },
    {
      heading: "개발자에게 보낼 요청과 확인 방법",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "우리가 고른 정책(예: 학습 차단, 검색 허용)을 robots.txt에 반영해 주세요.",
            "공통 차단 경로가 이름별 규칙 묶음에도 반복되어 있는지 확인해 주세요.",
            "CDN·방화벽의 AI 봇 차단 설정이 정책과 일치하는지 확인해 주세요.",
            "서버나 CDN 기록에서 허용한 크롤러가 실제로 방문하는지, 403 오류로 막히고 있지 않은지 확인해 주세요.",
            "구글 서치콘솔의 robots.txt 보고서에서 문법 오류가 없는지 확인해 주세요.",
          ],
        },
        {
          type: "callout",
          label: "요청 문구 예시",
          text: "“우리 콘텐츠는 AI 학습에는 쓰이지 않되, ChatGPT·Perplexity 같은 AI 검색 답변에는 노출되기를 원합니다. 학습용 크롤러는 차단, 검색용 크롤러는 허용하도록 robots.txt와 CDN 설정을 맞춰 주시고, 적용 후 방문 기록으로 확인 부탁드립니다.”",
        },
        {
          type: "p",
          text: "적용 후에는 주소창에서 `/robots.txt`를 직접 열어 보고, META_SCAN의 'AI 신호' 카드에서 주요 AI 검색 크롤러가 막혀 있지 않은지 확인하세요. 평소 쓰는 AI로 점검하려면 AI 크롤러 점검 프롬프트([Prompts](/ko/prompts))를 복사해 쓰면 됩니다. 크롤러 이름은 회사 정책에 따라 바뀌므로, 설정 전에 아래 공식 문서에서 최신 이름을 확인하세요.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "GPTBot을 막으면 이미 수집된 데이터도 지워지나요?",
      a: "아니요. robots.txt는 앞으로의 방문에만 적용됩니다. 이미 수집된 데이터의 처리는 각 회사의 정책을 따릅니다.",
    },
    {
      q: "Google-Extended를 막으면 구글 검색 순위가 떨어지나요?",
      a: "아니요. 구글은 Google-Extended가 구글 검색 노출과 순위에 영향을 주지 않는다고 안내합니다. 구글 검색의 AI 개요는 일반 검색 색인을 쓰며 Google-Extended와는 별개입니다.",
    },
    {
      q: "AI 봇 전체를 한 줄로 막을 수 있나요?",
      a: "robots.txt에는 'AI 봇 전체'를 뜻하는 지시어가 없어서 이름을 하나씩 적어야 합니다. 일괄 차단이 필요하다면 CDN의 봇 관리 기능이 관리하기 쉽습니다.",
    },
  ],
  related: ["ai-search-citation", "robots-txt", "llms-txt"],
  references: [
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
    {
      title: "Anthropic: Does Anthropic crawl data from the web?",
      url: "https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler",
    },
    { title: "Perplexity: Perplexity Crawlers", url: "https://docs.perplexity.ai/guides/bots" },
    {
      title: "Google Search Central: Google 크롤러 목록(Google-Extended 포함)",
      url: "https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers",
    },
    { title: "Apple: About Applebot", url: "https://support.apple.com/en-us/119829" },
  ],
};

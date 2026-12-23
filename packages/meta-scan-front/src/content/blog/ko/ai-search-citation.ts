import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "ai-search-citation",
  lang: "ko",
  title: "ChatGPT·AI 검색에 우리 사이트가 인용되게 하려면",
  description:
    "ChatGPT, Perplexity, 구글 AI 개요가 답을 쓸 때 우리 브랜드를 언급하고 출처로 달게 하려면 무엇이 필요할까요. 확인 순서와 개발자에게 요청할 체크리스트를 쉬운 말로 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  isHub: true,
  summary: [
    "AI 검색이 우리 사이트를 인용하려면 두 가지가 필요합니다. 먼저 **읽을 수 있어야** 하고(AI 회사의 수집 프로그램이 들어올 수 있고, 본문이 페이지에 바로 들어 있음), 그다음 **고를 이유가 있어야** 합니다(질문에 바로 답하는 문단, 근거, 작성자 정보).",
    "특별한 비법 태그는 없습니다. 구글은 AI 개요에 노출되기 위해 별도의 마크업이나 파일이 필요하지 않다고 안내하고, 다른 AI 검색도 결국 웹페이지를 읽어 답을 만듭니다. 기본기를 빠짐없이 갖추는 것이 가장 확실한 방법입니다.",
  ],
  sections: [
    {
      heading: "AI 검색은 어떻게 출처를 고르나",
      blocks: [
        {
          type: "p",
          text: "AI 검색 서비스는 대체로 비슷하게 동작합니다. 사용자가 질문하면 관련 웹페이지를 찾아 읽고, 내용을 요약해 답을 쓴 뒤, 근거가 된 페이지를 출처 링크로 붙입니다. 페이지를 찾는 방법은 두 가지입니다. 자체 **크롤러**(웹페이지를 자동으로 방문해 내용을 가져가는 프로그램)를 쓰거나, 구글·빙 같은 검색엔진의 **색인**(검색에 쓰려고 저장해 둔 페이지 목록)을 활용합니다.",
        },
        {
          type: "table",
          head: ["서비스", "페이지를 가져오는 방식", "우리가 확인할 것"],
          rows: [
            ["구글 AI 개요·AI 모드", "구글 검색 색인", "구글에 색인되어 있고 검색 미리보기 문구 표시가 허용되는가"],
            ["ChatGPT 검색", "OAI-SearchBot 크롤링 + 외부 검색 결과", "OAI-SearchBot을 막지 않는가, 빙에도 색인되어 있는가"],
            ["Perplexity", "PerplexityBot 크롤링", "PerplexityBot을 막지 않는가"],
            ["Claude 웹 검색", "Claude-SearchBot 등", "Anthropic 검색용 크롤러를 막지 않는가"],
          ],
        },
        {
          type: "p",
          text: "공통점은 분명합니다. 크롤러가 들어올 수 있고, 검색 색인에 올라가 있어야 후보가 됩니다. 후보가 된 다음에야 \"이 페이지가 질문에 대한 좋은 답인가\"를 따집니다. 이 글은 그 순서대로 네 단계를 설명합니다.",
        },
      ],
    },
    {
      heading: "1단계: AI가 읽을 수 있게 하기",
      blocks: [
        {
          type: "list",
          items: [
            "**AI 검색용 크롤러 허용**: 사이트의 출입 규칙 파일인 robots.txt에서 OAI-SearchBot, PerplexityBot, Claude-SearchBot을 막고 있지 않은지 확인합니다. AI 학습용 크롤러(GPTBot, ClaudeBot)와는 별개라서, 학습은 막고 검색 노출은 허용하는 설정도 가능합니다. 자세한 내용은 [AI 크롤러 허용·차단 설정](/ko/blog/ai-crawlers) 글에 있습니다.",
            "**보안 서비스 설정 확인**: robots.txt는 열려 있는데 Cloudflare 같은 CDN(사이트 앞단에서 속도와 보안을 맡는 서비스)의 봇 차단 기능이 AI 크롤러를 막는 경우가 있습니다.",
            "**본문이 페이지에 바로 들어 있기**: 화면을 그리는 프로그램(자바스크립트)이 실행된 뒤에야 본문이 나타나는 페이지는 크롤러에 따라 빈 페이지로 보일 수 있습니다.",
            "**미리보기 문구 허용**: 검색 결과에 본문 일부를 보여 주지 말라는 설정(`nosnippet`)을 걸면 구글은 그 페이지를 AI 개요의 근거로 쓰지 않습니다.",
          ],
        },
        {
          type: "callout",
          label: "쉽게 확인하는 법",
          text: "META_SCAN에 주소를 넣으면 AI 크롤러 차단 여부와 '자바스크립트 실행 전후 본문 차이'를 함께 보여 줍니다. 실행 전 본문이 거의 비어 있다면 개발자에게 서버 렌더링을 요청할 신호입니다.",
        },
      ],
    },
    {
      heading: "2단계: 검색 색인에 올라가게 하기",
      blocks: [
        {
          type: "p",
          text: "AI 검색의 상당수는 일반 검색 색인을 출발점으로 씁니다. 그래서 구글·빙 색인이 0인 사이트는 AI 답변에도 등장하기 어렵습니다. 아직 색인이 안 됐다면 [구글에 안 나올 때 확인할 7가지](/ko/blog/site-not-on-google)부터 해결하세요.",
        },
        {
          type: "list",
          items: [
            "구글 서치콘솔과 네이버 서치어드바이저에 사이트맵(페이지 목록 파일) 제출",
            "빙 웹마스터 도구에도 사이트 등록 (서치콘솔 계정에서 가져오기 가능)",
            "내용이 빈약한 페이지는 검색에서 빼서 사이트 전체 품질 유지",
          ],
        },
      ],
    },
    {
      heading: "3단계: 답이 되는 문단 쓰기",
      blocks: [
        {
          type: "p",
          text: "여기부터는 마케터·PM이 가장 크게 기여할 수 있는 영역입니다. AI는 질문에 맞는 부분을 페이지에서 잘라 와 요약합니다. 답이 글 중간에 흩어져 있으면 고르기 어렵고, 첫 문단에 정리되어 있으면 고르기 쉽습니다.",
        },
        {
          type: "list",
          items: [
            "**결론부터**: 글 첫머리에 질문에 대한 답을 두세 문장으로 씁니다.",
            "**질문형 소제목**: 고객이 실제로 묻는 문장을 소제목으로 씁니다. 영업·CS팀이 자주 받는 질문 목록이 좋은 출발점입니다.",
            "**구체적인 값**: '합리적인 요금' 대신 실제 요금제와 조건, '빠른 배송' 대신 실제 배송 기간을 씁니다.",
            "**표와 목록**: 비교와 절차는 문단보다 표와 번호 목록이 잘라 쓰기 좋습니다.",
            "**FAQ**: 본문에서 다루지 못한 짧은 질문을 끝에 모아 둡니다.",
          ],
        },
      ],
    },
    {
      heading: "4단계: 믿을 만하게 보이기",
      blocks: [
        {
          type: "p",
          text: "같은 답을 주는 페이지가 여러 개라면 AI는 더 믿을 만한 쪽을 출처로 고르려 합니다. 구글이 말하는 '유용하고 신뢰할 수 있는 콘텐츠' 기준과 거의 같습니다.",
        },
        {
          type: "list",
          items: [
            "누가 썼는지: 작성자 이름, 회사 소개 페이지, 연락처",
            "무엇에 근거했는지: 공식 자료 링크, 수치의 출처",
            "언제 썼는지: 작성일과 수정일 표시",
            "회사가 무엇인지: 모든 페이지에서 일관된 회사·서비스 이름과 설명",
          ],
        },
        {
          type: "p",
          text: "개발 쪽에서는 **구조화 데이터**로 이 정보를 기계가 읽기 쉬운 형태로 덧붙일 수 있습니다. 페이지에 \"이 글의 작성자는 누구, 작성일은 언제, 발행한 회사는 어디\"라는 꼬리표를 붙이는 것이라고 보면 됩니다. 인용을 보장하지는 않지만 오해를 줄여 줍니다. 기본 개념은 [JSON-LD 기초](/ko/blog/json-ld-basics) 글에 정리했습니다.",
        },
      ],
    },
    {
      heading: "인용됐는지 확인하고, 개발자에게 요청하기",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "고객이 할 법한 질문 몇 개를 ChatGPT 검색, Perplexity에 직접 입력하고 출처 목록에 우리 페이지가 있는지 기록합니다. 매달 같은 질문으로 반복하면 변화를 볼 수 있습니다.",
            "GA4 같은 분석 도구에서 `chatgpt.com`, `perplexity.ai`에서 들어온 방문을 확인합니다.",
            "구글 서치콘솔 실적 보고서에는 AI 개요 노출도 일반 검색 노출에 합산되어 표시됩니다.",
          ],
        },
        {
          type: "p",
          text: "개발자에게는 아래 내용을 요청하면 됩니다. 평소 쓰는 AI로 먼저 점검해 보고 싶다면 AI 발견 가능성 점검 프롬프트([Prompts](/ko/prompts))를 복사해 쓰세요.",
        },
        {
          type: "list",
          items: [
            "robots.txt와 CDN 봇 차단 설정에서 OAI-SearchBot, PerplexityBot, Claude-SearchBot이 허용되어 있는지 확인해 주세요.",
            "서버나 CDN 기록에서 이 크롤러들이 실제로 방문하고 있는지, 차단(403 오류)되고 있지 않은지 확인해 주세요.",
            "주요 페이지의 본문이 자바스크립트 없이도 HTML에 들어 있는지 확인해 주세요.",
            "nosnippet 같은 미리보기 제한 설정이 걸려 있지 않은지 확인해 주세요.",
            "Organization·Article 구조화 데이터를 추가할 수 있는지 검토해 주세요.",
          ],
        },
        {
          type: "callout",
          label: "요청 문구 예시",
          text: "“ChatGPT·Perplexity 같은 AI 검색 답변에 우리 페이지가 출처로 나오게 하려고 합니다. 위 다섯 항목의 현재 상태를 알려 주시고, 막혀 있는 부분이 있으면 수정 범위를 알려 주세요.”",
        },
      ],
    },
  ],
  faq: [
    {
      q: "AI 검색에 인용되면 방문자가 늘어나나요?",
      a: "출처 링크를 누르는 사용자가 생기므로 방문으로 이어질 수 있습니다. 다만 답을 이미 받은 사용자는 클릭하지 않는 경우도 많아서, 방문 수와 함께 '브랜드가 언급되는지'도 같이 보는 것이 좋습니다.",
    },
    {
      q: "GPTBot을 막으면 ChatGPT 검색에도 안 나오나요?",
      a: "OpenAI는 GPTBot(학습용)과 OAI-SearchBot(검색용)을 따로 운영합니다. GPTBot만 막고 OAI-SearchBot을 허용하면 학습에는 쓰이지 않으면서 검색 결과에는 나올 수 있습니다.",
    },
    {
      q: "AI 검색용으로 글을 따로 써야 하나요?",
      a: "아니요. 사람이 읽기에 결론이 분명하고 근거가 있는 글이 AI에게도 좋은 글입니다. AI만을 위해 키워드를 반복하거나 숨긴 텍스트를 넣는 방식은 검색엔진 정책 위반이 될 수 있습니다.",
    },
  ],
  related: ["seo-aeo-geo", "ai-crawlers", "json-ld-basics", "llms-txt"],
  references: [
    {
      title: "Google Search Central: AI 기능과 웹사이트",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    {
      title: "Google Search Central: 유용하고 신뢰할 수 있는 사용자 중심 콘텐츠 만들기",
      url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
    { title: "Perplexity: Perplexity Crawlers", url: "https://docs.perplexity.ai/guides/bots" },
    { title: "Bing Webmaster Tools", url: "https://www.bing.com/webmasters" },
  ],
};

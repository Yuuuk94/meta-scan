import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "seo-aeo-geo",
  lang: "ko",
  title: "SEO·AEO·GEO 차이: 마케터·PM을 위한 정리",
  description:
    "우리 브랜드가 구글 검색과 ChatGPT·Perplexity·AI 개요 답변에 나오려면 무엇이 필요할까요. SEO·AEO·GEO의 차이와 겹치는 부분, 개발자에게 요청할 체크리스트까지 쉬운 말로 정리했습니다.",
  publishedAt: "2026-11-10",
  updatedAt: "2026-12-22",
  hub: "basics",
  summary: [
    "**SEO**(검색엔진 최적화)는 구글·네이버 검색 결과 목록에 우리 페이지가 나오게 하는 일입니다. **AEO**(답변엔진 최적화)와 **GEO**(생성형 엔진 최적화)는 ChatGPT, Perplexity, 구글 AI 개요처럼 **답을 직접 써 주는 서비스** 안에 우리 브랜드와 페이지가 언급·인용되게 하는 일입니다.",
    "세 가지는 별개의 프로젝트가 아니라 층층이 쌓인 관계입니다. AI 답변 서비스도 결국 웹페이지를 읽고 검색 색인을 활용하기 때문에, SEO 기본기가 무너져 있으면 AEO·GEO에 들인 노력도 효과를 내기 어렵습니다.",
    "이 글은 세 용어를 쉬운 말로 풀고, 마케터·PM이 직접 확인할 수 있는 것과 개발자에게 요청해야 하는 것을 나눠 정리합니다.",
  ],
  sections: [
    {
      heading: "왜 지금 이 세 단어를 알아야 하나",
      blocks: [
        {
          type: "p",
          text: "예전에는 \"검색 결과 첫 페이지에 나오는가\"만 물으면 됐습니다. 지금은 고객이 구글 검색창 대신 ChatGPT나 Perplexity에 \"○○ 추천해 줘\", \"○○와 △△ 차이가 뭐야\"라고 묻고, AI가 써 준 답을 읽고 끝내는 경우가 생겼습니다. 구글 검색 결과 맨 위에 AI가 요약한 답(AI 개요)이 먼저 보이기도 합니다.",
        },
        {
          type: "p",
          text: "그래서 마케터와 PM이 챙겨야 할 질문이 두 개로 늘었습니다. 하나는 \"검색 결과에 우리 페이지가 나오는가\", 다른 하나는 \"AI가 답을 쓸 때 우리 브랜드를 언급하고 우리 페이지를 출처로 달아 주는가\"입니다. 앞의 질문이 SEO, 뒤의 질문이 AEO·GEO의 영역입니다.",
        },
        {
          type: "callout",
          label: "한 줄 요약",
          text: "SEO는 '목록에 나오기', AEO·GEO는 '답 안에 들어가기'입니다. 둘 다 출발점은 같습니다. 검색엔진과 AI가 우리 페이지를 읽을 수 있어야 합니다.",
        },
      ],
    },
    {
      heading: "세 가지를 쉬운 말로 비교하면",
      blocks: [
        {
          type: "table",
          head: ["구분", "목표", "결과가 보이는 곳", "마케터가 던질 질문"],
          rows: [
            ["SEO", "검색 결과 상위 노출과 클릭", "구글·네이버 검색 결과 목록", "검색엔진이 우리 페이지를 찾고 이해하는가?"],
            ["AEO", "질문에 대한 '답'으로 채택", "추천 스니펫, AI 답변, 음성 비서", "우리 페이지가 질문에 바로 답하는가?"],
            ["GEO", "생성형 AI 답변에 언급·인용", "ChatGPT, Perplexity, 구글 AI 개요", "AI가 우리 콘텐츠를 믿고 출처로 쓸 만한가?"],
          ],
        },
        {
          type: "p",
          text: "용어 몇 가지를 먼저 풀어 두겠습니다. **크롤러**는 검색엔진이나 AI 회사가 웹페이지를 자동으로 방문해 내용을 가져가는 프로그램입니다. **색인**(인덱스)은 크롤러가 가져온 페이지를 검색에 쓸 수 있도록 저장해 둔 거대한 목록입니다. 색인에 없는 페이지는 검색 결과에도, 대부분의 AI 답변에도 나오기 어렵습니다.",
        },
        {
          type: "p",
          text: "AEO와 GEO는 경계가 흐릿해서 업계에서도 섞어 씁니다. 대략 AEO는 \"질문-답 구조로 바로 답해 주는가\"에, GEO는 \"생성형 AI가 여러 출처 중에서 우리를 고를 만한가\"에 무게를 둔다고 이해하면 충분합니다.",
        },
      ],
    },
    {
      heading: "SEO: 여전히 모든 것의 바닥",
      blocks: [
        {
          type: "p",
          text: "구글은 AI 개요 같은 AI 기능에 노출되기 위해 별도의 특별한 작업이 필요하지 않고, 일반 검색에 적용되는 SEO 기본 원칙이 그대로 적용된다고 안내합니다. 다른 AI 검색 서비스도 자체 크롤러로 웹을 읽거나 검색 색인을 활용합니다. 결국 검색엔진이 못 읽는 페이지는 AI도 읽기 어렵습니다.",
        },
        {
          type: "list",
          items: [
            "**크롤링**: 사이트 입구의 규칙 파일(robots.txt)이 검색엔진을 막고 있지 않은가",
            "**색인**: 페이지에 '검색에 넣지 마세요' 표시([noindex](/ko/blog/noindex-check))가 실수로 들어가 있지 않은가, 페이지 목록 파일(사이트맵)이 있는가",
            "**이해**: 페이지마다 제목(title)과 요약 문구(description)가 서로 다르게 쓰여 있는가",
            "**경험**: 모바일에서 잘 보이고 너무 느리지 않은가",
          ],
        },
        {
          type: "p",
          text: "검색에 아예 안 나오는 상황이라면 AEO·GEO 이야기를 하기 전에 [구글에 안 나올 때 확인할 7가지](/ko/blog/site-not-on-google)부터 해결하는 것이 순서입니다.",
        },
      ],
    },
    {
      heading: "AEO·GEO: 답이 되고, 믿을 만해 보이기",
      blocks: [
        {
          type: "p",
          text: "사람들은 AI에게 문장으로 묻습니다. AI는 질문에 맞는 부분을 여러 페이지에서 골라 요약하고, 근거가 된 페이지를 출처로 붙입니다. 이때 고르기 쉬운 페이지에는 공통점이 있습니다.",
        },
        {
          type: "list",
          items: [
            "**결론이 앞에 있다**: 글 첫머리 두세 문장에 질문에 대한 답이 있습니다.",
            "**질문 단위로 나뉘어 있다**: 고객이 실제로 묻는 문장을 소제목과 FAQ로 씁니다.",
            "**구체적이다**: '합리적인 가격' 대신 실제 가격·조건·수치를 씁니다.",
            "**누가, 언제, 무엇을 근거로 썼는지 보인다**: 작성자, 작성일·수정일, 공식 자료 링크가 있습니다.",
            "**AI 검색용 크롤러를 막지 않는다**: OpenAI의 OAI-SearchBot, Perplexity의 PerplexityBot 같은 크롤러가 들어올 수 있습니다.",
          ],
        },
        {
          type: "p",
          text: "AI가 출처를 고르는 과정과 확인 방법은 [AI 검색에 인용되게 하려면](/ko/blog/ai-search-citation) 글에 단계별로 정리했습니다. AI를 위한 안내 파일인 [llms.txt](/ko/blog/llms-txt)도 있지만 아직 효과가 검증된 단계는 아니므로, 위 다섯 가지를 먼저 챙기는 것이 좋습니다.",
        },
      ],
    },
    {
      heading: "마케터·PM이 직접 해 볼 수 있는 확인",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "구글 검색창에 `site:우리도메인.com`을 입력해 우리 페이지가 대략 얼마나 검색에 올라가 있는지 봅니다.",
            "고객이 실제로 할 법한 질문 3~5개를 정해 ChatGPT, Perplexity, 구글에 똑같이 물어보고, 우리 브랜드가 언급되는지와 출처 링크에 우리 페이지가 있는지 기록합니다.",
            "경쟁사가 언급된다면 그 출처 페이지를 열어 우리 페이지와 무엇이 다른지(결론 위치, 구체성, 작성자 정보) 비교합니다.",
            "META_SCAN에 주요 페이지 주소를 넣어 기본 SEO, 색인, AI 신호 항목이 통과·경고·실패 중 무엇인지 확인합니다.",
          ],
        },
        {
          type: "p",
          text: "평소 쓰는 AI에게 점검을 맡기고 싶다면 복사해서 쓰는 AI 점검 프롬프트([Prompts](/ko/prompts))를 그대로 붙여 넣어 보세요. 페이지 주소만 바꾸면 SEO·AEO·GEO 항목별 체크리스트를 받을 수 있습니다.",
        },
      ],
    },
    {
      heading: "개발자에게 요청할 체크리스트",
      blocks: [
        {
          type: "p",
          text: "아래는 개발 담당자에게 그대로 전달해도 되는 요청 목록입니다. 무엇을 확인해 달라는지 분명하게 적어 두면 주고받는 시간이 줄어듭니다.",
        },
        {
          type: "list",
          items: [
            "robots.txt가 Googlebot과 AI 검색용 크롤러(OAI-SearchBot, PerplexityBot, Claude-SearchBot)를 막고 있지 않은지 확인해 주세요.",
            "공개 페이지에 noindex가 실수로 들어가 있지 않은지, sitemap.xml이 있고 서치콘솔에 제출되어 있는지 확인해 주세요.",
            "페이지마다 title과 meta description이 서로 다르게 들어가 있는지 확인해 주세요.",
            "본문이 자바스크립트 실행 없이도 HTML에 들어 있는지(서버 렌더링 또는 정적 생성) 확인해 주세요.",
            "Organization·Article 같은 구조화 데이터(JSON-LD)를 넣을 수 있는지 검토해 주세요.",
          ],
        },
        {
          type: "callout",
          label: "요청 문구 예시",
          text: "“우리 사이트가 구글 검색과 AI 답변(ChatGPT·Perplexity·AI 개요)에 잘 읽히는지 점검하려고 합니다. 위 다섯 항목의 현재 상태를 알려 주시고, 막혀 있는 항목이 있으면 수정에 필요한 작업량을 알려 주세요.”",
        },
      ],
    },
  ],
  faq: [
    {
      q: "SEO를 잘하면 AEO·GEO는 따로 안 해도 되나요?",
      a: "기본은 상당 부분 겹치지만 완전히 같지는 않습니다. 결론을 앞에 두는 글 구조, 작성자·출처 같은 신뢰 신호, AI 검색용 크롤러 허용 여부는 따로 챙겨야 합니다.",
    },
    {
      q: "AI 답변에 우리 브랜드가 나오는지 어떻게 확인하나요?",
      a: "가장 간단한 방법은 고객이 할 법한 질문을 ChatGPT나 Perplexity에 직접 해 보고 출처 링크를 확인하는 것입니다. 분석 도구에서 chatgpt.com, perplexity.ai에서 들어온 방문을 보는 방법도 있습니다.",
    },
    {
      q: "GEO는 유행어일 뿐인가요?",
      a: "용어는 새롭지만 다루는 문제는 실제입니다. 답을 직접 받는 사용자가 생기면서 검색 순위뿐 아니라 AI 답변 안에 들어가는지도 중요해졌습니다. 다만 비법이 따로 있는 것은 아니고, 읽히는 사이트와 답이 분명한 글이라는 기본에서 출발합니다.",
    },
  ],
  related: ["site-not-on-google", "llms-txt", "og-tags-preview"],
  references: [
    {
      title: "Google Search Central: 검색엔진 최적화(SEO) 기본 가이드",
      url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
    },
    {
      title: "Google Search Central: AI 기능과 웹사이트",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    {
      title: "Google Search Central: 유용하고 신뢰할 수 있는 사용자 중심 콘텐츠 만들기",
      url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
    },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
  ],
};

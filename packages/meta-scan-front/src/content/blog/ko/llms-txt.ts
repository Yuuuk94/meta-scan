import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "llms-txt",
  lang: "ko",
  title: "llms.txt란? 만드는 법과 기대해도 되는 것",
  description:
    "llms.txt는 AI에게 우리 사이트의 핵심 페이지를 소개하는 안내문 파일입니다. 무엇인지, 만들면 AI 답변 노출이 늘어나는지, 개발자에게 어떻게 요청하는지 과장 없이 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  summary: [
    "llms.txt는 사이트 주소 뒤에 `/llms.txt`로 두는 짧은 텍스트 파일입니다. AI에게 \"우리 사이트는 무엇이고, 중요한 페이지는 여기 있다\"고 소개하는 **안내문**입니다. 2024년 9월 Answer.AI의 제러미 하워드가 제안했습니다.",
    "만드는 비용은 작고 손해 볼 것도 없습니다. 다만 아직 공식 표준이 아니고, 주요 AI 검색이 이 파일을 노출이나 인용에 쓴다고 공식적으로 밝힌 곳은 드뭅니다. 'AI 노출을 올리는 비법'으로 기대하기보다 '있으면 좋은 보조 신호'로 보는 것이 정확합니다.",
  ],
  sections: [
    {
      heading: "llms.txt를 쉬운 말로 설명하면",
      blocks: [
        {
          type: "p",
          text: "웹페이지에는 메뉴, 배너, 광고, 화면을 그리는 프로그램 코드처럼 본문과 상관없는 요소가 많습니다. AI가 답을 만들 때 한 번에 읽을 수 있는 분량에는 한계가 있어서, 사이트 전체를 그대로 읽는 것은 효율이 떨어집니다.",
        },
        {
          type: "p",
          text: "llms.txt의 아이디어는 간단합니다. 사람이 보는 웹페이지와 별도로, AI가 읽기 좋은 짧은 소개와 핵심 페이지 목록을 한 파일에 정리해 두자는 것입니다. 회사 안내 데스크에 놓인 '처음 오신 분을 위한 안내 책자'와 비슷합니다. 이름의 LLM은 ChatGPT·Claude 같은 AI의 바탕이 되는 '대규모 언어 모델'을 뜻합니다.",
        },
        {
          type: "callout",
          label: "자주 헷갈리는 점",
          text: "llms.txt는 AI를 막거나 허용하는 파일이 아닙니다. 접근 허용·차단은 robots.txt가 맡고, llms.txt는 소개만 합니다. AI 크롤러 허용·차단은 [AI 크롤러 설정 가이드](/ko/blog/ai-crawlers)를 참고하세요.",
        },
      ],
    },
    {
      heading: "어떻게 생겼나: 정해진 순서",
      blocks: [
        {
          type: "p",
          text: "llmstxt.org의 제안 형식은 아래 순서를 따릅니다. 마크다운이라는 간단한 문서 표기법으로 쓰는데, `#`은 큰 제목, `>`는 요약 문장, `-`는 목록이라는 정도만 알면 읽을 수 있습니다.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "`# 사이트 이름` (큰 제목, 필수)",
            "`> 한두 문장 요약` (사이트가 무엇인지)",
            "사이트에 대한 추가 설명 문단 (선택)",
            "`## 묶음 이름` 아래에 `- [페이지 제목](주소): 한 줄 설명` 형식의 목록",
            "`## Optional` 묶음: 분량이 부족할 때 건너뛰어도 되는 페이지",
          ],
        },
        {
          type: "code",
          text: "# META_SCAN.BIZ\n\n> 무료 SEO/AEO/GEO 분석기. URL 하나로 메타 태그, robots.txt,\n> 사이트맵, 구조화 데이터, AI 신호, Lighthouse 점수를 확인합니다.\n\n## Tool\n\n- [META_SCAN.BIZ](https://meta-scan.biz/ko): 분석기 홈\n\n## Blog\n\n- [robots.txt 확인하는 법](https://meta-scan.biz/ko/blog/robots-txt): 문법과 흔한 실수\n\n## Optional\n\n- [이용약관](https://meta-scan.biz/ko/terms)",
        },
      ],
    },
    {
      heading: "마케터·PM이 맡을 부분: 무엇을 넣을지 고르기",
      blocks: [
        {
          type: "p",
          text: "파일을 서버에 올리는 일은 개발자 몫이지만, **무엇을 넣을지**는 사업을 가장 잘 아는 사람이 정해야 합니다. 이 작업 자체가 \"우리 사이트에서 가장 중요한 페이지는 무엇인가\"를 정리하는 기회가 됩니다.",
        },
        {
          type: "list",
          items: [
            "**한두 문장 요약**: 우리 회사·서비스를 처음 듣는 사람에게 설명하는 문장을 씁니다. 홈페이지나 회사 소개와 표현을 맞춥니다.",
            "**핵심 페이지 10~30개**: 제품·요금·자주 묻는 질문·회사 소개·대표 가이드처럼 고객이 실제로 찾는 페이지를 고릅니다. 전부 나열하면 안내문의 의미가 사라집니다.",
            "**페이지마다 한 줄 설명**: AI가 어떤 페이지를 볼지 판단할 수 있도록 무엇이 있는 페이지인지 적습니다.",
            "**뺄 것**: 로그인, 장바구니, 내부 검색 결과처럼 AI가 볼 필요 없는 페이지는 넣지 않습니다.",
          ],
        },
      ],
    },
    {
      heading: "만들 때 흔한 실수",
      blocks: [
        {
          type: "table",
          head: ["실수", "문제", "해결"],
          rows: [
            ["`/llms.txt` 주소가 홈페이지를 보여 줌", "파일이 있는 것처럼 보이지만 실제로는 없음", "주소창에서 열었을 때 텍스트만 나오는지 확인"],
            ["모든 페이지를 다 나열", "요약의 의미가 사라짐", "핵심 페이지 10~30개로 추리기"],
            ["링크 설명 없음", "AI가 어떤 페이지를 볼지 판단 못 함", "`: 설명` 한 줄씩 붙이기"],
            ["내용이 오래됨", "없어진 페이지를 안내", "사이트맵처럼 배포할 때 자동 생성"],
          ],
        },
        {
          type: "callout",
          label: "META_SCAN의 경우",
          text: "META_SCAN도 처음에는 `/llms.txt`로 들어가면 파일 대신 홈 화면이 떴습니다. 파일이 없는데 사이트가 모든 주소를 받아 홈을 보여 줬기 때문입니다. 만든 뒤에는 꼭 주소창에서 직접 열어 보세요.",
        },
      ],
    },
    {
      heading: "어디까지 기대해도 되나",
      blocks: [
        {
          type: "p",
          text: "솔직하게 말하면, llms.txt를 둔다고 [AI 검색 인용](/ko/blog/ai-search-citation)이 늘어난다는 근거는 아직 약합니다. 구글은 AI 개요 같은 AI 기능에 노출되기 위해 별도의 AI용 텍스트 파일이나 특별한 마크업이 필요하지 않다고 안내합니다.",
        },
        {
          type: "p",
          text: "그럼에도 만들 이유는 있습니다. 개발 도구나 AI 에이전트처럼 사이트 문서를 직접 읽어 가는 도구에서 이 파일을 활용하는 경우가 있고, 만드는 비용이 거의 없습니다. 무엇보다 핵심 페이지를 정리하는 과정이 SEO와 콘텐츠 전략에도 그대로 도움이 됩니다.",
        },
        {
          type: "p",
          text: "AI 답변 노출에 더 큰 영향을 주는 것은 따로 있습니다. AI 검색용 크롤러를 [robots.txt](/ko/blog/robots-txt)에서 막지 않는 것, 본문이 페이지에 바로 들어 있는 것, 질문에 바로 답하는 문단과 FAQ, 구조화 데이터입니다. 전체 우선순위는 [SEO·AEO·GEO 차이](/ko/blog/seo-aeo-geo) 글에서 볼 수 있습니다.",
        },
      ],
    },
    {
      heading: "개발자에게 요청하기",
      blocks: [
        {
          type: "list",
          items: [
            "사이트 루트에 `/llms.txt`를 만들어 주세요. 내용(요약 문장과 핵심 페이지 목록)은 첨부한 문서를 써 주세요.",
            "주소창에서 열었을 때 홈페이지가 아니라 텍스트 파일이 나오는지(content-type `text/plain`) 확인해 주세요.",
            "페이지가 자주 늘어나는 사이트라면 사이트맵처럼 배포할 때 자동으로 갱신되게 해 주세요.",
          ],
        },
        {
          type: "callout",
          label: "요청 문구 예시",
          text: "“AI 도구가 우리 사이트를 빠르게 이해할 수 있도록 llms.txt를 추가하려고 합니다. 들어갈 내용은 첨부 문서로 정리했습니다. 루트 주소에 텍스트 파일로 올려 주시고, 가능하면 배포 때 자동 갱신되게 해 주세요.”",
        },
        {
          type: "p",
          text: "META_SCAN의 'AI 신호' 카드는 AI 크롤러 차단 여부, 구조화 데이터, FAQ처럼 AI 답변 노출에 더 직접적인 항목을 확인합니다. llms.txt가 제대로 열리는지까지 함께 보고 싶다면 AI 점검 프롬프트([Prompts](/ko/prompts))를 복사해 평소 쓰는 AI에 붙여 넣으세요. llms.txt와 AI 크롤러 설정을 한 번에 점검해 줍니다.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "llms.txt가 없으면 AI 검색에 안 나오나요?",
      a: "아니요. 대부분의 AI 검색은 일반 웹페이지를 읽어 답변을 만듭니다. llms.txt는 있으면 도움이 될 수 있는 보조 신호이고, 없다고 불이익이 있다는 근거는 없습니다.",
    },
    {
      q: "robots.txt와 무엇이 다른가요?",
      a: "robots.txt는 크롤러에게 접근 허용·차단을 알려 주는 규칙 파일이고, llms.txt는 AI에게 사이트 내용을 요약해 안내하는 문서입니다. llms.txt에는 차단 기능이 없습니다.",
    },
    {
      q: "llms-full.txt는 무엇인가요?",
      a: "링크 대신 핵심 문서의 본문 전체를 한 파일에 합쳐 둔 변형입니다. 문서가 많은 개발 도구 사이트에서 주로 씁니다. 일반 회사·서비스 사이트라면 llms.txt 하나로 충분합니다.",
    },
  ],
  related: ["robots-txt", "seo-aeo-geo"],
  references: [
    { title: "llmstxt.org: The /llms.txt file (제안 원문)", url: "https://llmstxt.org/" },
    {
      title: "Google Search Central: AI 기능과 웹사이트",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
  ],
};

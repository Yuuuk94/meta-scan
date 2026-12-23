import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "robots-txt",
  lang: "ko",
  title: "robots.txt 한 줄 때문에 검색에서 사라지지 않으려면",
  description:
    "robots.txt 설정 하나로 사이트 전체가 구글과 AI 답변에서 빠질 수 있습니다. 마케터·PM이 직접 확인하는 법, 흔한 사고 5가지, 개발자에게 보낼 요청 문구를 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "indexing",
  summary: [
    "robots.txt는 사이트 주소 맨 뒤에 `/robots.txt`를 붙이면 누구나 볼 수 있는 짧은 안내문입니다. 구글 같은 검색엔진과 ChatGPT 같은 AI 서비스의 수집 프로그램(크롤러)에게 \"여기는 들어와도 되고, 여기는 들어오지 마세요\"라고 알려줍니다.",
    "이 파일에 한 줄이 잘못 들어가면 캠페인 랜딩 페이지나 상품 페이지가 통째로 검색과 AI 답변에서 빠집니다. 문법을 외울 필요는 없고, 무엇을 확인하고 개발자에게 무엇을 물어볼지만 알면 됩니다.",
  ],
  sections: [
    {
      heading: "왜 마케터·PM이 robots.txt를 알아야 하나",
      blocks: [
        {
          type: "p",
          text: "검색엔진과 AI 서비스는 사람이 아니라 크롤러라는 자동 프로그램으로 웹페이지를 읽어 갑니다. 크롤러는 사이트에 들어오기 전에 가장 먼저 robots.txt를 확인하고, 거기서 막힌 경로는 읽지 않습니다. 읽지 못한 페이지는 검색 결과에 제대로 나오기 어렵고, AI 답변의 출처로 인용될 기회도 줄어듭니다.",
        },
        {
          type: "p",
          text: "문제는 이 파일이 대개 개발 과정에서 만들어지고, 바뀌어도 화면에는 아무 변화가 없다는 점입니다. 사이트는 평소처럼 잘 열리는데 몇 주 뒤 유입이 줄어서야 원인을 찾게 됩니다. 그래서 출시나 리뉴얼 직후에 한 번, 유입이 이상하게 떨어졌을 때 한 번 직접 열어 보는 습관이 가장 싸고 확실한 예방책입니다.",
        },
        {
          type: "callout",
          label: "핵심",
          text: "robots.txt는 '들어오지 말라'는 출입 안내입니다. '검색 결과에 보여주지 말라'는 지시는 noindex라는 별도의 표시가 담당합니다. 이 둘을 헷갈리는 것이 가장 흔한 사고의 출발점입니다.",
        },
      ],
    },
    {
      heading: "3분 안에 직접 확인하는 방법",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "브라우저 주소창에 `우리도메인.com/robots.txt`를 입력합니다. 짧은 텍스트가 보이면 파일이 있는 것이고, '페이지를 찾을 수 없음(404)'이 나오면 파일이 없는 것입니다. 파일이 없으면 구글은 제한 없이 모두 읽어 갑니다.",
            "`User-agent: *` 아래에 `Disallow: /`처럼 슬래시 하나만 있는 줄이 있는지 봅니다. 이 조합은 '모든 크롤러는 사이트 전체에 들어오지 말라'는 뜻이라, 운영 사이트에 있다면 즉시 개발자에게 알려야 합니다.",
            "구글 서치콘솔(구글이 우리 사이트를 어떻게 보는지 알려주는 무료 관리 도구)의 설정 > robots.txt 보고서에서 구글이 마지막으로 가져간 버전과 오류 여부를 확인합니다.",
            "특정 페이지가 막혔는지 궁금하면 서치콘솔 상단의 URL 검사에 그 주소를 넣고 '크롤링 허용 여부'를 봅니다.",
          ],
        },
        {
          type: "p",
          text: "META_SCAN에 주소를 넣으면 robots.txt를 가장 먼저 읽고, 입력한 페이지가 막혀 있으면 그 자리에서 알려줍니다. 파일을 해석하는 법을 몰라도 '허용인지 차단인지'를 바로 확인할 수 있습니다.",
        },
      ],
    },
    {
      heading: "실제로 자주 일어나는 사고 5가지",
      blocks: [
        { type: "h3", text: "1. 개발용 차단 설정이 운영 사이트에 남음" },
        {
          type: "p",
          text: "개발 중인 테스트 사이트가 검색에 노출되지 않도록 `Disallow: /`를 넣어 두었다가, 정식 오픈 때 그대로 따라 올라가는 경우입니다. 리뉴얼 직후 유입이 급감했다면 가장 먼저 의심할 원인입니다.",
        },
        { type: "h3", text: "2. 검색 결과에서 빼려고 robots.txt를 씀" },
        {
          type: "p",
          text: "robots.txt로 막은 페이지도 다른 곳에서 링크가 걸려 있으면 설명 없이 주소만 검색 결과에 남을 수 있습니다. 구글이 안을 읽지 못하니 '빼 달라'는 표시도 보지 못하기 때문입니다. 검색 결과에서 확실히 빼려면 robots.txt는 열어 두고 페이지에 noindex를 넣어야 합니다. 자세한 차이는 [noindex 확인하는 법](/ko/blog/noindex-check)에 정리했습니다.",
        },
        { type: "h3", text: "3. 디자인·기능 파일 폴더를 막음" },
        {
          type: "p",
          text: "화면 모양과 동작을 담당하는 파일(CSS·자바스크립트)이 들어 있는 폴더를 막으면, 구글은 페이지를 사람이 보는 모습대로 그리지 못합니다. 그 결과 본문이 비어 있거나 모바일에서 깨진 페이지로 잘못 판단할 수 있습니다.",
        },
        { type: "h3", text: "4. 슬래시 하나 차이로 범위가 달라짐" },
        {
          type: "p",
          text: "`Disallow: /event`는 `/event/` 폴더뿐 아니라 `/event-2026`, `/events`처럼 같은 글자로 시작하는 모든 주소를 막습니다. 특정 폴더만 막으려던 것인지 개발자와 함께 확인할 가치가 있습니다. 또 주소의 대소문자도 구분합니다.",
        },
        { type: "h3", text: "5. 서버 오류로 파일이 열리지 않음" },
        {
          type: "p",
          text: "robots.txt 주소가 '없음(404)'이면 괜찮지만, 서버 오류(500번대)를 내면 구글은 사이트 전체 수집을 일시적으로 멈출 수 있습니다. 파일이 '있는데 열리지 않는' 상태가 '없는' 상태보다 위험합니다.",
        },
      ],
    },
    {
      heading: "AI 답변에 나오고 싶다면: AI 크롤러 설정",
      blocks: [
        {
          type: "p",
          text: "AI 회사들도 각자 이름이 붙은 크롤러를 운영하고, 대부분 robots.txt를 따른다고 공식 문서에 밝히고 있습니다. 같은 회사라도 **모델 학습용**과 **검색·답변용** 크롤러가 나뉘어 있다는 점이 중요합니다. 학습에는 쓰이고 싶지 않더라도 답변 출처로는 노출되고 싶다면, 두 종류를 구분해서 설정해야 합니다.",
        },
        {
          type: "table",
          head: ["크롤러 이름", "회사", "용도"],
          rows: [
            ["GPTBot", "OpenAI", "모델 학습용 수집"],
            ["OAI-SearchBot", "OpenAI", "ChatGPT 검색 결과 노출"],
            ["ClaudeBot", "Anthropic", "모델 학습용 수집"],
            ["PerplexityBot", "Perplexity", "Perplexity 검색 결과 노출"],
            ["Google-Extended", "Google", "Gemini 학습 사용 여부 제어 (구글 검색 노출과는 무관)"],
          ],
        },
        {
          type: "code",
          text: "# 예시: 학습용은 막고, 검색·답변용은 허용\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: OAI-SearchBot\nAllow: /",
        },
        {
          type: "p",
          text: "크롤러 이름과 정책은 바뀔 수 있으니 결정 전에 각 회사의 공식 문서를 확인하세요. 크롤러별 차이는 [AI 크롤러 정리](/ko/blog/ai-crawlers)에서, AI 답변에 인용되는 조건은 [AI 검색 인용](/ko/blog/ai-search-citation) 글에서 더 자세히 다룹니다.",
        },
      ],
    },
    {
      heading: "개발자에게 보낼 확인 요청",
      blocks: [
        {
          type: "p",
          text: "아래 항목을 그대로 복사해 요청하면 됩니다. 답을 받을 때는 '예/아니오'와 함께 실제 robots.txt 내용을 같이 받아 두면 다음 점검 때 비교하기 쉽습니다.",
        },
        {
          type: "list",
          items: [
            "운영 사이트 robots.txt에 `User-agent: *` 아래 `Disallow: /`가 없는지 확인해 주세요.",
            "개발·테스트 환경과 운영 환경의 robots.txt가 분리돼 있고, 배포 후 운영 버전이 실제로 적용되는지 확인해 주세요.",
            "CSS·자바스크립트·이미지 폴더가 막혀 있지 않은지 확인해 주세요.",
            "robots.txt 주소가 정상(200)으로 열리는지, 서버 오류가 나지 않는지 확인해 주세요.",
            "맨 아래에 `Sitemap: https://우리도메인.com/sitemap.xml` 줄이 있는지 확인해 주세요.",
            "AI 크롤러(OAI-SearchBot, PerplexityBot 등)가 우리 회사 방침에 맞게 허용·차단돼 있는지 알려 주세요.",
          ],
        },
        {
          type: "p",
          text: "요청 문구를 상황에 맞게 다듬고 싶다면 AI 프롬프트 모음(상단 메뉴의 Prompts, `/ko/prompts`)에서 바로 복사해 쓸 수 있는 점검용 프롬프트를 참고하세요. 페이지가 아예 검색에 안 보인다면 [구글에 안 나올 때 확인할 7가지](/ko/blog/site-not-on-google)부터 순서대로 보는 것을 권합니다.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "robots.txt가 없으면 문제가 되나요?",
      a: "아니요. 파일이 없으면(404) 구글은 제한이 없다고 보고 모든 페이지를 읽어 갑니다. 다만 사이트맵 위치를 알려주는 용도로라도 두는 것을 권합니다.",
    },
    {
      q: "robots.txt를 고쳤는데 언제 반영되나요?",
      a: "구글은 robots.txt를 보통 하루 정도 저장해 두고 씁니다. 급하다면 서치콘솔의 robots.txt 보고서에서 다시 가져오기를 요청할 수 있습니다.",
    },
    {
      q: "특정 페이지만 검색에서 빼고 싶어요.",
      a: "그 페이지에 noindex 표시를 넣고, robots.txt에서는 막지 마세요. 구글이 페이지를 읽어야 noindex를 확인할 수 있습니다.",
    },
    {
      q: "AI 크롤러를 모두 막으면 어떻게 되나요?",
      a: "검색·답변용 크롤러까지 막으면 해당 AI 서비스가 우리 페이지 내용을 직접 읽지 못해, 답변 출처로 인용될 가능성이 줄어듭니다. 학습용과 검색·답변용을 나눠서 결정하는 것을 권합니다.",
    },
  ],
  related: ["site-not-on-google", "llms-txt"],
  references: [
    {
      title: "Google Search Central: robots.txt 소개",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
    },
    {
      title: "Google Search Central: robots.txt 작성 및 제출",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots/create-robots-txt",
    },
    {
      title: "Google Search Central: Google이 robots.txt 사양을 해석하는 방식",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt",
    },
    { title: "RFC 9309: Robots Exclusion Protocol", url: "https://www.rfc-editor.org/rfc/rfc9309" },
    { title: "OpenAI: Overview of OpenAI Crawlers", url: "https://platform.openai.com/docs/bots" },
  ],
};

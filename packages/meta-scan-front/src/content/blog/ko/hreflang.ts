import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "hreflang",
  lang: "ko",
  title: "해외 고객에게 엉뚱한 언어가 뜬다면: hreflang 가이드",
  description:
    "영어 사용자에게 한국어 페이지가 검색되거나 번역본이 아예 안 나온다면 hreflang을 확인하세요. 개념, 흔한 실수, 직접 확인하는 법, 개발자 요청 목록을 비개발자 눈높이로 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "i18n",
  isHub: true,
  summary: [
    "hreflang은 \"이 페이지의 한국어 버전은 여기, 영어 버전은 여기\"라고 검색엔진에 알려주는 보이지 않는 표시입니다. 구글은 이를 보고 한국어 사용자에게는 한국어 페이지를, 영어 사용자에게는 영어 페이지를 보여줍니다.",
    "가장 큰 전제는 **언어마다 주소가 달라야 한다**는 것입니다. 같은 주소에서 쿠키나 브라우저 설정에 따라 언어만 바뀌는 사이트는 검색엔진이 한 언어만 보게 되어, 번역에 들인 비용이 검색에서는 거의 효과를 내지 못합니다.",
  ],
  sections: [
    {
      heading: "언어 연결이 틀리면 생기는 일",
      blocks: [
        {
          type: "p",
          text: "해외 진출을 위해 영어·일본어 페이지를 만들었는데, 미국 사용자가 구글에서 브랜드 이름을 검색하면 한국어 페이지가 먼저 뜨는 경우가 있습니다. 방문자는 읽을 수 없는 페이지에 도착해 바로 떠나고, 번역본은 검색 결과에 거의 나오지 않습니다. 반대로 한국어 사용자에게 영어 페이지가 노출되는 일도 생깁니다.",
        },
        {
          type: "p",
          text: "검색엔진은 같은 내용이 여러 언어로 있다는 사실을 스스로 완벽하게 알아내지 못합니다. hreflang은 이 관계를 명시적으로 알려주는 장치입니다. 다국어 사이트를 운영하거나 운영할 계획이라면, 번역 자체만큼이나 이 연결이 제대로 되어 있는지가 해외 유입을 좌우합니다.",
        },
        {
          type: "callout",
          label: "핵심",
          text: "한 언어로만 운영하는 사이트라면 hreflang은 필요 없습니다. 같은 내용의 다른 언어·지역 버전이 있을 때만 의미가 있습니다.",
        },
      ],
    },
    {
      heading: "hreflang은 어떻게 생겼나",
      blocks: [
        {
          type: "p",
          text: "가장 흔한 방법은 각 페이지 코드 맨 위쪽의 보이지 않는 정보 영역(`<head>`)에 아래와 같은 줄을 넣는 것입니다. 모든 언어 버전이 **자기 자신을 포함해** 전체 목록을 똑같이 가지고 있어야 합니다.",
        },
        {
          type: "code",
          text: '<!-- 한국어 페이지와 영어 페이지 양쪽에 똑같이 -->\n<link rel="alternate" hreflang="ko" href="https://example.com/ko/pricing" />\n<link rel="alternate" hreflang="en" href="https://example.com/en/pricing" />\n<link rel="alternate" hreflang="x-default" href="https://example.com/en/pricing" />',
        },
        {
          type: "list",
          items: [
            "언어는 두 글자 국제 표준 코드(ISO 639-1)를 씁니다: `ko`, `en`, `ja`.",
            "지역까지 구분해야 하면 국가 코드(ISO 3166-1)를 붙입니다: `en-US`, `en-GB`, `zh-TW`.",
            "흔한 오타: 한국어는 `kr`이 아니라 `ko`, 영국은 `en-UK`가 아니라 `en-GB`입니다. 국가 코드만 단독으로 쓸 수도 없습니다.",
            "`x-default`는 \"사용자 언어에 맞는 버전이 없을 때 보여줄 페이지\"입니다. 언어 선택 화면이나 가장 범용적인 언어 페이지를 지정합니다. 필수는 아니지만 넣어 두면 의도가 분명해집니다.",
          ],
        },
        {
          type: "p",
          text: "같은 정보를 페이지 코드 대신 서버 응답 정보(HTTP 헤더)나 [sitemap.xml](/ko/blog/sitemap-xml)에 넣을 수도 있습니다. 세 방법 중 하나만 골라 쓰는 것이 관리하기 쉽습니다. 어느 방법을 쓸지는 페이지 수와 시스템 구조에 따라 개발자가 정하면 됩니다.",
        },
      ],
    },
    {
      heading: "가장 흔한 실수 네 가지",
      blocks: [
        {
          type: "table",
          head: ["실수", "결과"],
          rows: [
            ["한국어 페이지만 영어를 가리키고, 영어 페이지는 한국어를 가리키지 않음", "구글이 그 연결을 무시함"],
            ["목록에 자기 자신을 빠뜨림", "권장 형식 위반, 일부 도구에서 오류로 표시"],
            ["연결한 주소가 다른 곳으로 옮겨 가거나(리디렉션) 없는(404) 주소", "그 언어 연결이 무시됨"],
            ["모든 언어 페이지의 대표 주소(canonical)가 한 언어를 가리킴", "다른 언어 페이지가 검색에서 빠짐"],
          ],
        },
        {
          type: "p",
          text: "첫 번째 규칙, 즉 '서로 돌려받는 링크'가 필요한 이유는 다른 사이트가 마음대로 우리 페이지를 자기 번역본이라고 주장하지 못하게 하기 위해서입니다. 양쪽이 서로를 가리켜야 구글이 진짜 번역본 관계로 인정합니다.",
        },
        {
          type: "p",
          text: "네 번째 실수는 특히 눈에 잘 띄지 않습니다. canonical은 '같은 내용이 여러 주소에 있을 때 대표로 검색에 올릴 주소'를 정하는 표시인데, 번역본은 서로 다른 내용이므로 각 언어 페이지가 자기 주소를 대표로 두어야 합니다. 자세한 내용은 [canonical 태그](/ko/blog/canonical-tag) 글에 있습니다.",
        },
      ],
    },
    {
      heading: "쿠키·자동 이동의 함정",
      blocks: [
        {
          type: "p",
          text: "방문자의 위치나 브라우저 언어, 쿠키(브라우저에 저장되는 작은 설정 기록)를 보고 언어를 자동으로 바꾸는 사이트가 많습니다. 사용자에게는 편하지만 검색엔진에게는 문제가 됩니다. 구글의 수집 프로그램은 대부분 미국에서, 언어 설정 없이, 쿠키 없이 방문하기 때문에 늘 같은 한 가지 언어만 보게 됩니다.",
        },
        {
          type: "callout",
          label: "META_SCAN의 경우",
          text: "META_SCAN도 처음에는 언어를 URL이 아니라 쿠키로 정했습니다. 그래서 `/en` 주소로 들어가도 쿠키가 한국어면 한국어가 나왔고, 검색엔진 입장에서는 `/ko`와 `/en`이 같은 내용의 중복 페이지였습니다. 지금은 URL의 언어 경로가 항상 우선하고, 쿠키는 처음 방문했을 때 어느 언어로 보낼지만 정합니다.",
        },
        {
          type: "list",
          items: [
            "언어별 주소에서는 항상 그 언어 내용을 보여줍니다. 주소가 언어를 결정해야 합니다.",
            "자동 이동은 언어가 정해지지 않은 첫 화면(`/`)에서만 하고, 이미 언어가 붙은 주소에서는 하지 않습니다.",
            "대신 페이지 상단에 \"English version available\" 같은 안내나 언어 전환 링크를 둡니다.",
          ],
        },
        {
          type: "p",
          text: "hreflang은 번역본을 연결할 뿐, 번역본이 검색에 오를 만한 품질인지는 별개입니다. 기계 번역을 손보지 않고 그대로 올린 페이지는 품질이 낮다고 판단될 수 있으니, 핵심 페이지만큼은 사람이 검수하는 것을 권합니다.",
        },
      ],
    },
    {
      heading: "직접 확인하는 법과 개발자 요청 목록",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "각 언어 페이지에서 '페이지 소스 보기'를 열고 `hreflang`을 검색해, 모든 언어 페이지에 같은 목록이 들어 있는지 봅니다.",
            "목록의 주소를 쿠키가 없는 시크릿 창에서 하나씩 열어, 정상적으로 열리고 해당 언어 내용이 나오는지 확인합니다.",
            "구글 서치콘솔(구글이 우리 사이트를 어떻게 보는지 알려주는 무료 관리 도구)의 URL 검사에 영어 페이지를 넣어, 구글이 고른 대표 주소가 영어 페이지 자신인지 확인합니다.",
            "META_SCAN의 '국제화·UX' 카드에서 hreflang 표시가 있는지와 모바일 화면 설정(viewport)을 함께 확인할 수 있습니다.",
          ],
        },
        {
          type: "p",
          text: "개발자에게는 아래 항목을 요청하세요.",
        },
        {
          type: "list",
          items: [
            "언어마다 주소가 따로 있는지, 그 주소에서는 쿠키나 브라우저 설정과 관계없이 항상 해당 언어가 나오는지 확인해 주세요.",
            "모든 언어 페이지에 자기 자신을 포함한 같은 hreflang 목록이 들어가는지, 서로 돌려받는 구조인지 확인해 주세요.",
            "언어 코드가 표준 형식(`ko`, `en`, `en-GB` 등)인지, `kr`이나 `en-UK` 같은 오타가 없는지 확인해 주세요.",
            "각 언어 페이지의 canonical이 자기 자신을 가리키는지 확인해 주세요.",
            "x-default를 어느 페이지로 둘지 정해 주세요.",
          ],
        },
        {
          type: "p",
          text: "이 점검을 AI 도우미에게 맡기거나 요청 문구를 다듬고 싶다면 AI 프롬프트 모음(상단 메뉴의 Prompts, `/ko/prompts`)에서 복사해 쓸 수 있는 프롬프트를 참고하세요. 언어별 제목과 설명 문구를 다듬는 방법은 [title·description 작성법](/ko/blog/title-description)에서 다룹니다.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "html 태그의 lang 속성으로 충분하지 않나요?",
      a: "구글은 `<html lang>`을 언어 판단에 거의 쓰지 않고 본문 내용으로 언어를 판단합니다. 번역본 사이의 연결은 hreflang으로만 알릴 수 있습니다. 다만 lang 속성은 화면 낭독기와 브라우저 번역에 쓰이므로 정확히 넣어야 합니다.",
    },
    {
      q: "한국어 사이트 하나뿐인데 hreflang이 필요한가요?",
      a: "필요 없습니다. hreflang은 같은 내용의 다른 언어·지역 버전이 있을 때만 의미가 있습니다.",
    },
    {
      q: "모든 페이지를 번역해야 hreflang을 쓸 수 있나요?",
      a: "아니요. 번역본이 있는 페이지끼리만 연결하면 됩니다. 한 언어에만 있는 페이지는 hreflang 없이 두거나, 실제로 존재하는 언어만 목록에 넣으세요.",
    },
    {
      q: "네이버도 hreflang을 보나요?",
      a: "네이버는 한국어 검색이 중심이라 hreflang의 영향이 작습니다. 다국어 사이트의 언어 연결은 주로 구글과 빙을 기준으로 설정합니다.",
    },
  ],
  related: ["canonical-tag", "sitemap-xml", "title-description"],
  references: [
    {
      title: "Google Search Central: 페이지의 현지화된 버전에 관해 Google에 알리기",
      url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
    },
    {
      title: "Google Search Central: 다국어 및 다지역 사이트 관리",
      url: "https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites",
    },
    {
      title: "Google Search Central: 언어 적응형 페이지의 크롤링 방식",
      url: "https://developers.google.com/search/docs/specialty/international/locale-adaptive-pages",
    },
    { title: "ISO 639 언어 코드 (Library of Congress)", url: "https://www.loc.gov/standards/iso639-2/php/code_list.php" },
  ],
};

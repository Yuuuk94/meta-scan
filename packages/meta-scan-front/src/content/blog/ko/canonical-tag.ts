import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "canonical-tag",
  lang: "ko",
  title: "canonical 태그: 같은 페이지가 여러 주소일 때 정리하는 법",
  description:
    "같은 페이지가 여러 주소로 열리면 구글은 그중 하나만 골라 검색 결과에 보여줍니다. 원하지 않는 주소가 선택되지 않도록 대표 주소를 알리는 canonical 태그와 흔한 실수, 개발자 요청 문구를 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "indexing",
  summary: [
    "canonical 태그는 검색엔진에 '이 페이지의 대표 주소는 이것'이라고 알려 주는 한 줄짜리 표시입니다. 페이지 HTML(페이지 원본 코드)의 머리 부분에 들어갑니다.",
    "사람 눈에는 같은 페이지라도 주소가 조금만 달라지면 검색엔진에는 다른 페이지입니다. http와 https, www 유무, 주소 끝의 '/', 광고 추적용 꼬리표(utm 등)만 달라도 그렇습니다. canonical은 이 중 어느 주소를 검색 결과에 보여줄지 정리하는 가장 쉬운 방법입니다.",
    "대표 주소가 잘못 지정되면 중요한 페이지가 검색에서 통째로 빠질 수 있습니다. 직접 확인하는 법과 개발자 요청 문구를 함께 정리했습니다. AI로 바로 점검하고 싶다면 [복사해 쓰는 AI 점검 프롬프트](/ko/prompts)도 활용해 보세요.",
  ],
  sections: [
    {
      heading: "왜 마케터와 PM이 알아야 하나",
      blocks: [
        {
          type: "p",
          text: "캠페인을 돌리면 같은 랜딩 페이지가 수많은 주소로 퍼집니다. 뉴스레터용 utm 꼬리표가 붙은 주소, 광고용 주소, 정렬·필터가 붙은 상품 목록 주소 등입니다. 대부분의 사이트에서 아래 주소들은 모두 같은 내용을 보여줍니다.",
        },
        {
          type: "code",
          text: "https://example.com/shoes\nhttps://www.example.com/shoes\nhttp://example.com/shoes\nhttps://example.com/shoes/\nhttps://example.com/shoes?utm_source=newsletter\nhttps://example.com/shoes?sort=price",
        },
        {
          type: "p",
          text: "구글은 이런 묶음을 발견하면 그중 하나를 대표로 골라 검색 결과에 보여주고 나머지는 숨깁니다. 이때 두 가지 위험이 있습니다. 하나는 우리가 원하지 않는 주소(예: 광고 꼬리표가 붙은 주소)가 대표로 뽑히는 것이고, 다른 하나는 다른 사이트에서 받은 링크 같은 신호가 여러 주소로 나뉘어 힘이 분산되는 것입니다.",
        },
        {
          type: "p",
          text: "AI 답변도 영향을 받습니다. 구글 AI 개요(AI Overviews)는 구글 검색 색인(구글이 수집해 저장해 둔 페이지 목록)을 바탕으로 출처를 고르므로, 색인에서 어떤 주소가 대표인지가 그대로 이어집니다. 다른 AI 검색 서비스도 결국 공개된 웹 주소를 출처로 보여주므로, 대표 주소가 하나로 정리되어 있어야 깔끔한 주소가 인용됩니다.",
        },
      ],
    },
    {
      heading: "canonical은 어떻게 생겼고, 어떻게 써야 하나",
      blocks: [
        { type: "code", text: '<link rel="canonical" href="https://example.com/shoes" />' },
        {
          type: "list",
          items: [
            "**전체 주소로 쓰기**: '/shoes'처럼 써도 동작하지만, 'https://'와 도메인까지 모두 적으면 해석이 엇갈릴 여지가 없습니다.",
            "**자기 자신을 가리키기**: 중복이 없는 페이지도 자기 주소를 canonical로 두면, 꼬리표가 붙어 공유된 주소도 깔끔하게 정리됩니다.",
            "**페이지당 하나만**: canonical이 두 개 이상이면 구글이 모두 무시할 수 있습니다. 홈페이지 제작 도구와 플러그인이 각자 하나씩 넣는 경우가 있으니 확인이 필요합니다.",
            "**머리 부분에 넣기**: 페이지 HTML의 머리 부분(head)이 아닌 본문 쪽에 있으면 무시됩니다.",
          ],
        },
        {
          type: "callout",
          label: "핵심",
          text: "canonical은 명령이 아니라 '힌트'입니다. 구글은 canonical, 주소 자동 이동(리디렉션), 사이트 안의 링크, 사이트맵(사이트의 페이지 목록 파일)을 종합해 대표 주소를 정합니다. 이 신호들이 모두 같은 주소를 가리키도록 맞추는 것이 중요합니다.",
        },
      ],
    },
    {
      heading: "주소 자동 이동(리디렉션)과 canonical, 무엇을 쓸까",
      blocks: [
        {
          type: "p",
          text: "리디렉션은 옛 주소로 들어온 사람과 크롤러를 새 주소로 자동으로 보내는 설정입니다. 그중 '301 리디렉션'은 '영구적으로 옮겼다'는 뜻입니다. canonical과 역할이 비슷해 보이지만 쓰는 상황이 다릅니다.",
        },
        {
          type: "table",
          head: ["방법", "신호 강도", "언제 쓰나"],
          rows: [
            ["301 리디렉션", "강함", "옛 주소가 더 이상 필요 없을 때 (http→https, www 통일, 페이지 이전)"],
            ["canonical", "중간", "두 주소 모두 사용자에게 필요할 때 (정렬·필터 주소, 인쇄용 페이지, 광고 꼬리표)"],
            ["사이트맵에 대표 주소만 넣기", "약함", "다른 방법과 함께 쓰는 보조 신호"],
          ],
        },
        {
          type: "p",
          text: "http와 https, www 유무처럼 사용자가 옛 주소에 머물 이유가 없으면 리디렉션이 정답입니다. 반면 가격순 정렬처럼 사용자에게 필요한 주소라 없앨 수 없다면 canonical로 대표 주소를 알려 줍니다.",
        },
      ],
    },
    {
      heading: "검색에서 페이지가 사라지는 흔한 실수",
      blocks: [
        { type: "h3", text: "모든 페이지가 홈을 가리킴" },
        {
          type: "p",
          text: "사이트 공통 틀에 canonical을 하나만 넣으면 모든 페이지가 같은 주소를 대표로 선언하게 됩니다. 그러면 구글은 다른 페이지를 전부 홈의 중복으로 보고 검색 결과에서 뺄 수 있습니다. 블로그 글이나 상품 페이지가 검색에 하나도 안 나온다면 가장 먼저 의심할 원인입니다.",
        },
        { type: "h3", text: "개발 서버 주소가 들어감" },
        {
          type: "p",
          text: "사이트 주소를 설정값에서 가져오는 경우, 운영 사이트의 canonical에 테스트 서버 주소가 들어가는 일이 생깁니다. 새 사이트를 오픈하거나 개편한 직후 꼭 확인해야 합니다.",
        },
        { type: "h3", text: "canonical과 noindex를 같이 씀" },
        {
          type: "p",
          text: "'대표는 다른 주소'(canonical)와 '이 페이지는 검색에 넣지 마'([noindex](/ko/blog/noindex-check))는 서로 다른 말입니다. 함께 쓰면 신호가 엇갈립니다. 중복을 합칠 때는 canonical, 검색에서 뺄 때는 noindex로 하나만 고르세요.",
        },
        { type: "h3", text: "번역 페이지가 한 언어를 가리킴" },
        {
          type: "p",
          text: "영어 페이지의 canonical이 한국어 페이지를 가리키면 영어 페이지는 검색에서 빠집니다. 언어별 페이지는 각자 자기 자신을 canonical로 두고, 언어 간 관계는 hreflang(언어별 페이지 연결 표시)으로 알려야 합니다. 자세한 내용은 [hreflang 설정](/ko/blog/hreflang)을 참고하세요.",
        },
      ],
    },
    {
      heading: "직접 확인하는 법",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "**페이지 원본 보기**: 페이지에서 마우스 오른쪽 버튼으로 '페이지 소스 보기'를 연 뒤 Ctrl+F(맥은 Cmd+F)로 canonical을 검색하세요. 나오는 주소가 지금 보고 있는 페이지의 운영 주소와 같은지 확인합니다.",
            "**여러 페이지 비교**: 홈, 블로그 글, 상품 페이지에서 각각 확인해 모두 같은 주소를 가리키고 있지 않은지 봅니다.",
            "**서치콘솔 URL 검사**: 구글 서치콘솔(구글이 무료로 제공하는 사이트 관리 도구)의 URL 검사에서 '사용자가 선언한 표준 URL'과 'Google이 선택한 표준 URL'을 비교합니다. 둘이 다르면 구글이 우리 지정을 받아들이지 않은 것입니다.",
            "**검사 도구 사용**: META_SCAN의 '색인' 카드는 페이지에 canonical이 있는지 확인합니다. AI로 점검하려면 AI 점검 프롬프트 모음([Prompts](/ko/prompts))의 '색인과 크롤링 경로' 프롬프트를 쓰세요.",
          ],
        },
        {
          type: "p",
          text: "구글이 우리 지정을 무시했다면 사이트 안의 링크가 다른 주소(예: 끝에 '/'가 붙은 주소)를 가리키는지, [사이트맵](/ko/blog/sitemap-xml)에 대표가 아닌 주소가 들어 있는지, canonical로 지정한 주소가 없는 페이지(404)이거나 다른 곳으로 이동되는 주소, 또는 noindex 페이지는 아닌지 순서대로 확인합니다.",
        },
      ],
    },
    {
      heading: "개발자에게 이렇게 요청하세요",
      blocks: [
        {
          type: "list",
          items: [
            "모든 페이지에 자기 자신을 가리키는 canonical이 하나씩, 전체 주소로 들어가는지",
            "공통 틀에 고정값 하나가 아니라 페이지마다 계산되는지",
            "운영 사이트의 canonical에 테스트 서버 주소가 들어가지 않는지",
            "http→https, www 유무가 301 리디렉션으로 하나로 통일되는지",
            "utm 등 꼬리표가 붙은 주소의 canonical이 꼬리표 없는 주소를 가리키는지",
            "언어별 페이지가 각자 자기 자신을 canonical로 두는지",
          ],
        },
        {
          type: "callout",
          label: "요청 문구 예시",
          text: "검색 결과에 같은 페이지가 꼬리표 붙은 주소로 나오는 경우가 있어 대표 주소 정리를 부탁드립니다. 모든 페이지에 자기 자신을 가리키는 canonical을 https 전체 주소로 넣어 주시고, utm 등 파라미터가 붙은 주소도 꼬리표 없는 주소를 canonical로 가리키게 해 주세요. http와 www 주소는 대표 주소로 301 리디렉션 되는지도 확인 부탁드립니다. 반영 후 홈·블로그 글·상품 페이지 각각의 canonical 값을 알려 주세요.",
        },
        {
          type: "p",
          text: "페이지가 아예 검색에 안 나온다면 canonical 외에도 원인이 여럿일 수 있습니다. [구글에 안 나올 때 확인할 7가지](/ko/blog/site-not-on-google)에서 순서대로 점검해 보세요.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "canonical이 없으면 불이익이 있나요?",
      a: "직접적인 불이익은 없습니다. 구글이 알아서 하나를 고릅니다. 다만 원치 않는 주소가 선택되거나 신호가 나뉠 수 있어 자기 자신을 가리키는 canonical을 두는 것이 권장됩니다.",
    },
    {
      q: "다른 도메인을 canonical로 지정해도 되나요?",
      a: "됩니다. 같은 글을 다른 매체나 플랫폼에 함께 게재할 때 원문을 canonical로 지정하는 경우가 흔합니다. 게재처가 실제로 이 태그를 넣어 주는지 확인하세요.",
    },
    {
      q: "목록의 2페이지, 3페이지도 1페이지를 가리켜야 하나요?",
      a: "아닙니다. 2페이지와 3페이지는 내용이 다르므로 각자 자기 자신을 canonical로 둡니다. 모두 1페이지를 가리키면 뒤쪽 목록의 글이나 상품이 발견되기 어려워집니다.",
    },
  ],
  related: ["site-not-on-google", "noindex-check", "sitemap-xml"],
  references: [
    {
      title: "Google Search Central: 중복 URL 통합",
      url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
    },
    {
      title: "Google Search Central: 표준화란 무엇인가요",
      url: "https://developers.google.com/search/docs/crawling-indexing/canonicalization",
    },
    {
      title: "Google Search Central: 리디렉션과 Google 검색",
      url: "https://developers.google.com/search/docs/crawling-indexing/301-redirects",
    },
    { title: "RFC 6596: The Canonical Link Relation", url: "https://www.rfc-editor.org/rfc/rfc6596" },
  ],
};

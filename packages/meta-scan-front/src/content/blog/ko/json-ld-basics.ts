import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "json-ld-basics",
  lang: "ko",
  title: "구조화 데이터(JSON-LD) 기초: 검색엔진과 AI에 정확히 알리기",
  description:
    "구조화 데이터는 '이 페이지는 누가 언제 쓴 글이고, 이 회사의 공식 이름은 무엇이다'를 검색엔진과 AI가 오해 없이 읽도록 적어 두는 정보입니다. 무엇을 기대할 수 있는지와 개발자 요청법을 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "aiSignals",
  summary: [
    "구조화 데이터는 페이지 내용을 기계가 읽기 쉬운 정해진 형식으로 한 번 더 적어 두는 것입니다. '이 페이지는 블로그 글이고, 작성자는 누구이며, 이 회사의 공식 이름과 로고는 이것이다' 같은 정보를 Schema.org라는 공통 어휘로 씁니다. 구글은 그중 JSON-LD라는 작성 방식을 권장합니다.",
    "구조화 데이터를 넣는다고 순위가 오르지는 않습니다. 대신 별점·가격·이동 경로 같은 화려한 검색 결과(리치 결과)의 자격을 얻고, 검색엔진과 AI가 우리 브랜드와 페이지를 정확히 해석하도록 돕습니다.",
    "페이지 종류별로 어떤 타입을 쓰면 되는지, 지켜야 할 규칙, 개발자에게 보낼 요청 문구를 정리했습니다. AI로 바로 점검하고 싶다면 [복사해 쓰는 AI 점검 프롬프트](/ko/prompts)도 활용해 보세요.",
  ],
  sections: [
    {
      heading: "구조화 데이터가 해결하는 문제",
      blocks: [
        {
          type: "p",
          text: "사람은 페이지를 보면 '이건 상품 페이지고 가격은 3만 원이구나', '이건 3월에 쓴 블로그 글이구나'를 바로 압니다. 검색엔진과 AI도 본문을 읽고 추측하지만, 추측은 틀릴 수 있습니다. 회사 이름이 여러 표기로 섞여 있거나, 가격과 할인가가 함께 적혀 있으면 더 그렇습니다.",
        },
        {
          type: "p",
          text: "구조화 데이터는 이런 정보를 '이름표를 붙여' 따로 적어 두는 방법입니다. 예를 들어 '공식 회사명: OO', '로고: 이 이미지', '공식 SNS: 이 주소들', '이 글의 작성일: 2026-11-11'처럼요. 방문자 화면에는 보이지 않고, 페이지 HTML(페이지 원본 코드) 안에 들어갑니다.",
        },
        {
          type: "table",
          head: ["용어", "쉬운 설명"],
          rows: [
            ["Schema.org", "구글·마이크로소프트·야후·얀덱스가 함께 만든 공통 어휘 사전. 'Organization(조직)', 'Article(글)', 'Product(상품)' 같은 이름표 목록"],
            ["JSON-LD", "그 이름표를 적는 형식 중 하나. 화면 코드와 분리된 별도 블록에 적어서 관리가 쉬워 구글이 권장"],
            ["리치 결과", "별점, 가격, 이동 경로 등 일반 검색 결과보다 정보가 더 붙은 형태"],
          ],
        },
      ],
    },
    {
      heading: "실제로 무엇을 기대할 수 있나",
      blocks: [
        {
          type: "list",
          items: [
            "**순위**: 구글은 구조화 데이터가 순위 요소가 아니라고 밝히고 있습니다. 넣었다고 순위가 오르지는 않습니다.",
            "**리치 결과**: 이동 경로(BreadcrumbList), 상품 가격·리뷰(Product), 이벤트, 레시피, 채용 공고 등은 조건을 갖추면 리치 결과로 표시될 수 있습니다. 표시 여부는 구글이 결정합니다.",
            "**FAQ·HowTo는 축소됨**: 2023년부터 FAQ 리치 결과는 정부·보건 분야의 권위 있는 사이트에만 표시되고, HowTo 리치 결과는 표시가 중단됐습니다. 일반 사이트는 FAQPage를 넣어도 검색 결과에 질문 목록이 펼쳐지지 않습니다.",
            "**정확한 해석**: 회사 이름, 로고, 공식 SNS, 글 작성일 같은 사실을 명확하게 전달해 검색엔진이 페이지와 브랜드를 잘못 해석할 여지를 줄입니다.",
          ],
        },
        {
          type: "callout",
          label: "AI 답변과의 관계",
          text: "구글은 AI 개요(AI Overviews) 같은 AI 기능에 노출되기 위해 특별한 구조화 데이터가 필요하지 않다고 안내합니다. 다만 구조화 데이터를 쓴다면 화면에 보이는 내용과 일치해야 한다고 강조합니다. 구조화 데이터는 '넣으면 AI에 나온다'는 스위치가 아니라, 검색엔진과 AI가 우리 정보를 오해하지 않도록 돕는 보조 장치로 보는 것이 정확합니다.",
        },
      ],
    },
    {
      heading: "페이지 종류별로 쓰는 타입",
      blocks: [
        {
          type: "p",
          text: "모든 타입을 다 넣을 필요는 없습니다. 페이지 성격에 맞는 것만 고르면 됩니다. 마케터·PM이 결정할 일은 '어떤 페이지에 어떤 정보를 공식으로 알릴지'이고, 코드 작성은 개발자 몫입니다.",
        },
        {
          type: "table",
          head: ["타입", "어디에", "담는 정보"],
          rows: [
            ["Organization", "홈페이지", "공식 회사명, 홈페이지 주소, 로고, 공식 SNS 주소(sameAs)"],
            ["WebSite", "홈페이지", "사이트 이름, 주소"],
            ["Article / BlogPosting", "블로그 글, 뉴스", "글 제목, 작성일, 수정일, 작성자"],
            ["BreadcrumbList", "계층이 있는 페이지", "홈 > 카테고리 > 현재 페이지 같은 이동 경로"],
            ["FAQPage", "질문-답 목록이 화면에 있는 페이지", "질문과 답 쌍"],
            ["Product", "상품 상세", "상품명, 가격, 재고, 리뷰 평점"],
            ["SoftwareApplication / WebApplication", "서비스·앱 소개", "서비스 이름, 분류, 가격"],
          ],
        },
        {
          type: "p",
          text: "META_SCAN의 블로그 글에는 Article, BreadcrumbList, FAQPage가, 홈에는 WebApplication, WebSite, Organization이 들어가 있습니다. 화면에 실제 FAQ가 있다면 FAQ 리치 결과가 표시되지 않더라도 FAQPage를 넣어 두면 '이 페이지에 이런 질문과 답이 있다'는 구조를 기계에 분명히 알려 줄 수 있습니다.",
        },
      ],
    },
    {
      heading: "실제 모양과 지켜야 할 규칙",
      blocks: [
        {
          type: "p",
          text: "코드를 직접 쓸 필요는 없지만, 생김새를 알아 두면 개발자와 대화하기 쉽습니다. 블로그 글 하나에 들어가는 JSON-LD는 대략 이런 모양입니다.",
        },
        {
          type: "code",
          text: '<script type="application/ld+json">\n{\n  "@context": "https://schema.org",\n  "@type": "Article",\n  "headline": "robots.txt 확인하는 법과 흔한 실수 5가지",\n  "datePublished": "2026-11-11",\n  "dateModified": "2026-12-22",\n  "author": { "@type": "Person", "name": "작성자 이름" },\n  "publisher": { "@type": "Organization", "name": "META_SCAN.BIZ" }\n}\n</script>',
        },
        {
          type: "list",
          items: [
            "**화면 내용과 일치**: 화면에는 없는 리뷰나 FAQ를 구조화 데이터에만 넣으면 구글 정책 위반이며 수동 조치(구글 담당자가 내리는 제재)를 받을 수 있습니다.",
            "**페이지마다 다른 값**: 모든 글에 같은 제목이나 날짜가 들어가는 실수가 흔합니다. 페이지 데이터에서 자동으로 만들어야 합니다.",
            "**필수 항목 채우기**: 타입마다 구글이 요구하는 필수 항목이 있고, 빠지면 리치 결과 자격이 없습니다.",
            "**날짜와 주소 형식**: 날짜는 '2026-11-11' 같은 국제 표준 형식, 로고·이미지 주소는 'https://'로 시작하는 전체 주소를 씁니다.",
            "**회사 정보는 한 가지로**: 회사명 표기와 로고, SNS 주소를 사이트 전체에서 같은 값으로 유지합니다.",
          ],
        },
      ],
    },
    {
      heading: "제대로 들어갔는지 확인하는 법",
      blocks: [
        {
          type: "table",
          head: ["도구", "무엇을 알 수 있나"],
          rows: [
            ["구글 리치 결과 테스트", "주소를 넣으면 구글이 인식한 구조화 데이터와 리치 결과 자격, 필수 항목 누락을 보여줌"],
            ["Schema Markup Validator", "Schema.org 문법 전체 기준으로 오류 확인 (구글 지원 여부와 무관)"],
            ["서치콘솔 > 개선사항", "사이트 전체에서 타입별 정상·오류 페이지 수 추이"],
          ],
        },
        {
          type: "p",
          text: "구글 리치 결과 테스트는 주소만 넣으면 되므로 비개발자도 쉽게 쓸 수 있습니다. META_SCAN의 'AI 신호' 카드도 페이지에 JSON-LD가 있는지, 어떤 타입이 들어 있는지를 보여줍니다. AI 도구로 더 자세히 점검하려면 AI 점검 프롬프트 모음([Prompts](/ko/prompts))의 '구조화 데이터(JSON-LD)' 프롬프트를 복사해 쓰세요.",
        },
      ],
    },
    {
      heading: "개발자에게 이렇게 요청하세요",
      blocks: [
        {
          type: "list",
          items: [
            "홈페이지에 Organization(공식 회사명, 로고, 공식 SNS 주소)과 WebSite가 들어가는지",
            "블로그·뉴스 글에 Article 또는 BlogPosting(제목, 작성일, 수정일, 작성자)이 글마다 자동으로 들어가는지",
            "상품 페이지에 Product(이름, 가격, 재고)가 실제 화면 값과 같게 들어가는지",
            "화면에 FAQ가 있는 페이지에만 FAQPage를 넣고, 화면에 없는 내용은 넣지 않는지",
            "배포 후 구글 리치 결과 테스트에서 오류가 없는지",
          ],
        },
        {
          type: "callout",
          label: "요청 문구 예시",
          text: "검색엔진과 AI가 우리 회사·콘텐츠 정보를 정확히 읽을 수 있도록 구조화 데이터(JSON-LD)를 추가해 주세요. 홈에는 Organization(공식 회사명, 로고, 공식 SNS 주소 목록 첨부)과 WebSite, 블로그 글에는 Article(제목·작성일·수정일·작성자)을 페이지별로 자동 생성해 주시면 됩니다. 값은 화면 내용과 같아야 합니다. 반영 후 구글 리치 결과 테스트 결과 화면을 공유 부탁드립니다.",
        },
        {
          type: "p",
          text: "AI 답변에 우리 페이지가 인용되려면 구조화 데이터 외에도 본문 자체가 답하기 좋은 형태여야 합니다. [AI 검색 인용 높이는 법](/ko/blog/ai-search-citation)과 [SEO·AEO·GEO 차이](/ko/blog/seo-aeo-geo)를 이어서 읽어 보세요. 검색 결과 제목과 설명은 [title·description 쓰는 법](/ko/blog/title-description)에서 다룹니다.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "구조화 데이터를 넣으면 순위가 오르나요?",
      a: "구글은 구조화 데이터가 순위 요소가 아니라고 밝히고 있습니다. 리치 결과로 표시되어 클릭률이 오르는 간접 효과는 있을 수 있습니다.",
    },
    {
      q: "구조화 데이터가 없으면 AI 답변에 안 나오나요?",
      a: "그렇지 않습니다. 구글은 AI 기능에 노출되기 위해 특별한 구조화 데이터가 필요하지 않다고 안내합니다. 구조화 데이터는 정보를 정확히 전달하는 보조 수단이고, 핵심은 검색에 등록될 수 있는 상태와 좋은 본문입니다.",
    },
    {
      q: "JSON-LD를 여러 개 넣어도 되나요?",
      a: "됩니다. 타입별로 나눠 넣어도 되고 하나로 묶어도 됩니다. 같은 정보를 서로 다르게 중복 선언하지 않도록만 주의하세요.",
    },
    {
      q: "네이버도 구조화 데이터를 읽나요?",
      a: "네이버도 구조화 데이터를 지원한다고 안내하고 있습니다. 다만 표시 방식과 지원 타입은 구글과 다르니 네이버 서치어드바이저 문서를 함께 확인하세요.",
    },
  ],
  related: ["ai-search-citation", "seo-aeo-geo", "title-description"],
  references: [
    {
      title: "Google Search Central: 구조화된 데이터 마크업 이해하기",
      url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
    },
    {
      title: "Google Search Central: 구조화된 데이터 일반 가이드라인",
      url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies",
    },
    {
      title: "Google Search Central Blog: HowTo·FAQ 리치 결과 변경 (2023)",
      url: "https://developers.google.com/search/blog/2023/08/howto-faq-changes",
    },
    {
      title: "Google Search Central: AI 기능과 웹사이트",
      url: "https://developers.google.com/search/docs/appearance/ai-features",
    },
    { title: "Schema.org", url: "https://schema.org/" },
    { title: "Google 리치 결과 테스트", url: "https://search.google.com/test/rich-results" },
    { title: "Schema Markup Validator", url: "https://validator.schema.org/" },
  ],
};

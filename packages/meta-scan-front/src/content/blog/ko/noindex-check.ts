import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "noindex-check",
  lang: "ko",
  title: "페이지가 검색에서 사라졌다면: noindex 확인법",
  description:
    "멀쩡히 열리는 페이지가 구글 검색에서 사라졌다면 noindex를 먼저 의심하세요. noindex가 무엇인지, 비개발자가 확인하는 법, 흔한 원인과 개발자 요청 문구를 정리했습니다.",
  publishedAt: "2026-11-11",
  updatedAt: "2026-12-22",
  hub: "indexing",
  summary: [
    "noindex는 페이지 안에 숨겨 둔 \"이 페이지는 검색 결과에 보여주지 마세요\"라는 표시입니다. 구글은 이 표시를 발견하면 그 페이지를 검색 결과에서 빼고, 이미 나오던 페이지라도 다음 방문 때 제거합니다.",
    "방문자 눈에는 보이지 않기 때문에, 사이트는 멀쩡한데 검색 유입만 줄어드는 형태로 나타납니다. 표시가 들어가는 곳은 두 군데이고, 둘 다 확인해야 원인을 놓치지 않습니다.",
  ],
  sections: [
    {
      heading: "noindex가 비즈니스에 미치는 영향",
      blocks: [
        {
          type: "p",
          text: "검색에서 페이지를 찾으려면 그 페이지가 구글의 검색용 목록에 올라 있어야 합니다. 이 목록에 올리는 것을 '색인(index)'이라고 하고, noindex는 말 그대로 '색인하지 말라'는 뜻입니다. 의도적으로 쓰면 유용한 도구지만, 실수로 들어가면 상품 페이지나 브랜드 홈이 검색에서 통째로 빠집니다.",
        },
        {
          type: "p",
          text: "구글에서 빠진 페이지는 구글 검색 결과를 참고해 답하는 AI 서비스에서도 출처로 나오기 어렵습니다. 광고비를 들여 만든 랜딩 페이지가 자연 검색에서는 보이지 않는 상황이 생기는 것입니다. 리뉴얼이나 사이트 이전 직후 유입이 급감했다면 [robots.txt](/ko/blog/robots-txt)와 함께 가장 먼저 확인할 항목입니다.",
        },
        {
          type: "callout",
          label: "핵심",
          text: "noindex는 '검색 결과에 보여주지 마세요', robots.txt 차단은 '들어오지 마세요'입니다. 검색에서 빼고 싶은 페이지에는 noindex를 쓰고, robots.txt로는 막지 않아야 구글이 표시를 읽을 수 있습니다.",
        },
      ],
    },
    {
      heading: "noindex가 숨어 있는 두 곳",
      blocks: [
        {
          type: "table",
          head: ["위치", "생김새", "확인 방법"],
          rows: [
            ["페이지 코드 안(메타 태그)", "`<meta name=\"robots\" content=\"noindex\">`", "페이지에서 오른쪽 클릭 > 페이지 소스 보기 > `noindex` 검색"],
            ["서버가 보내는 응답 정보(HTTP 헤더)", "`X-Robots-Tag: noindex`", "소스 보기로는 안 보임. 서치콘솔 URL 검사나 개발자 확인 필요"],
          ],
        },
        {
          type: "p",
          text: "메타 태그는 페이지 코드 맨 위쪽의 보이지 않는 정보 영역에 들어갑니다. 특정 검색엔진만 지정하려고 `robots` 대신 `googlebot` 같은 이름을 쓰기도 하므로, 소스에서 찾을 때는 `robots`가 아니라 `noindex`라는 단어로 검색해야 놓치지 않습니다.",
        },
        {
          type: "p",
          text: "HTTP 헤더는 서버가 페이지를 보낼 때 함께 붙이는 부가 정보입니다. PDF나 이미지처럼 코드가 없는 파일에도 붙일 수 있어 서버나 CDN(전 세계에 콘텐츠를 빠르게 전달하는 중계 서비스) 설정에서 일괄로 넣는 경우가 많고, 그만큼 의도치 않게 사이트 전체에 걸리기도 쉽습니다.",
        },
      ],
    },
    {
      heading: "비개발자가 직접 확인하는 순서",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "의심되는 페이지를 브라우저로 열고 '페이지 소스 보기'에서 `noindex`를 검색합니다. 결과가 나오면 원인을 찾은 것입니다.",
            "소스에 없다면 구글 서치콘솔(구글이 우리 사이트를 어떻게 보는지 알려주는 무료 관리 도구) 상단의 URL 검사에 주소를 넣습니다. '색인 생성 허용 여부' 항목이 '아니요: noindex 감지됨'이면 헤더 쪽에 들어 있을 가능성이 큽니다.",
            "같은 화면에서 '실제 URL 테스트'를 누르면 구글이 지금 이 순간 본 결과를 확인할 수 있습니다. 화면을 그리는 과정에서 나중에 noindex가 추가되는 경우도 여기서 잡힙니다.",
            "사이트 전체 상황은 서치콘솔 페이지 보고서의 \"'noindex' 태그에 의해 제외됨\" 항목에서 몇 개 페이지가 해당되는지 봅니다.",
          ],
        },
        {
          type: "p",
          text: "META_SCAN에 주소를 넣으면 페이지 코드 안의 robots 메타 태그에 noindex가 있는지 바로 알려줍니다. 응답 헤더 쪽은 아직 점검 대상이 아니므로, 메타 태그에 문제가 없는데도 검색에서 빠졌다면 서치콘솔 URL 검사로 이어서 확인하세요.",
        },
      ],
    },
    {
      heading: "실수로 들어가는 흔한 원인",
      blocks: [
        { type: "h3", text: "워드프레스의 '검색 엔진 차단' 옵션" },
        {
          type: "p",
          text: "설정 > 읽기의 \"검색 엔진이 이 사이트를 색인하지 않도록 합니다\"에 체크되어 있으면 모든 페이지에 noindex가 들어갑니다. 사이트를 만드는 동안 켜 두었다가 공개 후 끄는 것을 잊는 경우가 가장 흔합니다.",
        },
        { type: "h3", text: "테스트 환경 설정이 운영에 섞임" },
        {
          type: "p",
          text: "개발용 사이트가 검색에 노출되지 않도록 noindex를 켜 두는 구조라면, 운영 배포 때 그 설정이 잘못 들어가는 순간 사이트 전체가 사라집니다.",
        },
        { type: "h3", text: "호스팅의 미리보기 주소" },
        {
          type: "p",
          text: "Vercel 같은 호스팅은 미리보기(preview) 배포 주소에 자동으로 `X-Robots-Tag: noindex`를 붙입니다. 이건 의도된 동작이지만, 운영 도메인이 미리보기 배포에 연결돼 있으면 운영 사이트에도 noindex가 붙습니다.",
        },
        { type: "h3", text: "상위 화면 설정이 하위 페이지로 번짐" },
        {
          type: "p",
          text: "Next.js처럼 공통 틀(레이아웃)의 설정이 그 아래 모든 페이지로 이어지는 구조에서는, 한 페이지를 빼려고 공통 틀에 noindex를 넣으면 섹션 전체가 빠집니다.",
        },
      ],
    },
    {
      heading: "일부러 noindex를 거는 게 좋은 페이지",
      blocks: [
        {
          type: "p",
          text: "noindex가 늘 문제인 것은 아닙니다. 검색 결과로 보여줄 가치가 없는 페이지를 빼 두면, 검색엔진이 사이트의 좋은 페이지에 집중하게 됩니다.",
        },
        {
          type: "list",
          items: [
            "로그인, 회원가입, 비밀번호 찾기 화면",
            "입력값이 있어야 의미가 생기는 도구 화면 (META_SCAN의 스캔 진행·결과 화면이 여기에 해당합니다)",
            "주문 완료, 장바구니처럼 개인별로 달라지는 화면",
            "내용이 거의 없는 태그·카테고리 목록",
          ],
        },
        {
          type: "p",
          text: "이런 페이지는 [sitemap.xml](/ko/blog/sitemap-xml)에서도 빼야 신호가 엇갈리지 않습니다. 같은 내용이 여러 주소로 나뉘는 문제라면 noindex보다 [canonical 태그](/ko/blog/canonical-tag)로 대표 주소를 정하는 편이 맞습니다.",
        },
      ],
    },
    {
      heading: "개발자에게 보낼 요청과 해제 후 할 일",
      blocks: [
        {
          type: "list",
          items: [
            "운영 사이트의 주요 페이지(홈, 상품/서비스, 블로그) 메타 태그와 응답 헤더에 noindex가 없는지 확인해 주세요.",
            "테스트 환경용 noindex 설정이 운영 배포에 적용되지 않는 구조인지, 배포 체크리스트에 noindex 확인이 있는지 알려 주세요.",
            "운영 도메인이 호스팅의 프로덕션 배포에 연결돼 있는지 확인해 주세요.",
            "공통 레이아웃에 noindex 설정이 들어가 있지 않은지 확인해 주세요.",
            "의도적으로 noindex를 건 페이지 목록을 공유해 주세요.",
          ],
        },
        {
          type: "p",
          text: "noindex를 지운 뒤에는 서치콘솔 URL 검사에서 '색인 생성 요청'을 눌러 다시 방문을 요청합니다. 주요 페이지 몇 개만 요청하면 나머지는 사이트맵과 링크를 따라 처리됩니다. 그다음 페이지 보고서의 noindex 제외 항목이 며칠에서 몇 주에 걸쳐 줄어드는지 지켜보세요. 요청 문구를 다듬거나 AI 도우미에게 점검을 맡기고 싶다면 AI 프롬프트 모음(상단 메뉴의 Prompts, `/ko/prompts`)을 참고하세요. 다른 원인까지 함께 보려면 [구글에 안 나올 때 확인할 7가지](/ko/blog/site-not-on-google)를 이어서 보세요.",
        },
      ],
    },
  ],
  faq: [
    {
      q: "noindex를 지우면 바로 다시 검색에 나오나요?",
      a: "구글이 페이지를 다시 방문해야 반영됩니다. 색인 생성 요청을 하면 보통 며칠 안에 처리되지만, 사이트 전체가 빠졌던 경우는 몇 주가 걸리기도 합니다.",
    },
    {
      q: "noindex와 nofollow는 무엇이 다른가요?",
      a: "noindex는 '이 페이지를 검색 결과에 넣지 말라', nofollow는 '이 페이지의 링크를 따라가지 말라'는 뜻입니다. 둘은 독립적이라 필요한 것만 골라 씁니다.",
    },
    {
      q: "robots.txt로도 막고 noindex도 넣으면 더 확실하지 않나요?",
      a: "반대입니다. robots.txt로 막으면 구글이 페이지를 읽지 못해 noindex도 보지 못합니다. 그 결과 외부 링크가 있는 페이지는 설명 없이 주소만 검색 결과에 남을 수 있습니다.",
    },
    {
      q: "네이버도 noindex를 따르나요?",
      a: "네. 네이버도 robots 메타 태그의 noindex를 지원합니다. 네이버 서치어드바이저에서 네이버가 본 상태를 확인할 수 있습니다.",
    },
  ],
  related: ["site-not-on-google", "robots-txt", "canonical-tag"],
  references: [
    {
      title: "Google Search Central: noindex로 검색 색인 생성 차단",
      url: "https://developers.google.com/search/docs/crawling-indexing/block-indexing",
    },
    {
      title: "Google Search Central: robots 메타 태그, data-nosnippet, X-Robots-Tag 사양",
      url: "https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag",
    },
    {
      title: "Search Console 고객센터: URL 검사 도구",
      url: "https://support.google.com/webmasters/answer/9012289",
    },
    {
      title: "Vercel Docs: Preview deployments",
      url: "https://vercel.com/docs/deployments/environments",
    },
  ],
};

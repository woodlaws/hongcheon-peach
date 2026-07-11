# 홍천 대홍복숭아 랜딩페이지

홍천 대홍복숭아의 특징, 상품 구성, 고객 후기, 자주 묻는 질문과 주문 안내를 담은 정적 HTML 랜딩페이지입니다.

---

## 1. 프로젝트 유형

**정적 HTML** — 별도의 프레임워크, 빌드 도구, 패키지 설치 없이 GitHub에 업로드하고 Vercel에서 바로 배포할 수 있습니다.

---

## 2. 포함된 주요 파일

```
/
├── index.html          # 랜딩페이지 본문
├── style.css           # 전체 디자인·반응형 스타일
├── script.js           # 메뉴·FAQ 등 화면 동작
├── og-image.png        # SNS/카카오톡 공유용 대표 이미지
├── robots.txt          # 검색 로봇 접근 설정
├── sitemap.xml         # 검색엔진용 사이트맵
├── llms.txt            # AI 서비스용 사이트 안내
├── .gitignore          # Git 제외 파일 설정
├── README.md           # 이 파일
└── assets/
    ├── hero-peach.png          # 히어로 섹션 배경 이미지
    ├── premium-peach.png       # 프리미엄 섹션 이미지
    ├── faq-farmer.png          # FAQ 섹션 이미지
    ├── farmer-peach-box.png    # 홍천 이야기 섹션 배경
    ├── peach-story.png         # 공통 배경 이미지
    ├── product-1.png           # 가정용 3kg 상품 이미지
    ├── product-2.png           # 실속형 4kg 상품 이미지
    └── product-3.png           # 프리미엄 선물세트 상품 이미지
```

---

## 3. 로컬 실행 방법

1. 이 폴더를 그대로 VS Code 또는 로컬 웹 서버 루트로 지정합니다.
2. `index.html`을 브라우저로 열면 바로 확인 가능합니다.
3. 별도의 패키지 설치나 빌드 과정은 필요하지 않습니다.

---

## 4. GitHub 업로드 방법

1. GitHub에서 새 저장소(repository)를 만듭니다.
2. 이 폴더 안의 **모든 파일과 `assets` 폴더**를 저장소 최상위(루트)에 업로드합니다.
3. `index.html`이 저장소 루트에 있는지 반드시 확인합니다.
4. 변경 사항을 커밋하고 기본 브랜치(main)에 푸시합니다.

> ⚠️ ZIP 파일 자체가 아니라 ZIP을 푼 **내부 파일 전체**를 저장소 루트에 올리세요.

---

## 5. Vercel 배포 방법

1. [vercel.com](https://vercel.com)에서 **Add New Project**를 클릭합니다.
2. GitHub 저장소를 연결합니다.
3. 아래 배포 설정값을 적용합니다.
4. **Deploy** 버튼을 클릭합니다.

---

## 6. Vercel 배포 설정값

| 항목 | 값 |
|------|-----|
| Framework Preset | **Other** |
| Root Directory | `.` (저장소 루트) |
| Build Command | *(비워둠)* |
| Output Directory | *(비워둠)* |
| Install Command | *(비워둠)* |
| Environment Variables | **필요 없음** |

---

## 7. 배포 후 확인해야 할 URL

배포 완료 후 아래 URL이 정상 작동하는지 직접 확인하세요.

```
https://YOUR-VERCEL-DOMAIN.vercel.app/
https://YOUR-VERCEL-DOMAIN.vercel.app/og-image.png
https://YOUR-VERCEL-DOMAIN.vercel.app/robots.txt
https://YOUR-VERCEL-DOMAIN.vercel.app/sitemap.xml
https://YOUR-VERCEL-DOMAIN.vercel.app/llms.txt
```

---

## 8. 카카오톡 공유 미리보기 확인 방법

1. 배포된 URL을 카카오톡 채팅창에 붙여넣습니다.
2. 링크 미리보기(제목·설명·이미지)가 정상적으로 표시되는지 확인합니다.
3. 미리보기가 이전 내용으로 나오면 아래 OG 캐시 초기화를 진행합니다.

### 카카오 OG 캐시 초기화 방법

[카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에 접속 → 배포 URL 입력 → **캐시 초기화** 버튼 클릭

---

## 9. 도메인 확정 후 수정해야 할 항목

Vercel 도메인이 확정되면 아래 `YOUR-VERCEL-DOMAIN` 부분을 실제 도메인으로 교체하세요.

**index.html** (5곳):
```html
<meta property="og:image" content="https://실제도메인/og-image.png">
<meta property="og:url" content="https://실제도메인/">
<meta name="twitter:image" content="https://실제도메인/og-image.png">
<link rel="canonical" href="https://실제도메인/">
<!-- Schema.org JSON-LD 안의 "image" 값 -->
```

**robots.txt** (1곳):
```
Sitemap: https://실제도메인/sitemap.xml
```

**sitemap.xml** (1곳):
```xml
<loc>https://실제도메인/</loc>
```

**llms.txt** (1곳):
```
사이트: https://실제도메인/
```

---

## 10. 주의사항

- `assets` 폴더의 위치와 파일명을 변경하면 이미지 경로가 깨질 수 있습니다.
- `style.css`와 `script.js`는 `index.html`과 같은 루트 위치를 유지해야 합니다.
- 이 프로젝트는 정적 HTML 방식이므로 `package.json`, `node_modules`, 환경 변수는 필요하지 않습니다.
- GitHub에 업로드할 때 ZIP 파일 자체가 아니라 ZIP을 푼 내부 파일 전체를 올리세요.
- `favicon.ico`는 포함되어 있지 않습니다. `index.html`의 emoji SVG favicon이 대신 사용됩니다. 별도 `.ico` 파일이 필요하다면 [favicon.io](https://favicon.io)에서 생성하여 루트에 추가하세요.

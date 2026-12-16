# 리키의 아카이브 — 정적 홈페이지

`리키.홈페이지.한국`에 올릴 개인 아카이브입니다. 서버도, 설치 프로그램도 필요 없는 **정적 페이지**라서 이 폴더를 그대로 GitHub Pages에 올리면 바로 열립니다.

## 지금 배포된 곳

- 라이브 주소: **https://bonjourricky.github.io/**
- 저장소: https://github.com/bonjourricky/Bonjourricky.github.io (Public)
- 배포 방식: `main` 브랜치 루트를 GitHub Pages가 그대로 게시합니다. `main`에 커밋을 푸시하면 1~2분 뒤 사이트에 반영됩니다.
- 주소가 `bonjourricky.github.io`인 이유: 저장소 이름이 `<아이디>.github.io`이면 그 저장소가 곧 루트 사이트가 됩니다. (2026-12-14 첫 배포)

## 폴더 구성

```
website/
├─ index.html          ← 페이지 전체 (디자인 + 화면 동작)
├─ items.js            ← 콘텐츠 목록 (영상·자료·메모)
├─ images/             ← 표지·앱 아이콘·영상 카드 썸네일만 남아 있습니다
│  ├─ cover-poster.jpg             (첫 장 영상 표지·첫 프레임 포스터)
│  ├─ app-icon-192.png, app-icon-512.png
│  └─ video1_thumb.jpg ~ video7_thumb.jpg  (영상 카드 썸네일)
├─ videos/             ← 쇼츠 영상 파일(.mp4)과 첫 장 오프닝 영상(signature-intro.mp4)
├─ favicon.ico, manifest.json
└─ README.md           ← 이 문서
```

> 2026-12-16: 홈페이지를 **영상 전용**으로 정리했습니다. 웹툰 이미지(`*.webp`)와 “이미지” 탭은 지웠고, 표지·앱 아이콘·영상 썸네일·자료·메모는 그대로입니다.

## 미리 보기

`index.html` 파일을 더블클릭하면 브라우저에서 바로 열립니다. (인터넷 없이도 영상 카드까지 다 보입니다. 영상 재생도 로컬에서 됩니다.)

## 콘텐츠 추가하는 법

`items.js`를 열고 목록만 고치면 됩니다. **카드 순서는 목록에 적은 순서**입니다.

### 1) 웹툰 이미지 — `WEBTOONS` (지금은 비어 있음)

```js
{
  title: '사상체질 30초 자가진단',
  tag: '사상체질',
  date: '2026.12.14',
  image: 'images/sasang-diagnosis.webp',        // 크게 보기용 원본
  thumb: 'images/sasang-diagnosis-thumb.webp',  // 카드용 작은 이미지
  desc: '카드에 보일 한 줄 설명',
  alt: '이미지 설명 (화면 읽기 프로그램·검색용)'
}
```

- 영상 전용으로 정리하면서 배열을 비워 두었습니다. 나중에 이미지를 다시 올릴 때는 `images/` 폴더에 WebP로 줄여 넣고 이 배열에 항목을 추가하면 카드가 다시 나옵니다. (“이미지” 탭까지 되살리려면 `index.html`의 필터 버튼 한 줄을 다시 넣으면 됩니다.)
- 세로 이미지는 3:4 비율(예: 864×1152)에 맞춰집니다.

### 2) 쇼츠·영상 — `VIDEOS`

`url`만 채우면 카드가 실제 영상으로 바뀝니다. 유튜브 쇼츠·일반 영상, 인스타 릴스 주소를 그대로 붙이면 됩니다.

```js
{
  platform: 'youtube',
  title: '유튜브 쇼츠',
  tag: 'YouTube Shorts',
  date: '',
  url: 'https://www.youtube.com/shorts/영상ID',   // ← 여기만 채우기
  desc: '링크를 넣으면 세로 영상이 여기서 바로 재생됩니다.',
  alt: '유튜브 쇼츠'
}
```

- 유튜브는 썸네일이 자동으로 붙고, 카드를 누르면 페이지 안에서 바로 재생됩니다.
- 인스타 릴스는 카드를 누르면 릴스가 페이지 안에 열립니다.
- `url`을 비워두면 지금처럼 **샘플 자리**로 보입니다. 두 칸은 지우지 말고 주소만 채워 넣으면 됩니다.

### 3) 자료·메모 — `NOTES`

```js
{
  title: '메모 제목',
  tag: '건강 · 메모',
  date: '2026.12.20',
  excerpt: '카드에 보일 두세 줄 요약',
  body: `
    <p class="lead">도입 문장.</p>
    <h3>소제목</h3>
    <p>본문.</p>
    <ul><li>목록 항목</li></ul>
  `
}
```

`body` 안에는 `<p>`, `<h3>`, `<ul><li>`, `<blockquote>`, `<strong>`을 쓸 수 있습니다.

## GitHub Pages에 올리기

1. github.com에서 **New repository** → 이름 예: `rikki-archive` → **Public** → Create.
2. 저장소에서 **Add file → Upload files** → 이 폴더의 `index.html`, `images` 폴더(안의 파일 전부)를 끌어다 놓고 **Commit changes**.
   - `index.html`이 저장소 **최상단**에 있어야 합니다. (`website/index.html`이 아니라 `index.html`)
3. **Settings → Pages** → Build and deployment → Source: **Deploy from a branch** → Branch: **main**, 폴더 **/ (root)** → **Save**.
4. 1~2분 뒤 `https://<깃허브아이디>.github.io/rikki-archive/` 로 열립니다.

## 리키.홈페이지.한국 연결

1. [내도메인.한국](https://내도메인.한국)에서 `리키.홈페이지.한국`을 등록합니다. (무료 서브도메인, 기간이 있어 만료 전에 연장해야 합니다.)
2. 내도메인.한국의 **DNS 관리**에서 레코드를 추가합니다.
   - 타입: `CNAME`
   - 호스트: `리키`
   - 값: `<깃허브아이디>.github.io`
3. GitHub 저장소 **Settings → Pages → Custom domain** 에 `리키.홈페이지.한국`을 넣고 **Save**.
   - DNS 확인이 되면 **Enforce HTTPS**를 켭니다. (한글 도메인은 내부적으로 `xn--…` 형식으로 저장됩니다.)
4. 이때 저장소에 `CNAME` 파일이 자동으로 생깁니다. **이 폴더에는 일부러 넣지 않았습니다.** 도메인 연결 전에 넣으면 `github.io` 주소가 그 도메인으로 넘어가서 페이지가 안 열릴 수 있기 때문입니다.

## 참고

- 첫 화면 표지: 시그니처 오프닝 영상(`videos/signature-intro.mp4`, 9:16·1.5초)이 자동 반복 재생됩니다. 영상이 뜨기 전에는 `images/cover-poster.jpg` 포스터가 보이고, 표지를 누르면 아카이브로 들어갑니다.
- 다크·라이트 테마: 오른쪽 위 해·달 버튼. 마지막 선택은 그 브라우저에 기억됩니다.
- 카테고리 필터, 영상·메모 라이트박스(키보드 ←/→/Esc, 모바일은 좌우로 밀기) 모두 자바스크립트가 켜져 있어야 동작합니다.
- 나중에 도메인을 바꾸면 `index.html`의 제목·설명·헤더의 `리키.홈페이지.한국` 부분만 바꾸면 됩니다.

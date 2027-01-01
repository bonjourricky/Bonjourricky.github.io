/* =========================================================
   📌 어나더 스토리(another.html) 전용 콘텐츠 목록
   - another.html 은 이 파일만 불러옵니다. (index.html의 items.js와 별개)
   - 새 영상을 올릴 때: 영상은 videos/ 폴더에, 썸네일은 images/ 폴더에 넣고
     아래 ANOTHER_VIDEOS 맨 위에 항목 하나만 추가하면 돼요.
   - cat 값: 'momochi' (리키와 모찌) / 'comic' (코믹 스페셜)
     (예전 이름 'delinquent'도 comic으로 자동 처리돼요)
   - 새 시리즈(예: '참깨 일기')는 ANOTHER_CATEGORIES에 한 줄 추가하고
     영상 항목에 같은 cat 값을 적으면 탭이 저절로 생겨요.
   - 맨 위가 최신순으로 보여요.
   ========================================================= */

/* 카테고리 필터 탭 */
const ANOTHER_CATEGORIES = [
  { key: 'all', label: '전체' },
  { key: 'momochi', label: '리키와 모찌' },
  { key: 'comic', label: '코믹 스페셜' }
];

const ANOTHER_VIDEOS = [
  {
    cat: 'comic',
    title: '결재라인 편 · 수정 세 번 넘기면 끝',
    meta: '46.5초 · 오피스 코믹 풍자 · 리키와 모찌',
    video: 'videos/another-approval-pipeline-v6.mp4',
    thumb: 'images/another-approval-pipeline-v6-thumb.jpg',
    alt: '그을음이 묻은 채 둘 다 갈색 서류철을 꼭 쥐고 멍하게 서로 바라보는 리키와 모찌의 오피스 코믹 풍자 영상'
  },
  {
    cat: 'momochi',
    title: 'Happy 2027! 새해 인사 카드',
    meta: '8.9초 · 리키와 모찌',
    video: 'videos/another-happy-2027-9s.mp4',
    thumb: 'images/another-happy-2027-9s-thumb.jpg',
    alt: '2026을 발차기로 보내고 파티 선글라스 쓴 리키와 모찌가 황금 2027 숫자 양옆에서 환하게 웃으며 2027을 맞이하는 9초 코믹 새해 인사 카드'
  },
  {
    cat: 'momochi',
    title: '리키와 모찌 · 여름 하늘 여행 필름 (3D)',
    meta: '약 20초 · 무대사 힐링 필름 · 리키와 모찌',
    video: 'videos/another-summer-film-3d.mp4?v=2',
    thumb: 'images/another-summer-film-3d-thumb.jpg?v=2',
    alt: '청량한 여름 하늘과 커다란 구름 아래, 물웅덩이에 비친 자신들을 내려다보며 웃는 민트 헤드폰의 3D 사막여우 리키와 분홍 리본·분홍 니트의 토끼 모찌'
  },
  {
    cat: 'momochi',
    title: '리키와 모찌 · 옥상 코믹 댄스',
    meta: '45.0초 · 리키와 모찌',
    video: 'videos/another-rooftop-dance-45s.mp4?v=2',
    thumb: 'images/another-rooftop-45s-thumb.jpg',
    alt: '옥상에서 볼을 맞대고 웃으며 브이를 하는 사막여우 리키와 분홍 니트를 입은 토끼 모찌'
  },
  {
    cat: 'momochi',
    title: '리키와 모찌 · 겨울 복도 미러링 댄스',
    meta: '45.0초 · 리키와 모찌',
    video: 'videos/another-hallway-dance-15s.mp4?v=2',
    thumb: 'images/another-hallway-15s-thumb.jpg?v=2',
    alt: '불빛 장식이 걸린 겨울 복도에서 나란히 눈을 감고 환하게 웃으며 하이킥을 차는 사막여우 리키와 빨간 목도리를 한 토끼 모찌'
  },
  {
    cat: 'momochi',
    title: '리키와 모찌 · 옥상 커플 댄스',
    meta: '15.0초 · 리키와 모찌',
    video: 'videos/another-rooftop-dance-15s.mp4',
    thumb: 'images/another-rooftop-15s-thumb.jpg',
    alt: '옥상에서 나란히 서서 윙크하며 발바닥 브이를 하는 사막여우 리키와 토끼 모찌'
  },
  {
    cat: 'comic',
    title: '하트 스티커와 두 개의 우유병',
    meta: '30.0초 · 무대사 3D · SFX 전용 · 불량 리키',
    video: 'videos/special-heart-sticker.mp4',
    thumb: 'images/special_heart_sticker_thumb.jpg',
    alt: '저녁 골목 계단에 나란히 앉아 우유병을 들고 마주 보며 웃는 사막여우 리키와 토끼 친구'
  },
  {
    cat: 'comic',
    title: '무대사 불량 리키 · 좋아하는 친구 앞 고장',
    meta: '29.5초 · 글로벌 무대사 슬랩스틱 · 불량 리키',
    video: 'videos/special-silent-crush.mp4',
    thumb: 'images/special_silent_crush_thumb.jpg',
    alt: '계단에 앉아 한쪽 눈을 윙크하며 엄지척하는 사막여우 리키'
  },
  {
    cat: 'comic',
    title: '좋아하는 사람 앞에서 왜 바보가 될까',
    meta: '50.8초 · 불량 리키 연애 심리',
    video: 'videos/special-crush.mp4',
    thumb: 'images/special_crush_thumb.jpg',
    alt: '옆눈을 흘기며 시크하게 웃는 사막여우 리키의 클로즈업'
  },
  {
    cat: 'comic',
    title: '불량 리키 · 기본귀속오류',
    meta: '35.7초 · 불량 리키 특별판 · 밝은 회색 나시',
    video: 'videos/special-fae-v2.mp4',
    thumb: 'images/special_fae_v2_thumb.jpg',
    alt: '밝은 회색 나시를 입고 카메라를 바라보며 웃는 사막여우 리키의 클로즈업'
  }
];

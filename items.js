/* =========================================================
   📌 리키의 아카이브 콘텐츠 목록 (여기만 수정하시면 됩니다!)
   - 웹 에디터(github.dev)에서 이 파일만 고치고 저장(Commit)하세요.
   - 영상 파일은 videos/ 폴더에, 썸네일은 images/ 폴더에 넣으시면 됩니다.
   - 2026-12-16: 홈페이지를 영상 전용으로 정리했습니다. 웹툰 이미지(WEBTOONS)는
     비워 두었고, 나중에 다시 넣고 싶으면 아래 WEBTOONS 배열에 항목을 추가하면 됩니다.
   - topic 값: 'sasang'(사상체질), 'relationship'(인간관계), 'analects'(논어), 'emotion'(감성)
   ========================================================= */

/* 이미지 웹툰 — 영상 전용 정리로 비움 (다시 쓰려면 여기에 항목 추가) */
const WEBTOONS = [];

const VIDEOS = [
  {
    topic: 'emotion',
    title: '못 딴 포도는 왜 신 포도가 될까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.22',
    file: 'videos/cognitive-dissonance.mp4?v=2',
    thumb: 'images/video25_thumb.jpg',
    desc: '겨울 햇살이 스며드는 유리 온실, 높이 매달린 포도를 못 따자 리키는 세 번 뛰었다가 세 번 엉덩방아를 찧었어요. 그러곤 팔짱을 끼고 “저 포도, 분명 시어.”라고 말했죠. 바라는 것과 현실이 어긋나서 불편한 마음, 인지 부조화예요. 닿지 않은 마음은 맛부터 깎아내려요. 그런데 참깨는 아까부터 몰래 먹고 있었답니다. 리키의 입에선 군침이 줄줄 흘렀어요. 못 가진 걸 깎아내리기 전에, 갖고 싶었다고 말해도 돼요 🦊 구독하시면 다음 심리 한 컷도 만나요. (약 41초)',
    alt: '못 딴 포도는 왜 신 포도가 될까? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '친구한테는 다정한데, 나한테는 왜 못할까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.21',
    file: 'videos/self-distancing.mp4?v=1',
    thumb: 'images/video24_thumb.jpg',
    desc: '새벽 동네 빨래방, 흰 양말이 분홍색이 되자 리키는 일기장에 자기를 마구 혼냈어요. 참깨가 말했죠. “이 문장, 친구 이름으로 바꿔 읽어볼래?” 내 일을 한 걸음 떨어져서 남의 일처럼 바라보는 것, 자기 거리두기예요. 한 발만 떨어지면 나도 내 편이 돼요. 친구한테 하던 말, 오늘은 나한테도 해줘도 돼요 🦊 구독하시면 다음 심리 한 컷도 만나요. (약 39초)',
    alt: '친구한테는 다정한데, 나한테는 왜 못할까? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '다들 뒤돌아 서 있으면, 나도 돌아설까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.21',
    file: 'videos/conformity-effect.mp4?v=1',
    thumb: 'images/video23_thumb.jpg',
    desc: '엘리베이터 안, 다들 거울 벽을 향해 서 있는데 리키 혼자만 문 쪽을 보고 섰어요. 눈치가 보여 결국 슬쩍 돌아서고 마는 마음, 동조 효과예요. 이유를 묻기 전에 몸이 먼저 따라가거든요. 다 같이 서 있으면 이유는 묻지 않게 돼요. 이유 없이 따라 선 나를, 너무 탓하진 말아요 🦊 구독하시면 사막여우 심리 한 컷을 이어서 보실 수 있어요. (약 39초)',
    alt: '다들 뒤돌아 서 있으면, 나도 돌아설까? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '아홉 개를 가졌는데, 왜 한 개만 보일까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.21',
    file: 'videos/loss-aversion.mp4?v=2',
    thumb: 'images/video22_thumb.jpg?v=2',
    desc: '조개를 열 개 주웠는데 파도가 하나를 쓸어갔어요. 주머니는 아직 묵직한데 마음은 잃은 하나에 가 있죠. 얻는 기쁨보다 잃는 아픔이 더 크게 느껴지는 마음, 손실 회피예요. 잃은 건 크게 울고, 가진 건 조용히 빛나요. 네 주머니엔 아직 반짝이는 것들이 가득해요 🦊 구독하시면 매일 사막여우 심리 한 컷을 보실 수 있어요. (약 39초)',
    alt: '아홉 개를 가졌는데, 왜 한 개만 보일까? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '반밖에? 반이나? 같은 컵인데 왜 기분이 달라질까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.20',
    file: 'videos/framing-effect.mp4?v=2',
    thumb: 'images/video21_thumb.jpg',
    desc: '똑같은 반 컵인데 어떤 날은 “반밖에”로, 어떤 날은 “반이나”로 보이죠. 같은 사실도 어떤 틀에 담느냐로 달라 보이는 마음, 프레이밍 효과예요. 오늘 네 컵엔 아직 따뜻한 물이 남아 있어요 🦊 구독하시면 매일 사막여우 심리 한 컷을 보실 수 있어요. (약 37초)',
    alt: '반밖에? 반이나? 같은 컵인데 왜 기분이 달라질까? 사막여우 쇼츠'
  },
  {
    topic: 'relationship',
    title: '거절을 못 하면 생기는 일',
    tag: '사막여우 쇼츠',
    date: '2026.12.20',
    file: 'videos/refusal-fox.mp4?v=3',
    thumb: 'images/video1_thumb.jpg?v=2',
    desc: '“아 네, 제가 할게요!” 여기, 거절을 못 하는 사막여우가 있습니다. 밤마다 후회하던 사막여우가 이번엔 딱 한 번, 어렵다고 말해 보기로 해요 🦊 (약 29초)',
    alt: '거절을 못 하면 생기는 일 쇼츠 영상'
  },
  {
    topic: 'emotion',
    title: '삐뚤게 만든 의자, 왜 버리기가 싫을까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.20',
    file: 'videos/ikea-effect.mp4?v=1',
    thumb: 'images/video20_thumb.jpg',
    desc: '삐뚤어도, 나사가 거꾸로여도 내가 만든 건 이상하게 못 버리게 되죠. 직접 만든 것에 애착이 더 붙는 마음을 이케아 효과라고 해요. 서툰 자국에 내 시간이 남아 있어서 그래요 🦊🪑 구독하시면 매일 사막여우 심리 한 컷을 보실 수 있어요. (약 38초)',
    alt: '삐뚤게 만든 의자, 왜 버리기가 싫을까? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '10만 원이 왜 싸게 느껴질까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.20',
    file: 'videos/anchoring-effect.mp4?v=3',
    thumb: 'images/video19_thumb.jpg',
    desc: '10만 원이 왜 싸게 느껴질까요? 처음 본 숫자가 기준이 되어 다음 가격이 싸게 느껴지는 마음, 앵커링 효과예요. 숫자 하나에 마음 맡기지 말고 내 기준을 먼저 세워 보세요 🦊🎧 구독하시면 매일 사막여우 심리 한 컷을 보실 수 있어요. (약 38초)',
    alt: '10만 원이 왜 싸게 느껴질까? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '이 운세, 왜 나만 아는 것 같지?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.19',
    file: 'videos/barnum-effect.mp4?v=2',
    thumb: 'images/video18_thumb.jpg',
    desc: '누구에게나 맞는 말이 나에게만 꼭 맞는 것처럼 느껴지나요? 모호한 설명을 내 이야기로 받아들이는 바넘 효과 이야기예요. (약 30초)',
    alt: '이 운세, 왜 나만 아는 것 같지? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '내 불안, 다 들킨 줄 알았어',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.18',
    file: 'videos/transparency-illusion.mp4?v=1',
    thumb: 'images/video17_thumb.jpg',
    desc: '발표할 때 떨리는 거, 다 티 난 줄 알았어? 남들은 내 떨림보다 자기 생각에 더 바빠요. 내 감정이 남에게 실제보다 훨씬 잘 보인다고 느끼는 투명성 착각 이야기예요. (약 21초)',
    alt: '내 불안, 다 들킨 줄 알았어 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '친구가 늦으면 성격 탓, 내가 늦으면 버스 탓?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.18',
    file: 'videos/fundamental-attribution.mp4?v=2',
    thumb: 'images/video16_thumb.jpg',
    desc: '친구가 늦으면 “원래 저래”, 내가 늦으면 “버스 탓”. 남의 행동은 성격으로, 내 행동은 상황으로 보는 기본적 귀인 오류 이야기예요. (약 34초)',
    alt: '친구가 늦으면 성격 탓, 내가 늦으면 버스 탓? 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '바꾸기 싫은 게 아니라 익숙한 거야',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.18',
    file: 'videos/status-quo-bias.mp4',
    thumb: 'images/video15_thumb.jpg',
    desc: '더 좋은 길이 있는데도 늘 하던 대로 가는 이유는 게으름이 아니라, 뇌가 아는 길을 안전하다고 착각하는 현상유지 편향 때문이에요. (약 33초)',
    alt: '바꾸기 싫은 게 아니라 익숙한 거야 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '수백 명 소리 속에서 내 이름만 들린 이유',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.18',
    file: 'videos/cocktail-party.mp4',
    thumb: 'images/video14_thumb.jpg',
    desc: '시끄러운 대합실에서도 내 이름만 또렷이 들리는 순간, 뇌가 소음은 거르고 중요한 소리만 골라 듣는 칵테일파티 효과. (약 31초)',
    alt: '수백 명 소리 속에서 내 이름만 들린 이유 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '다들 나만 보는 것 같은 이유',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.18',
    file: 'videos/spotlight-effect.mp4?v=2',
    thumb: 'images/video13_thumb.jpg',
    desc: '카페에서 컵을 쏟고 다들 나만 보는 것 같았던 순간, 사실 아무도 신경 쓰지 않았어요. 내 실수만 크게 보이는 스포트라이트 효과. (약 30초)',
    alt: '다들 나만 보는 것 같은 이유 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '왜 맨날 시간이 모자랄까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.17',
    file: 'videos/planning-fallacy.mp4',
    thumb: 'images/video12_thumb.jpg',
    desc: '10분이면 된다던 포장이 왜 한 시간 걸렸을까요? 뇌가 방해 없는 세상의 시간만 계산하는 계획 오류 이야기. (약 27초)',
    alt: '왜 맨날 시간이 모자랄까 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '첫인상이 전부를 가리는 이유',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.17',
    file: 'videos/halo-effect.mp4',
    thumb: 'images/video11_thumb.jpg',
    desc: '목소리 하나 좋았을 뿐인데 왜 다 좋아 보일까요? 한 가지 좋은 인상이 다른 판단까지 번지는 후광 효과. (약 32초)',
    alt: '첫인상이 전부를 가리는 이유 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '하루가 나빴던 건 마지막 때문일지도 몰라',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.17',
    file: 'videos/peak-end.mp4',
    thumb: 'images/video10_thumb.jpg',
    desc: '기억은 하루 전체를 찍지 않아요. 가장 강렬한 순간과 마지막 장면으로 하루를 판단하는 피크엔드 법칙. (약 33초)',
    alt: '하루가 나빴던 건 마지막 때문일지도 몰라 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '자주 보면 왜 정이 들까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.16',
    file: 'videos/mere-exposure.mp4',
    thumb: 'images/video9_thumb.jpg',
    desc: '익숙함이 만드는 마음 1/3 · 단순 노출 효과 — 처음엔 별로였던 노래도 자주 보면 정이 들어요. (약 33초)',
    alt: '자주 보면 왜 정이 들까 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '왜 칭찬보다 비난이 오래 남을까?',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.16',
    file: 'videos/negativity-bias.mp4',
    thumb: 'images/video8_thumb.jpg',
    desc: '칭찬 열 개보다 아픈 말 하나가 더 오래 남는 이유. 우리 뇌의 부정성 편향 이야기예요. (30초)',
    alt: '왜 칭찬보다 비난이 오래 남을까 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '믿고 싶은 것만 보이는 이유',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.16',
    file: 'videos/confirmation-bias.mp4',
    thumb: 'images/video7_thumb.jpg',
    desc: '왜 내 말만 안 들리는 것 같을까요? 우리 뇌는 믿고 싶은 것만 골라 본대요. (확증 편향 · 30초)',
    alt: '믿고 싶은 것만 보이는 이유 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '자기 전 후회만 떠오르는 이유',
    tag: '사막여우 쇼츠 · 인지심리',
    date: '2026.12.16',
    file: 'videos/zeigarnik.mp4',
    thumb: 'images/video6_thumb.jpg',
    desc: '뇌는 끝낸 일보다 아쉬움이 남은 일을 오래 붙잡는대요. 자이가르닉 효과, 미완성인 채로 두어도 오늘은 충분해요.',
    alt: '자기 전 후회만 떠오르는 이유 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '먼저 고맙다고 말하면 생기는 일',
    tag: '사막여우 쇼츠 · 감성',
    date: '2026.12.15',
    file: 'videos/gratitude.mp4',
    thumb: 'images/video5_thumb.jpg',
    desc: '고마운 마음을 말로 못 꺼내는 사막여우. 먼저 “고마워, 네 덕분이야”라고 말했을 때 생기는 일.',
    alt: '먼저 고맙다고 말하면 생기는 일 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '엄마 전화가 무서운 진짜 이유',
    tag: '사막여우 쇼츠 · 감성',
    date: '2026.12.15',
    file: 'videos/mom-call.mp4',
    thumb: 'images/video4_thumb.jpg',
    desc: '밤 10시, 엄마 전화벨에 심장이 먼저 뛰는 이유. 그래도 목소리만 들어도 엄마는 안심하니까요.',
    alt: '엄마 전화가 무서운 진짜 이유 사막여우 쇼츠'
  },
  {
    topic: 'emotion',
    title: '축하하면서도 마음이 작아질 때',
    tag: '사막여우 쇼츠 · 감성',
    date: '2026.12.14',
    file: 'videos/my-pace.mp4',
    thumb: 'images/video3_thumb.jpg',
    desc: '남 좋은 소식에 축하하면서도 작아지는 마음. 오늘은 남 속도가 아니라, 내 속도를 믿어볼래요.',
    alt: '축하하면서도 마음이 작아질 때 — 오늘은 내 속도를 믿어볼래 사막여우 쇼츠'
  },
  {
    topic: 'relationship',
    title: '내 말에만 답이 없을 때',
    tag: '사막여우 쇼츠',
    date: '2026.12.14',
    file: 'videos/unanswered-fox.mp4',
    thumb: 'images/video2_thumb.jpg',
    desc: '“얘들아, 나 오늘 좀 힘들었어…” 내 말에만 답이 없을 때, 왜 이렇게 서운할까요?',
    alt: '내 말에만 답이 없을 때 쇼츠 영상'
  }
];

const NOTES = [
  {
    topic: 'sasang',
    title: '사상체질 30초 자가진단 요약',
    tag: '건강 · 메모',
    date: '2026.12.14',
    excerpt: '태양인은 목·어깨, 태음인은 허리·배, 소양인은 가슴, 소음인은 아담한 체형. 네 체질의 특징을 한 장으로 정리.',
    body: `
      <p class="lead">웹툰으로 만든 사상체질 카드의 내용을 글로 옮겨 적었습니다. 재미로 보는 요약이니, 몸 상태가 신경 쓰이면 한의원 진료가 먼저입니다.</p>
      <h3>태양인 — 목·어깨 발달, 하체는 슬림</h3>
      <p>대범하고 직진하는 리더형. 창의적인 아이디어가 잘 나오고 결단이 빠릅니다. 대신 하체가 약해 무리하면 쉽게 지칩니다.</p>
      <h3>태음인 — 허리·배가 튼튼한 골격</h3>
      <p>참을성과 뚝심이 좋고 먹는 것에서 위안을 얻습니다. 땀을 잘 흘리면 개운해지고, 살이 붙기 쉬워 꾸준한 움직임이 약입니다.</p>
      <h3>소양인 — 가슴이 넓고 하체는 날씬</h3>
      <p>열이 많은 활동형. 성격이 급하고 사교적이며 말이 앞섭니다. 찬 음식이 잘 맞고, 열을 올리는 야식은 피하는 편이 좋습니다.</p>
      <h3>소음인 — 아담한 체형, 손발이 참</h3>
      <p>소심하고 꼼꼼하며 속이 깊습니다. 찬 음식과 찬 바람에 약하고 소화가 예민합니다. 따뜻한 음식과 충분한 휴식이 보약입니다.</p>
      <p class="caveat">※ 재미로 보는 요약입니다. 체질 감별과 진단은 한의원에서 받는 것이 정확합니다.</p>
    `
  },
  {
    topic: 'analects',
    title: '감성 글귀 모음 · 논어',
    tag: '글귀 · 논어',
    date: '2026.12.14',
    excerpt: '말만 번지르르한 사람은 거르자. 2,500년 전 문장이 지금도 딱 맞는 이유.',
    body: `
      <p class="lead">웹툰으로 그린 논어 구절을 원문과 함께 모았습니다. 짧게 읽고 오래 남는 문장들.</p>
      <blockquote>
        <p><strong>巧言令色, 鮮矣仁</strong></p>
        <p>말만 번지르르한 사람은 거르자.</p>
        <p class="src">논어 학이편(學而篇)</p>
      </blockquote>
      <blockquote>
        <p><strong>知之爲知之, 不知爲不知, 是知也</strong></p>
        <p>아는 것을 안다 하고, 모르는 것을 모른다 하는 것이 참된 앎이다.</p>
        <p class="src">논어 위정편(爲政篇)</p>
      </blockquote>
      <blockquote>
        <p><strong>三人行, 必有我師焉</strong></p>
        <p>세 사람이 길을 가면 그중 반드시 내 스승이 있다.</p>
        <p class="src">논어 술이편(述而篇)</p>
      </blockquote>
      <blockquote>
        <p><strong>學而時習之, 不亦說乎</strong></p>
        <p>배우고 때때로 익히면 또한 기쁘지 아니한가.</p>
        <p class="src">논어 학이편(學而篇)</p>
      </blockquote>
    `
  },
  {
    topic: 'relationship',
    title: '직장에서 나를 지키는 세 줄',
    tag: '관계 · 메모',
    date: '2026.12.14',
    excerpt: '“제가 할게요”가 어느새 내 몫이 되는 날. 좋은 사람이 되려다 나를 잃지 않기.',
    body: `
      <p class="lead">웹툰 카드에 담은 장면을 세 줄로 줄여 봤습니다.</p>
      <ol>
        <li><strong>“아, 네, 제가 할게요!”</strong> — 그 한마디로 시작한 일이 어느새 내 몫이 됩니다.</li>
        <li><strong>“근데 왜 나만 남았지…”</strong> — 남들 다 퇴근한 사무실에 남은 건 착해서가 아니라, 거절을 미뤘기 때문입니다.</li>
        <li><strong>“거절 좀 할걸 그랬어!”</strong> — 다음엔 한 박자 쉬고 대답하기. 바로 “네”가 나오는 습관을 하루씩 늦추는 것부터.</li>
      </ol>
      <p>모두에게 좋은 사람으로 남으려다, 정작 나에게는 한 번도 다정하지 못했다는 문장이 제일 오래 남습니다.</p>
    `
  }
];

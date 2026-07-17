// =====================================================================
// 방탈출 카페용 가짜 카카오톡 시나리오 데이터
// 이 파일만 수정하면 등장인물 / 채팅방 / 대화 내용이 전부 바뀝니다.
// 주인공(플레이어) = 민수
// =====================================================================

export type CharacterId = string;

/** 등장인물 (친구) */
export interface Character {
  id: CharacterId;
  name: string;
  /** 프로필 사진 경로 (public 기준, 예: "/friend1.png"). 없으면 emoji 사용 */
  photo?: string;
  /** photo 가 없을 때 쓰는 이모지 */
  emoji: string;
  /** 프로필 배경색 (photo 없을 때) */
  color: string;
  /** 상태 메시지 — 여기에도 단서를 숨길 수 있음 */
  statusMessage?: string;
}

/** 메시지 한 줄 */
export interface Message {
  id: string;
  /** 보낸 사람. "me" 이면 내가 보낸 것(오른쪽 노란 말풍선). 날짜 구분선이면 생략 */
  senderId?: CharacterId | "me";
  /** 텍스트 메시지 내용 */
  text?: string;
  /** 시간 표시 (예: "오후 2:14"). 날짜 구분선이면 생략 */
  time?: string;
  /** 사진 첨부 단서 — public/ 아래 경로 또는 이모지 대체 */
  image?: string;
  /** true 이면 가운데 날짜 구분선으로 렌더 (senderId, time 무시) */
  dateDivider?: string;
}

/** 채팅방 */
export interface Room {
  id: string;
  /** 방 이름 (1:1 이면 상대 이름, 그룹이면 방 제목) */
  name: string;
  /** 참여자 (나 제외). 첫 번째 사람의 프로필이 채팅목록 썸네일로 쓰임 */
  participantIds: CharacterId[];
  /** 그룹채팅 여부 */
  isGroup: boolean;
  messages: Message[];
}

// ---------------------------------------------------------------------
// 내 프로필 (플레이어 = 민수)
// ---------------------------------------------------------------------
export const me: Character = {
  id: "me",
  name: "나",
  emoji: "🙂",
  color: "#9aa7b0",
  statusMessage: "",
};

// ---------------------------------------------------------------------
// 등장인물 (사진 매칭)
//   friend1(여) 박서연 · friend2(남) 이준호 · friend3(여) 한소희
//   friend4(남) 사장님 · friend5(여) 최유나
// ---------------------------------------------------------------------
export const characters: Character[] = [
  {
    id: "junho",
    name: "이준호",
    photo: "/friend2.png",
    emoji: "🧑",
    color: "#5b8def",
    statusMessage: "전화x 문자x",
  },
  {
    id: "seoyeon",
    name: "서여니 ❤️",
    photo: "/friend1.png",
    emoji: "👩",
    color: "#f06292",
    statusMessage: "영원히 민수꺼 ❤️",
  },
  {
    id: "sohee",
    name: "한소희",
    photo: "/friend3.png",
    emoji: "👩",
    color: "#26a69a",
    statusMessage: "인생...",
  },
  {
    id: "boss",
    name: "사장님",
    photo: "/friend4.png",
    emoji: "👔",
    color: "#8d6e63",
    statusMessage: "자영업 화이팅!",
  },
  {
    id: "yuna",
    name: "최유나",
    photo: "/friend5.png",
    emoji: "👩",
    color: "#ffb74d",
    statusMessage: "벚꽃 보러 갈 사람~",
  },
];

// 그룹 채팅에만 등장하는 인물 (친구목록에는 안 뜸)
export const groupOnly: Character[] = [
  { id: "woojin", name: "장우진", emoji: "🧑‍🎓", color: "#7986cb" },
  { id: "haneul", name: "김하늘", emoji: "🧑‍🎓", color: "#4db6ac" },
];

export const characterMap: Record<CharacterId, Character> = Object.fromEntries(
  [me, ...characters, ...groupOnly].map((c) => [c.id, c])
);

// ---------------------------------------------------------------------
// 채팅방 + 대화 내용 (여기에 단서를 심으세요)
// ---------------------------------------------------------------------
export const rooms: Room[] = [
  {
    id: "seoyeon",
    name: "서여니 ❤️",
    participantIds: ["seoyeon"],
    isGroup: false,
    messages: [
      { id: "s1", dateDivider: "오늘" },
      { id: "s2", senderId: "seoyeon", text: "자기야 일어났어?? 🥱", time: "오전 7:30" },
      { id: "s3", senderId: "seoyeon", text: "모닝콜이야~ 알바 늦겠다 얼른 일어나🔔", time: "오전 7:30" },
      { id: "s4", senderId: "me", text: "으으 5분만..", time: "오전 7:32" },
      { id: "s5", senderId: "seoyeon", text: "안돼!! 지금 안 일어나면 뽀뽀 없음", time: "오전 7:33" },
      { id: "s6", senderId: "me", text: "일어났어 일어났어 ㅋㅋㅋ", time: "오전 7:33" },
      { id: "s7", senderId: "seoyeon", text: "ㅋㅋㅋ착하네 우리 자기", time: "오전 7:34" },
      {
        id: "s8",
        senderId: "seoyeon",
        text: "아 맞다 저번에 말한 그 파스타집 토요일 7시로 예약했어!",
        time: "오전 7:35",
      },
      { id: "s9", senderId: "me", text: "오 거기 웨이팅 엄청 길다던데 대박", time: "오전 7:36" },
      { id: "s10", senderId: "seoyeon", text: "내가 누구야~ 자기 위해서 준비했지 😘", time: "오전 7:36" },
      { id: "s11", senderId: "me", text: "역시 서여니밖에 없어 ❤️", time: "오전 7:37" },
      {
        id: "s12",
        senderId: "seoyeon",
        text: "알바 잘하고 점심 뭐 먹었는지 꼭 보고해 알겠지?",
        time: "오전 7:38",
      },
      { id: "s13", senderId: "me", text: "넵!! 사랑해", time: "오전 7:38" },
      { id: "s14", senderId: "seoyeon", text: "나도 사랑해 우리 민수 💕", time: "오전 7:39" },
      { id: "s15", senderId: "me", text: "아 맞다 자기야 이번주에 영화보러 갈래?", time: "오전 7:40" },
      { id: "s16", senderId: "seoyeon", text: "좋아!! 무슨 영화 볼지 골라놔야겠다 ㅎㅎ", time: "오전 7:41" },
      {
        id: "s17",
        senderId: "seoyeon",
        text: "근데 나 이번주는 일요일밖에 시간이 안 돼 ㅠㅠ",
        time: "오전 7:41",
      },
      { id: "s18", senderId: "me", text: "흠... 그럼 어떻게 하지??", time: "오전 7:42" },
    ],
  },
  {
    id: "junho",
    name: "이준호",
    participantIds: ["junho"],
    isGroup: false,
    messages: [
      { id: "j1", dateDivider: "어제" },
      { id: "j2", senderId: "me", text: "야 너 유나 알지", time: "오후 9:10" },
      { id: "j3", senderId: "junho", text: "어 최유나? 왜", time: "오후 9:11" },
      { id: "j4", senderId: "me", text: "걔 진짜 개띠꺼워 ㅋㅋㅋㅋ", time: "오후 9:11" },
      {
        id: "j5",
        senderId: "me",
        text: "맨날 과제 도와달라 도와달라 하면서 정작 팀플에선 멘날 읽씹함 ㅋㅋㅋㅋ",
        time: "오후 9:12",
      },
      {
        id: "j6",
        senderId: "junho",
        text: "ㅋㅋㅋ맞아 저번 조별과제 때도 자료조사 한다 하고 아무것도 안 함ㅋㅋㅋ",
        time: "오후 9:13",
      },
      { id: "j7", senderId: "me", text: "그니까 ㅋㅋ 근데 발표는 또 지가 다 한 척", time: "오후 9:13" },
      { id: "j8", senderId: "me", text: "교수님 앞에서는 이빨 겁나까고 ㅋㅋㅋ", time: "오후 9:14" },
      { id: "j9", senderId: "junho", text: "인정.. 근데 걔 앞에선 절대 티내지 마라", time: "오후 9:15" },
      { id: "j10", senderId: "me", text: "당연하지 ㅋㅋ 나 그정도 눈치는 있어", time: "오후 9:15" },
      { id: "j11", senderId: "me", text: "암튼 걔랑 팀 되면 무조건 피해라 내 말 명심하고", time: "오후 9:16" },
      { id: "j12", senderId: "junho", text: "ㅋㅋㅋㅋ알겠어 명심할게", time: "오후 9:16" },
    ],
  },
  {
    id: "group301",
    name: "열정빌라 사람들",
    participantIds: ["sohee", "junho", "yuna"],
    isGroup: true,
    messages: [
      { id: "g1", dateDivider: "오늘" },
      { id: "g2", senderId: "sohee", text: "안녕하세요~ 열정빌라 반장입니다 ㅎㅎ", time: "오전 10:00" },
      {
        id: "g3",
        senderId: "sohee",
        text: "이번 주부터 분리수거 날이 화요일 → 목요일로 바뀌었어요! 착오 없으시길",
        time: "오전 10:01",
      },
      { id: "g4", senderId: "junho", text: "오 알려주셔서 감사합니다", time: "오전 10:05" },
      { id: "g5", senderId: "yuna", text: "헉 저 계속 화요일에 내놨는데 ㅠㅠ", time: "오전 10:06" },
      { id: "g6", senderId: "sohee", text: "유나님 ㅋㅋ 앞으로 목요일이에요~", time: "오전 10:07" },
      {
        id: "g7",
        senderId: "junho",
        text: "그리고 다들 계단에 택배 상자 좀 치워주세요.. 3층 복도 못 지나갑니다",
        time: "오전 10:10",
      },
      { id: "g8", senderId: "yuna", text: "헉 그거 저예요 죄송해요 오늘 치울게요🙏", time: "오전 10:11" },
      {
        id: "g9",
        senderId: "sohee",
        text: "아 그리고 이번 달 반상회는 토요일 저녁 7시 1층 필로티에서 합니다",
        time: "오전 10:15",
      },
      { id: "g10", senderId: "sohee", text: "다들 참석 부탁드려요~ 안 오시면 회비 두 배 ㅋㅋ", time: "오전 10:15" },
      { id: "g11", senderId: "junho", text: "ㅋㅋㅋ무섭다 꼭 갈게요", time: "오전 10:16" },
      { id: "g12", senderId: "me", text: "저도 참석하겠습니다!", time: "오전 10:20" },
      { id: "g13", senderId: "sohee", text: "넵 민수님 감사해요 😊", time: "오전 10:21" },
    ],
  },
  {
    id: "boss",
    name: "사장님",
    participantIds: ["boss"],
    isGroup: false,
    messages: [
      { id: "b1", dateDivider: "오늘" },
      { id: "b2", senderId: "boss", text: "민수야 오늘 몇 시 출근이지?", time: "오전 8:50" },
      { id: "b3", senderId: "me", text: "사장님 안녕하세요! 오늘 오후 2시부터입니다", time: "오전 8:52" },
      {
        id: "b4",
        senderId: "boss",
        text: "오케이 오늘 좀 바쁠 것 같은데 조금만 일찍 와줄 수 있어?",
        time: "오전 8:53",
      },
      { id: "b5", senderId: "me", text: "넵 1시 반까지 갈게요", time: "오전 8:54" },
      { id: "b6", senderId: "boss", text: "땡큐~ 어제 마감 깔끔하게 잘했더라 역시 믿음직해👍", time: "오전 8:55" },
      { id: "b7", senderId: "me", text: "감사합니다 ㅎㅎ", time: "오전 8:55" },
      { id: "b8", senderId: "boss", text: "아 그리고 오늘 신메뉴 나오는데 미리 맛봐", time: "오전 8:56" },
      { id: "b9", senderId: "me", text: "오 좋아요!!", time: "오전 8:56" },
      { id: "b10", senderId: "boss", text: "대신 SNS에 올려서 홍보 좀 해줘 ㅋㅋ", time: "오전 8:57" },
      { id: "b11", senderId: "me", text: "ㅋㅋㅋ네 알겠습니다", time: "오전 8:57" },
      { id: "b12", senderId: "boss", text: "이따 봐~ 조심히 와", time: "오전 8:58" },
    ],
  },
  {
    id: "yuna",
    name: "최유나",
    participantIds: ["yuna"],
    isGroup: false,
    messages: [
      { id: "y1", dateDivider: "오늘" },
      { id: "y2", senderId: "yuna", text: "민수야 오늘 전공수업 들어감?", time: "오후 12:10" },
      { id: "y3", senderId: "me", text: "어 3시 수업 있지 왜", time: "오후 12:12" },
      { id: "y4", senderId: "yuna", text: "나 오늘 알바땜에 못 가는데 출첵 좀 대신.. 🥺", time: "오후 12:13" },
      { id: "y5", senderId: "me", text: "ㅋㅋㅋ또? 교수님 요즘 얼굴 확인하시던데", time: "오후 12:14" },
      { id: "y6", senderId: "yuna", text: "헉 진짜?? 그럼 어카지", time: "오후 12:14" },
      { id: "y7", senderId: "me", text: "그냥 오는 게 나을걸.. 저번에도 결석 많잖아", time: "오후 12:15" },
      { id: "y8", senderId: "yuna", text: "하 알겠어 알바 빼고 갈게 ㅠㅠ", time: "오후 12:16" },
      {
        id: "y9",
        senderId: "yuna",
        text: "아 맞다 이번 팀플 자료조사 너가 맡기로 한 거 언제 줄 수 있어?",
        time: "오후 12:17",
      },
      { id: "y10", senderId: "me", text: "이번 주말까지 정리해서 보낼게", time: "오후 12:18" },
      { id: "y11", senderId: "yuna", text: "오키오키 역시 민수 믿음직👍", time: "오후 12:18" },
      { id: "y12", senderId: "yuna", text: "고마워 이따 학식 같이 먹자", time: "오후 12:19" },
      { id: "y13", senderId: "me", text: "ㅇㅋ 이따 봐", time: "오후 12:19" },
    ],
  },
  {
    id: "teamproject",
    name: "마케팅 팀플 3조",
    // 5명: 나(민수) + 유나 + 준호 + 우진 + 하늘. 유나는 방에 있지만 대사 없음
    participantIds: ["yuna", "junho", "woojin", "haneul"],
    isGroup: true,
    messages: [
      { id: "t1", dateDivider: "오늘" },
      { id: "t2", senderId: "woojin", text: "얘들아 이번 팀플 주제 정했어?", time: "오후 4:00" },
      { id: "t3", senderId: "junho", text: "난 아직.. 뭐가 좋을까", time: "오후 4:02" },
      { id: "t4", senderId: "me", text: "교수님이 '지역 상권 분석' 이런 거 좋아하시던데", time: "오후 4:03" },
      { id: "t5", senderId: "haneul", text: "오 좋다 그걸로 하자", time: "오후 4:03" },
      { id: "t6", senderId: "me", text: "그럼 역할 분담하자", time: "오후 4:05" },
      { id: "t7", senderId: "junho", text: "난 발표할게", time: "오후 4:06" },
      { id: "t8", senderId: "woojin", text: "난 PPT 만들게", time: "오후 4:06" },
      { id: "t9", senderId: "me", text: "그럼 내가 자료조사 할게", time: "오후 4:07" },
      { id: "t10", senderId: "haneul", text: "굿굿 민수 자료조사 부탁해~", time: "오후 4:07" },
      {
        id: "t11",
        senderId: "junho",
        text: "자료조사가 제일 빡센데 ㅋㅋ 민수 화이팅",
        time: "오후 4:08",
      },
      { id: "t12", senderId: "me", text: "근데 유나는 뭐 할지 말이 없네;;", time: "오후 4:09" },
      { id: "t13", senderId: "woojin", text: "ㄹㅇ 유나 또 시작인가 ㅋㅋ", time: "오후 4:09" },
      {
        id: "t14",
        senderId: "me",
        text: "다음 회의는 목요일 3시 도서관 스터디룸 어때?",
        time: "오후 4:10",
      },
      { id: "t15", senderId: "junho", text: "오케이", time: "오후 4:11" },
      { id: "t16", senderId: "haneul", text: "콜", time: "오후 4:11" },
    ],
  },
];

export const roomMap: Record<string, Room> = Object.fromEntries(
  rooms.map((r) => [r.id, r])
);

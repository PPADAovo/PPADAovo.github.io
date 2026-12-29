export function findAdminOrderByNumber(orders, input) {
  const number = input.trim().toLowerCase()
  return number ? orders.find(order => order.no?.trim().toLowerCase() === number) : undefined
}

export function adminOrderGroups({ orders, jobs }) {
  const queuedOrders = new Set(jobs.filter(job => job.state === 'queued' && job.no).map(job => job.no))
  const groups = { waiting: [], problems: [], other: [] }
  for (const order of [...orders].sort((a, b) => b.at - a.at)) {
    if (order.state === 'problem') groups.problems.push(order)
    else if (order.state === 'queued' || queuedOrders.has(order.no)) groups.waiting.push(order)
    else groups.other.push(order)
  }
  return groups
}

const botStatusLabels = {
  off: '꺼짐',
  idle: '주문 기다리는 중',
  building: '월드에서 짓는 중'
}

const worldBotStatuses = {
  stopped: botStatusLabels.off,
  idle: '주문 대기',
  building: '시공 중'
}
const worldBotLabels = {
  friend: '친구 월드 봇 상태',
  realm: '렐름 봇 상태'
}

export function adminSummary({ bot, botWorlds, draw, money }, won) {
  const worldRows = Object.entries(worldBotLabels).map(([kind, label]) => {
    const status = botWorlds?.[kind]?.status
    return [Object.hasOwn(worldBotStatuses, status) ? worldBotStatuses[status] : '상태 확인 불가', label]
  })
  return [
    [botStatusLabels[bot.status] ?? botStatusLabels.off, '봇 상태'],
    [won(money.paid), '오늘 번 돈'],
    [won(money.back), '오늘 돌려준 돈'],
    ...(draw?.ready === false && draw.reason ? [[draw.reason, '영상 주문']] : []),
    ...worldRows
  ]
}

export function adminTodoSections() {
  return [
    {
      key: 'ready',
      title: '준비된 기능',
      tag: '준비됨',
      items: [
        ['야생 시공', '재료를 받아서 짓고 작업대·화로·흙 같은 준비물을 쓰고 돌려주는 연결이 구현됐어요. 가짜 게임 서버 검증을 마쳤어요.'],
        ['여러 주문 처리', '친구 월드·렐름별 작업자 연결과 대기줄 처리로 여러 주문을 순서대로 맡아 진행해요. 가짜 게임 서버 검증을 마쳤어요.']
      ]
    },
    {
      key: 'live-test',
      title: '실제 월드에서 확인할 일',
      tag: '시험 필요',
      items: [
        ['월드 입장', '친구 월드나 지정한 렐름 초대를 찾아 실제로 입장하고, 주문한 야생·크리에이티브 모드가 맞는지 확인해요.'],
        ['재료·준비물 확인', '야생 주문에서 원목·조약돌 같은 재료와 작업대·화로·흙 같은 준비물을 정확히 세고 부족할 때 기다리는지 확인해요.'],
        ['블록 시공·이어 짓기', '도면대로 블록을 놓고 방향·상태가 맞는지 확인하며, 중간에 끊겨도 다시 들어가 이미 놓인 칸은 빼고 이어 짓는지 확인해요.'],
        ['검사와 완료 보고', '시공 뒤 빠지거나 잘못 놓인 블록을 검사해 고치고, 주문 화면에 완료를 보고하며 남은 준비물을 돌려주는지 확인해요.']
      ]
    },
    {
      key: 'manual',
      title: '열기 전 직접 준비할 일',
      tag: '직접 준비',
      items: [
        ['Mojang에 서면 허락 받기', '공식 이용 지침에 “돈을 받고 집을 지어 주는 일”은 허락 목록에 없고, 적혀 있지 않으면 서면 허락 없이 하지 말라고 되어 있어요. 답을 받기 전에는 실제 결제를 켜지 마세요.'],
        ['봇 전용 계정 하나 더', '같은 계정은 한 곳에만 들어갈 수 있어요. 손님 집을 지으러 가면 원래 있던 월드에서 나가게 돼요.'],
        ['사업자등록', '홈택스나 세무서에서 신청해요. 결제사 계약과 통신판매업 신고에 사업자등록증이 필요해요.'],
        ['결제사(토스페이먼츠) 신청과 심사', '가입비 220,000원, 연관리비 110,000원(부가세 별도)이에요. 심사 전에는 시험 키만 쓰세요.'],
        ['통신판매업 신고', '정부24에서 신고해요. 구매안전서비스 이용확인증은 결제사에서 받아요. 지난해 거래 50회 미만이거나 간이과세자면 면제될 수 있지만 결제사가 신고번호를 요구할 수 있어요.'],
        ['약관과 개인정보처리방침 확인', '초안의 [대괄호] 칸을 채우고 전문가 확인을 받으세요.'],
        ['Claude API 키 만들기', 'Claude Console에서 만들고 월 한도도 함께 걸어 주세요. 키는 PC의 .env 파일에만 직접 적으세요.'],
        ['구글 로그인 연결', '구글 클라우드에서 서비스 주소를 로그인 허용 목록에 넣어요.'],
        ['서비스 주소와 서버 정하기', '지금 사이트(GitHub Pages)는 파일만 보여 주는 곳이라 결제와 주문을 처리할 수 없어요. 따로 서버가 필요해요.']
      ]
    }
  ]
}

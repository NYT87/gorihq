// Gori public site: language and theme toggles, copy buttons, terminal tabs.
// English lives in the HTML; Korean strings are keyed by data-i18n below.
(() => {
  const KO = {
    skip: '본문으로 건너뛰기',
    'footer.product': '제품',
    'footer.legal': '약관',
    'nav.how': '작동 방식',
    'nav.providers': '제공자',
    'nav.pricing': '요금',
    'nav.docs': '문서',
    'nav.privacy': '개인정보',
    'nav.terms': '이용약관',
    'nav.refunds': '환불 정책',
    'nav.cloudPrivacy': '클라우드 개인정보',
    'privacy.eyebrow': '개인정보 처리방침',
    'privacy.title': '이 사이트는 여러분에 대한 정보를 수집하지 않습니다.',
    'privacy.updated': '최종 수정일: 2026년 12월 2일',
    'privacy.what.t': '이 웹사이트가 수집하는 정보',
    'privacy.what.d':
      '없습니다. 쿠키, 분석 도구, 추적기, 광고, 입력 양식이 없습니다. 글꼴과 스타일, 스크립트는 모두 이 사이트에서 제공하므로 사이트를 보는 동안 브라우저가 다른 회사에 요청을 보내지 않습니다.',
    'privacy.device.t': '내 기기에만 저장되는 정보',
    'privacy.device.d':
      '언어나 테마를 고르면 브라우저가 로컬 저장소(<code>gori-lang</code>, <code>gori-theme</code>)에 기억합니다. 이 정보는 기기 밖으로 나가지 않으며, 브라우저에서 이 사이트의 데이터를 지우면 삭제됩니다.',
    'privacy.host.t': '호스팅',
    'privacy.host.d':
      '이 사이트는 GitHub Pages에서 호스팅됩니다. GitHub는 보안과 운영을 위해 방문자의 IP 주소를 기록할 수 있으며, 이는 <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub 개인정보 처리방침</a>을 따릅니다. 저희는 이 기록을 받지 않습니다.',
    'privacy.email.t': '이메일을 보내는 경우',
    'privacy.email.d':
      '이메일 주소와 내용은 답장하는 데에만 사용하고, 대화에 필요한 기간보다 오래 보관하지 않으며, 공유하거나 판매하지 않습니다.',
    'privacy.rights.t': '내 정보 열람 및 삭제',
    'privacy.rights.d':
      '지난 이메일 등 저희가 보관한 정보를 열람하거나 삭제하려면 <a href="mailto:nyt87@proton.me?subject=Privacy%20request">nyt87@proton.me</a>로 연락해 주세요. 30일 이내에 답변드립니다.',
    'privacy.gori.t': 'Gori 소프트웨어',
    'privacy.gori.d':
      '이 방침은 이 웹사이트에 적용됩니다. 직접 호스팅하는 Gori는 여러분의 인프라에서 실행되며 데이터도 그곳에 남습니다. 저희는 접근할 수 없습니다. Gori Cloud의 약관은 <a href="terms.html">이용약관</a>에, 개인정보 처리방침은 <a href="cloud-privacy.html">Gori Cloud 개인정보 처리방침</a>에 있습니다.',
    'privacy.who.t': '운영자',
    'privacy.who.d':
      '이 사이트는 <a href="https://nyt87.github.io">NYT87</a>이 운영합니다. 연락처: <a href="mailto:nyt87@proton.me">nyt87@proton.me</a>',
    'terms.eyebrow': '이용약관',
    'terms.title': 'Gori Cloud와 이 웹사이트의 이용약관입니다.',
    'terms.updated': '최종 수정일: 2026년 12월 10일',
    'terms.notice':
      '<strong>미리 보기 단계입니다.</strong> Gori Cloud는 현재 초대받은 사용자만 쓸 수 있는 비공개 미리 보기이며, 판매되는 것은 없습니다. 이 약관은 미리 보기 이용에 지금부터 적용됩니다. 요금제, 결제, 환불에 관한 조항은 유료 요금제가 출시될 때 효력이 발생합니다.',
    'terms.who.t': '판매자 정보',
    'terms.who.d':
      'Gori Cloud는 한국에 있는 사업자가 판매하며, 현재 사업자 등록을 준비하고 있습니다. 전자상거래 등에서의 소비자보호에 관한 법률이 요구하는 정보는 Gori Cloud 출시 전에 여기에 공개합니다.',
    'terms.seller.name': '상호',
    'terms.seller.rep': '대표자',
    'terms.seller.reg': '사업자등록번호',
    'terms.seller.mail': '통신판매업 신고번호',
    'terms.seller.addr': '주소',
    'terms.seller.phone': '전화번호',
    'terms.seller.email': '이메일',
    'terms.pending': 'Gori Cloud 출시 전에 공개합니다',
    'terms.cover.t': '약관의 적용 범위',
    'terms.cover.d':
      '이 약관은 호스팅 서비스인 Gori Cloud와 이 웹사이트에 적용됩니다. 직접 호스팅하는 Gori는 저희가 제공하는 서비스가 아니라 여러분이 직접 실행하는 소프트웨어이며, <a href="https://www.apache.org/licenses/LICENSE-2.0">Apache License 2.0</a> 라이선스만 적용됩니다.',
    'terms.accounts.t': '계정',
    'terms.accounts.d':
      '계정은 만 14세 이상만 만들 수 있습니다. 미성년자가 법정대리인의 동의 없이 맺은 계약은 법정대리인이 취소할 수 있습니다. API 키는 비밀로 관리하세요. 키를 가진 사람은 누구나 워크스페이스를 대신해 호출할 수 있으므로, 유출이 의심되면 바로 폐기하세요.',
    'terms.creds.t': '제공자 자격 증명',
    'terms.creds.d':
      'Gori Cloud는 여러분의 자격 증명과 연결된 계정으로 네이버, 카카오, Google 등 제공자를 호출하며, 여러분은 각 제공자의 약관을 지켜야 합니다. 제공자 요금은 제공자가 여러분에게 직접 청구합니다. 제공자의 장애, 요금, 한도, 그리고 제공자가 여러분의 제공자 계정에 취한 조치에 대해 저희는 책임지지 않습니다.',
    'terms.use.t': '허용되는 이용',
    'terms.use.d':
      '법을 어기거나, 제공자의 약관을 위반하거나, 다른 사람에게 피해를 주거나, 서비스를 공격하거나 과부하를 일으키는 데 Gori Cloud를 쓰지 마세요. 모든 요금제에는 사용량 한도와 호출 속도 제한이 적용됩니다. 이 약관을 위반한 계정은 이유를 알리고 바로잡을 시간을 드린 뒤 정지할 수 있으며, 위반이 심각하거나 다른 사람에게 피해를 주는 경우에는 즉시 정지할 수 있습니다.',
    'terms.data.t': '여러분의 데이터',
    'terms.data.d':
      '여러분의 데이터는 Gori Cloud를 운영하는 데에만 사용합니다. 수집, 이용, 보호 방법은 Gori Cloud가 출시될 때 효력이 발생하는 <a href="cloud-privacy.html">Gori Cloud 개인정보 처리방침</a>에서 정합니다. 제공자 자격 증명은 암호화해 저장합니다.',
    'terms.plans.t': '요금제와 결제',
    'terms.plans.d':
      'Gori Cloud는 월간 및 연간 구독 요금제를 제공하며, 각 요금제에는 월간 호출 한도가 있습니다. 가격은 결제 전에 <a href="pricing.html">요금 페이지</a>에 표시합니다. 요금제는 해지할 때까지 자동으로 갱신되며, 연간 요금제는 갱신 전에 미리 알려 드립니다. 해지와 환불은 <a href="refunds.html">환불 정책</a>을 따릅니다.',
    'terms.service.t': '서비스 수준',
    'terms.service.d':
      'Gori Cloud를 안정적으로 운영하려고 노력하지만, 출시 시점에는 가동률을 보장하지 않습니다. 계획된 점검은 가능한 한 미리 알립니다. 저희 책임으로 인한 장시간 장애는 환불 정책에 따라 보상합니다.',
    'terms.liability.t': '책임의 제한',
    'terms.liability.d':
      '여러분에 대한 저희의 책임은 청구 원인이 된 사건 이전 3개월 동안 여러분이 낸 요금을 한도로 합니다. 제공자, 여러분의 시스템, 또는 저희가 합리적으로 통제할 수 없는 사건으로 인한 손해에 대해서는 책임지지 않습니다. 다만 저희의 고의 또는 중대한 과실로 발생했거나 그에 기여한 손해, 그리고 한국 법이 허용하지 않는 경우에는 이 한도와 면책이 적용되지 않습니다.',
    'terms.changes.t': '약관의 변경',
    'terms.changes.d':
      '약관을 변경할 때는 시행 7일 전까지, 여러분에게 불리한 변경은 시행 30일 전까지 이 웹사이트와 이메일로 알립니다. 동의하지 않으면 시행 전에 해지하고 요금제에서 이용하지 않은 부분을 전액 환불받을 수 있습니다.',
    'terms.leave.t': '계정 해지',
    'terms.leave.d':
      '언제든지 해지하고 계정을 삭제할 수 있으며, 삭제 전에 워크스페이스 데이터를 내보낼 수 있습니다. 삭제 후에는 법이 보관을 요구하는 정보를 그 기간 동안 보관하는 것을 제외하고 데이터를 삭제합니다.',
    'terms.law.t': '준거법과 분쟁',
    'terms.law.d':
      '이 약관에는 대한민국 법이 적용됩니다. 분쟁은 민사소송법에 따른 관할 법원에서 해결합니다. 소비자는 한국소비자원이나 전자거래분쟁조정위원회에 도움을 요청할 수도 있습니다.',
    'terms.lang.t': '언어',
    'terms.lang.d':
      '이 약관은 한국어와 영어로 작성되었습니다. 두 내용이 다르면 한국어가 우선합니다.',
    'refunds.eyebrow': '환불 정책',
    'refunds.title': 'Gori Cloud 환불 정책입니다.',
    'refunds.updated': '최종 수정일: 2026년 12월 2일',
    'refunds.notice':
      '<strong>아직 효력이 없습니다.</strong> Gori Cloud는 아직 출시되지 않았습니다. 이 정책은 Gori Cloud가 출시될 때 효력이 발생하며, 그 전까지는 미리 보기일 뿐 판매되는 것은 없습니다.',
    'refunds.who.t': '적용 대상',
    'refunds.who.d':
      'Gori Cloud에 요금을 낸 모든 분은 개인이든 사업자든 같은 기준으로 환불받습니다. 이 기준은 전자상거래 등에서의 소비자보호에 관한 법률 등 한국 소비자 법에 따른 권리를 제한하지 않습니다. 이 정책은 <a href="terms.html">이용약관</a>의 일부입니다.',
    'refunds.week.t': '결제 후 7일 이내 청약철회',
    'refunds.week.d':
      '결제 후 7일 이내에 청약철회를 할 수 있습니다. 서비스를 이용하지 않았다면 전액 환불하고, 이용했다면 요금제에서 이용하지 않은 부분을 수수료 없이 환불합니다. 서비스 이용이란 해당 요금제로 도구를 한 번 이상 호출한 것을 말합니다.',
    'refunds.monthly.t': '월간 요금제',
    'refunds.monthly.d':
      '월간 요금제는 언제든지 해지할 수 있으며, 결제한 기간이 끝날 때까지 이용할 수 있습니다. 결제 후 7일이 지난 뒤 요청하시면 남은 기간의 이용료에서 그 금액의 10%를 공제하고 환불합니다.',
    'refunds.yearly.t': '연간 요금제',
    'refunds.yearly.d':
      '연간 요금제는 언제든지 해지할 수 있습니다. 결제 후 7일이 지난 뒤에는 남은 기간의 이용료에서 그 금액의 10%를 공제하고 환불합니다.',
    'refunds.outage.t': '서비스 장애',
    'refunds.outage.d':
      '저희 책임으로 Gori Cloud를 장시간 이용할 수 없었다면, 영향을 받은 기간만큼 요금제 기간을 연장해 드립니다.',
    'refunds.paid.t': '환불 방법',
    'refunds.paid.d':
      '환불은 해지 접수 후 3영업일 이내에 결제한 수단으로 돌려 드립니다. 카드 환불은 카드사에 따라 반영까지 시간이 더 걸릴 수 있습니다.',
    'refunds.ask.t': '환불 요청 방법',
    'refunds.ask.d':
      '계정을 찾을 수 있도록 워크스페이스 이름과 함께 <a href="mailto:nyt87@proton.me?subject=Gori%20Cloud%20refund">nyt87@proton.me</a>로 이메일을 보내 주세요. 3영업일 이내에 답변드립니다. 법이 허용하는 다른 방법으로도 청약철회를 할 수 있습니다.',
    'cprivacy.eyebrow': '클라우드 개인정보',
    'cprivacy.title': 'Gori Cloud 개인정보 처리방침입니다.',
    'cprivacy.updated': '최종 수정일: 2026년 12월 10일',
    'cprivacy.notice':
      '<strong>미리 보기 단계입니다.</strong> Gori Cloud는 현재 초대받은 사용자만 쓸 수 있는 비공개 미리 보기이며, 판매되는 것은 없습니다. 이 방침은 미리 보기를 이용하는 모든 분께 지금부터 적용됩니다. 결제에 관한 부분은 유료 요금제가 출시될 때 효력이 발생합니다. 웹사이트 자체에는 <a href="privacy.html">웹사이트 개인정보 처리방침</a>이 적용됩니다.',
    'cprivacy.who.t': '개인정보 처리 책임',
    'cprivacy.who.d':
      'Gori Cloud의 판매자(<a href="terms.html">이용약관</a>에 기재)가 여러분의 개인정보에 책임을 지며, 개인정보 보호책임자는 판매자의 대표자입니다.',
    'cprivacy.officer': '개인정보 보호책임자',
    'cprivacy.contact': '연락처',
    'cprivacy.collect.t': '수집하는 정보와 목적',
    'cprivacy.collect.1':
      '<strong>계정:</strong> 계정을 만들고 계정에 관해 연락하기 위한 이메일 주소와 로그인 정보.',
    'cprivacy.collect.2':
      '<strong>조직, 워크스페이스와 API 키:</strong> 워크스페이스를 운영하기 위한 조직과 워크스페이스 이름, 구성원과 역할, 초대한 이메일 주소, 각 API 키의 단방향 해시. 키 자체는 보관하지 않습니다.',
    'cprivacy.collect.3':
      '<strong>제공자 자격 증명:</strong> 여러분 대신 제공자를 호출하기 위해 여러분이 추가한 네이버, 카카오 등의 자격 증명(암호화해 저장).',
    'cprivacy.collect.4':
      '<strong>연결된 Google 계정:</strong> 여러분이 호출하는 Gmail·YouTube 도구(메일 발송, 임시보관함·라벨 관리, 재생목록·동영상·댓글 관리 포함)를 실행하기 위한 계정 이메일 주소, 여러분이 붙인 이름, 허용한 권한, 액세스 토큰과 갱신 토큰(암호화해 저장).',
    'cprivacy.collect.4b':
      '<strong>그 밖의 연결된 계정:</strong> 카카오, 네이버, 인스타그램 계정을 연결하면 마찬가지로 해당 제공자의 도구를 실행하기 위한 계정 식별자, 여러분이 붙인 이름, 허용한 권한, 토큰(암호화해 저장).',
    'cprivacy.collect.5':
      '<strong>실행 기록:</strong> 사용량을 보여 주고 사용량 한도와 호출 속도 제한을 적용하기 위한, 어떤 도구가 언제 실행되었는지와 그 결과 및 소요 시간.',
    'cprivacy.collect.6':
      '<strong>감사 기록:</strong> 보안을 위해 누가 언제 워크스페이스에서 무엇을 바꿨는지에 대한 기록.',
    'cprivacy.collect.7':
      '<strong>결제:</strong> 요금 청구와 환불 처리를 위한 구매 내역, 일시, 금액. 카드 정보는 결제대행사로 전달되며, 저희는 전체 카드 번호를 받지 않습니다.',
    'cprivacy.collect.8':
      '<strong>문의:</strong> 답변을 위해 여러분이 보낸 문의 이메일(내용과 주소).',
    'cprivacy.collect.9':
      '<strong>접속 기록:</strong> 보안과 법적 의무를 위한 로그인 및 요청의 IP 주소와 시간.',
    'cprivacy.collect.basis':
      '위 정보는 여러분이 가입한 서비스를 제공하는 데 필요하거나(계약 이행) 법령이 요구하기 때문에(결제, 불만 처리, 접속 기록) 개인정보 보호법에 따라 별도의 동의 없이 처리합니다.',
    'cprivacy.never.t': '보관하지 않는 정보',
    'cprivacy.never.d':
      '도구를 호출하면 Gori Cloud는 여러분의 자격 증명으로 해당 제공자에게 인자를 보내고, 응답은 호출한 클라이언트에게만 돌려줍니다. 인자와 응답은 이메일 내용을 포함해 Gori Cloud를 거쳐 갈 뿐 저장되지 않습니다. 다만 승인을 기다리는 쓰기 작업의 인자는 승인, 거부 또는 만료될 때까지 암호화해 보관하며, 그 즉시 삭제합니다.',
    'cprivacy.google.t': 'Google 사용자 데이터',
    'cprivacy.google.d':
      'Gori Cloud가 Google API에서 받은 정보를 이용하고 전송하는 방식은 Limited Use(제한적 사용) 요건을 포함한 <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API 서비스 사용자 데이터 정책</a>을 준수합니다. Gmail과 YouTube 데이터는 여러분이 호출하는 Gmail·YouTube 도구를 실행하는 데에만 사용합니다. 광고에 쓰거나 판매하거나 AI 모델 학습에 쓰지 않습니다. 여러분이 요청하거나, 보안상 필요하거나, 법이 요구하는 경우가 아니면 누구도 그 내용을 읽지 않습니다.',
    'cprivacy.google.scopes':
      'Google 계정을 연결할 때 Gori Cloud는 Gmail과 YouTube 중 무엇을 연결하는지에 따라 다음 권한을 요청합니다: 계정 이메일 주소(<code>openid</code>, <code>email</code>), 메일 읽기(<code>gmail.readonly</code>), 메일 발송·임시보관함·메일과 라벨 변경(<code>gmail.send</code>, <code>gmail.compose</code>, <code>gmail.modify</code>, <code>gmail.labels</code>), YouTube 읽기와 관리(<code>youtube.readonly</code>, <code>youtube.force-ssl</code>). 연결은 대시보드에서 언제든지 해제할 수 있으며, 해제하면 Gori Cloud에서 토큰이 삭제됩니다. 권한은 <a href="https://myaccount.google.com/permissions">Google 계정</a>에서 철회할 수 있습니다.',
    'cprivacy.keep.t': '보관 기간',
    'cprivacy.keep.h1': '정보',
    'cprivacy.keep.h2': '보관 기간',
    'cprivacy.keep.r1.a': '계정 이메일, 워크스페이스, API 키 해시',
    'cprivacy.keep.r1.b': '계정을 삭제할 때까지',
    'cprivacy.keep.r2.a':
      '제공자 자격 증명, 연결된 계정의 토큰과 계정 이메일 주소',
    'cprivacy.keep.r2.b': '연결을 해제하거나 계정을 삭제할 때까지',
    'cprivacy.keep.r3.a': '실행 기록',
    'cprivacy.keep.r3.b': '1년',
    'cprivacy.keep.r4.a': '감사 기록',
    'cprivacy.keep.r4.b': '1년',
    'cprivacy.keep.r5.a': '결제 및 환불 기록',
    'cprivacy.keep.r5.b': '5년(전자상거래법)',
    'cprivacy.keep.r6.a': '문의 이메일과 불만 처리 기록',
    'cprivacy.keep.r6.b': '3년(전자상거래법)',
    'cprivacy.keep.r7.a': '로그인 및 접속 기록',
    'cprivacy.keep.r7.b': '3개월(통신비밀보호법)',
    'cprivacy.keep.r8.a': '도구 인자와 제공자 응답',
    'cprivacy.keep.r8.b': '보관하지 않음',
    'cprivacy.keep.r9.a': '승인을 기다리는 쓰기 작업의 인자',
    'cprivacy.keep.r9.b': '승인, 거부 또는 만료될 때까지',
    'cprivacy.keep.r10.a': '여러분이 설정한 웹훅 주소로 보내는 이벤트 알림',
    'cprivacy.keep.r10.b': '7일',
    'cprivacy.delete.t': '파기',
    'cprivacy.delete.d':
      '보관 기간이 끝나면, 그리고 계정을 삭제할 때까지 보관하는 정보는 계정을 삭제하면 복구할 수 없도록 파기합니다. 법에 따라 보관해야 하는 기록은 따로 보관하며 다른 용도로 쓰지 않습니다.',
    'cprivacy.share.t': '제3자 제공',
    'cprivacy.share.d':
      '법이 요구하는 경우를 제외하고 여러분의 개인정보를 제3자에게 제공하지 않습니다.',
    'cprivacy.proc.t': '처리 위탁과 국외 이전',
    'cprivacy.proc.d':
      '다음 업체가 저희를 대신해 개인정보를 처리합니다. Cloudflare는 국외에 있으므로 Gori Cloud를 이용하면 개인정보가 국외로 이전됩니다. 이전에 동의하지 않으면 Gori Cloud를 이용할 수 없습니다.',
    'cprivacy.proc.host': '호스팅과 데이터베이스',
    'cprivacy.proc.cf':
      '<a href="https://www.cloudflare.com/privacypolicy/">Cloudflare, Inc.</a>(미국 101 Townsend St, San Francisco, CA 94107, 개인정보 문의: <a href="mailto:privacyquestions@cloudflare.com">privacyquestions@cloudflare.com</a>, 전 세계 네트워크에서 처리). 위에 적은 모든 정보를 Gori Cloud 이용 중 네트워크로 전송받아 위 보관 기간 동안 보관합니다.',
    'cprivacy.proc.pay': '결제 대행',
    'cprivacy.proc.mail': '이메일 발송',
    'cprivacy.rights.t': '여러분의 권리',
    'cprivacy.rights.d':
      '대시보드에서 또는 <a href="mailto:nyt87@proton.me?subject=Privacy%20request">nyt87@proton.me</a>로 이메일을 보내 개인정보를 열람, 정정, 삭제하거나 처리 정지를 요구할 수 있습니다. 법정대리인이나 위임을 받은 대리인을 통해서도 행사할 수 있습니다. 10일 이내에 답변드립니다. Gori Cloud는 만 14세 미만 아동에게 제공하지 않습니다.',
    'cprivacy.storage.t': '쿠키',
    'cprivacy.storage.d':
      'Gori Cloud 대시보드는 로그인 상태를 스크립트가 읽을 수 없는 쿠키 하나에 최대 30일 동안 보관합니다. 보류된 쓰기 작업을 승인하는 동안에는 짧게 유지되는 쿠키도 사용합니다. 광고나 분석용 쿠키는 쓰지 않습니다. 쿠키를 지우면 로그아웃되며, 쿠키 없이는 대시보드를 쓸 수 없습니다.',
    'cprivacy.security.t': '안전성 확보 조치',
    'cprivacy.security.d':
      '제공자 자격 증명과 토큰은 암호화하고, API 키는 해시로만 저장하며, 연결은 TLS로 보호합니다. 접근은 서비스를 운영하는 사람으로 제한하고, 변경 사항은 감사 기록에 남깁니다.',
    'cprivacy.help.t': '권익 침해 구제',
    'cprivacy.help.d':
      '개인정보 침해에 대해서는 개인정보분쟁조정위원회(1833-6972), 개인정보침해신고센터(118), 대검찰청(1301), 경찰청(182)에 문의할 수 있습니다.',
    'cprivacy.changes.t': '방침의 변경',
    'cprivacy.changes.d':
      '방침을 변경할 때는 시행 7일 전까지, 여러분에게 불리한 변경은 시행 30일 전까지 이 웹사이트와 이메일로 알립니다.',
    'cprivacy.lang.t': '언어',
    'cprivacy.lang.d':
      '이 방침은 한국어와 영어로 작성되었습니다. 두 내용이 다르면 한국어가 우선합니다.',
    'hero.eyebrow': '오픈 소스 · Apache-2.0',
    'hero.title': '한국 서비스를<br>에이전트와 잇습니다.',
    'hero.sub':
      'AI 에이전트를 위한 도구 계층. 네이버, 카카오, OpenDART, Gmail, YouTube, Instagram을 타입이 정의된 도구로 제공하고, 에이전트는 MCP나 일반 HTTP API로 호출합니다. 내 Cloudflare 계정이나 Docker 호스트에서 실행됩니다.',
    'hero.noacct': 'Gori 계정 불필요',
    'cta.selfhost': 'Gori 직접 호스팅하기',
    'cta.github': 'GitHub에서 보기',
    'cta.guide': '배포 가이드 읽기',
    'cta.docs': '문서 읽기',
    'name.eyebrow': '이름',
    'name.title': '고리는 둥근 고리, 연결을 뜻합니다.',
    'name.body':
      '작은 조각이 여러 것을 이어 더 큰 것을 만듭니다. 에이전트는 무엇을 할지 정할 수 있지만, 실제로 실행하려면 현실의 서비스에 닿아야 합니다. 연동 하나하나가 의도와 실행을 잇는 고리입니다.',
    'how.eyebrow': '작동 방식',
    'how.title': '클론부터 첫 도구 호출까지 세 단계.',
    'how.s1.t': '배포',
    'how.s1.d':
      'Docker Compose와 PostgreSQL로 Node 서버를 실행하거나, 같은 코어를 Cloudflare Workers에 배포하세요.',
    'how.s2.t': '연동 켜기',
    'how.s2.d':
      '관리자 대시보드에서 네이버, 카카오, OpenDART, Gmail, YouTube, Instagram을 사용할 워크스페이스를 정하고 플랫폼 키를 입력합니다. 키는 내 데이터베이스에 암호화되어 저장됩니다.',
    'how.s3.t': '에이전트에서 도구 호출',
    'how.s3.d':
      '카탈로그를 에이전트에 도구로 제공하고 호출을 Gori로 전달하세요. 입력값은 각 도구의 JSON Schema로 검증됩니다. 또는 MCP로 연결하세요. Claude Code, Cursor 등 MCP 클라이언트가 도구를 직접 불러옵니다.',
    'feat.eyebrow': '구성',
    'feat.title': '지금 제공하는 것과 다음에 올 것.',
    'feat.lede':
      '각 항목에 실제 상태를 표시했습니다. Gori는 초기 단계이며, 그 사실을 숨기지 않습니다.',
    'st.ok': '사용 가능',
    'st.plan': '예정',
    'st.part': '일부 구현',
    'st.soon': '준비 중',
    'feat.core':
      '도구 탐색, 입력 검증, 요청 인가, 제공자 API 호출. 고정된 도구 ID와 snake_case 오류 코드를 제공합니다.',
    'feat.infra.t': '내 인프라에서 실행',
    'feat.infra':
      'Docker와 Cloudflare Workers가 하나의 코어를 공유합니다. SQLite, PostgreSQL, D1 스토리지 어댑터를 지원합니다.',
    'feat.vault':
      '갱신과 폐기를 지원하는 암호화된 인증 정보와 OAuth 연결. 현재는 워크스페이스별 제공자 인증 정보가 암호화되어 저장되며, 워크스페이스가 여러 구글·인스타그램·카카오·네이버 계정을 연결해 에이전트가 Gmail·YouTube·Instagram·카카오·네이버 도구로 사용할 수 있습니다. 더 많은 제공자가 예정되어 있습니다.',
    'feat.hub':
      '버전이 관리되는 커넥터, 도구 스키마, 설정 가이드, 호환성 정보를 한곳에 모읍니다.',
    'prov.eyebrow': '제공자',
    'prov.title': '한국에서 이미 쓰는 서비스부터 시작합니다.',
    'prov.kakao': '키워드로 장소를 검색합니다.',
    'prov.naver.profile': '연결한 네이버 계정의 프로필을 읽습니다.',
    'prov.naver.create': '네이버 캘린더 일정을 만듭니다.',
    'prov.kakao.profile': '연결한 카카오 계정의 프로필을 읽습니다.',
    'prov.kakao.send': '나에게 카카오톡 메시지를 보냅니다.',
    'prov.kakao.calendars': '카카오톡 캘린더 목록을 읽습니다.',
    'prov.kakao.events': '카카오톡 캘린더 일정을 읽습니다.',
    'prov.dart.list': '기업 공시를 검색합니다.',
    'prov.dart.company': '기업개황을 조회합니다.',
    'prov.dart.financials': '보고서의 주요 재무계정을 읽습니다.',
    'prov.dart.shareholders': '최대주주 현황을 읽습니다.',
    'prov.dart.note':
      '워크스페이스 키로 쓰는 읽기 전용 도구 13개(전체 재무제표·재무지표·배당·임직원·지분 포함).',
    'prov.youtube.search': '동영상을 검색합니다.',
    'prov.youtube.video': '동영상 정보와 조회수를 읽습니다.',
    'prov.youtube.channel': '채널과 업로드, 재생목록을 읽습니다.',
    'prov.youtube.create': '재생목록을 만듭니다.',
    'prov.youtube.note':
      '같은 구글 연결로 쓰는 도구 22개(재생목록·동영상·댓글 쓰기 포함).',
    'prov.instagram.media': '연결한 계정의 게시물을 봅니다.',
    'prov.instagram.comments': '게시물의 댓글을 읽습니다.',
    'prov.instagram.insights': '계정과 게시물 인사이트를 읽습니다.',
    'prov.instagram.post': '게시물을 올립니다.',
    'prov.instagram.note':
      '연결한 비즈니스·크리에이터 계정에서 쓰는 도구 13개(게시와 댓글 관리 포함).',
    'prov.gmail.search': '연결된 계정의 메일을 검색합니다.',
    'prov.gmail.get': '메일 한 통을 읽습니다.',
    'prov.gmail.send': '이메일을 보냅니다.',
    'prov.gmail.note': '쓰기를 포함한 도구 10개를 OAuth 연결로 사용합니다.',
    'prov.more.t': '더 추가될 예정',
    'prov.more':
      '커넥터는 검증된 도구 단위로 하나씩 추가됩니다. 다음에 필요한 서비스를 알려 주세요.',
    'prov.more.link': '이슈 남기기',
    'price.eyebrow': '요금',
    'price.title': '직접 호스팅은 무료. 관리형 클라우드는 준비 중입니다.',
    'price.lede':
      '직접 호스팅 버전은 체험판이 아닌 전체 제품입니다. 호스팅과 지원은 선택 사항입니다.',
    'price.more': '요금제 비교와 자주 묻는 질문',
    'plan.self.t': '직접 호스팅',
    'plan.self.price': '무료',
    'plan.self.d':
      '저장소의 모든 기능을 내 Cloudflare 계정이나 Docker 호스트에서 사용합니다.',
    'plan.self.f1': '모든 도구와 제공자',
    'plan.self.f2': 'Docker 또는 Cloudflare Workers',
    'plan.self.f3': 'Gori가 정한 사용량 제한 없음',
    'plan.self.f4': 'Gori 계정 불필요',
    'plan.self.f5': 'GitHub 커뮤니티 지원',
    'plan.cloud.price': '미정',
    'plan.cloud.unit': '요금 미정',
    'plan.cloud.d':
      '같은 코어를 대신 호스팅하고 운영합니다. 오픈 소스 코드로 만듭니다.',
    'plan.cloud.f1': '관리형 호스팅과 업그레이드',
    'plan.cloud.f2': '영어·한국어 대시보드',
    'plan.cloud.f3': '사용량 보고와 할당량',
    'plan.cloud.notify':
      '저장소를 Watch하면 출시 소식을 받을 수 있습니다. Cloud 출시 알림을 원하시면 이메일을 보내 주세요.',
    'plan.cloud.watch': 'GitHub에서 Watch',
    'plan.cloud.email': '이메일 보내기',
    'plan.sup.email': '이메일 보내기',
    'plan.sup.t': '지원',
    'plan.sup.price': '맞춤형',
    'plan.sup.unit': '팀 대상',
    'plan.sup.d':
      '프로덕션 운영 지원이나 비즈니스에 필요한 커넥터를 도와드립니다.',
    'plan.sup.f1': '배포와 업그레이드 지원',
    'plan.sup.f2': '맞춤형 한국 서비스 커넥터',
    'plan.sup.f3': '영어 또는 한국어 지원',
    'price.note':
      '제공자(네이버, 카카오) 사용료는 내 애플리케이션 기준으로 각 제공자가 청구하며 Gori 요금에 포함되지 않습니다.',
    'pricing.title': '직접 호스팅은 무료입니다. 앞으로도 그렇습니다.',
    'pricing.lede':
      'Gori는 Apache-2.0 오픈 소스입니다. 관리형 Cloud와 팀 지원은 선택 사항이며, 요금이 정해지면 이 페이지에 공개합니다.',
    'cmp.eyebrow': '비교',
    'cmp.title': '요금제 비교',
    'cmp.feature': '항목',
    'cmp.self': '직접 호스팅',
    'cmp.sup': '지원',
    'cmp.price': '가격',
    'cmp.price.self': '무료',
    'cmp.price.cloud': '미정',
    'cmp.price.sup': '맞춤형',
    'cmp.tools': '도구 카탈로그 (네이버, 카카오, Gmail)',
    'cmp.tools.cloud': '예정',
    'cmp.where': '실행 위치',
    'cmp.where.self': '내 Cloudflare 또는 Docker',
    'cmp.where.cloud': 'Gori가 호스팅',
    'cmp.where.sup': '내 인프라',
    'cmp.ops': '운영과 업그레이드',
    'cmp.ops.self': '직접 운영',
    'cmp.ops.cloud': '관리형 (예정)',
    'cmp.ops.sup': '지원 제공',
    'cmp.dash': '대시보드 (영어·한국어)',
    'cmp.dash.self': '운영자·워크스페이스 대시보드',
    'cmp.usage.self': '보고와 월간 할당량 지원',
    'cmp.vault': 'OAuth 연결 (Vault)',
    'cmp.vault.self': '구글(Gmail·YouTube)과 인스타그램 지원',
    'cmp.usage': '사용량 보고와 할당량',
    'cmp.planned': '예정',
    'cmp.na': '해당 없음',
    'cmp.help': '지원 채널',
    'cmp.help.self': 'GitHub 이슈',
    'cmp.help.cloud': '미정',
    'cmp.help.sup': '직접 지원, 영어 또는 한국어',
    'cmp.lic': '라이선스',
    'cmp.lic.cloud': '<a href="terms.html">이용약관</a>',
    'faq.title': '요금에 대해 자주 묻는 질문',
    'faq.q1': '직접 호스팅은 정말 무료인가요?',
    'faq.a1':
      '네. Gori는 Apache-2.0 라이선스입니다. 비용 없이 실행하고, 살펴보고, 수정할 수 있습니다. 호스팅 비용과 제공자 요금만 부담하면 됩니다.',
    'faq.q2': 'Apache 라이선스는 우리 회사에 어떤 의미인가요?',
    'faq.a2':
      'Gori를 비공개 제품에 포함하는 경우를 비롯해 자유롭게 사용, 수정, 재배포할 수 있습니다. 라이선스와 저작권 고지를 유지하고 수정한 파일을 표시하면 됩니다. 구체적인 경우는 법률 자문을 받으세요.',
    'faq.q3': 'Gori Cloud는 언제 출시되나요?',
    'faq.a3':
      '아직 정해진 날짜는 없습니다. 개발자 API, 운영자 대시보드, 사용자용 워크스페이스 대시보드는 이미 셀프 호스팅 버전에 포함되어 있고, 호스팅 서비스는 그다음입니다. 저장소를 Watch하거나 이메일을 보내 주시면 알려 드리겠습니다.',
    'faq.q4': '직접 호스팅에 Gori 계정이 필요한가요?',
    'faq.a4':
      '아니요. 직접 호스팅한 배포는 Gori 서비스에 접속하지 않습니다. 제공자 인증 정보와 데이터는 내 인프라에만 남습니다.',
    'faq.q5': '네이버와 카카오 API 요금은 누가 내나요?',
    'faq.a5':
      '내 애플리케이션과 인증 정보로 호출하므로, 각 제공자가 내 계정 기준으로 청구합니다. Gori는 제공자 요금에 추가 비용을 붙이지 않습니다.',
    'cta.title': '오늘 바로 직접 호스팅하세요.',
    'cta.body':
      'Docker나 Cloudflare Workers에 배포하고 몇 분 안에 첫 도구를 호출하세요.',
    'deploy.eyebrow': '배포',
    'deploy.title': '런타임을 고르세요. 코어는 같습니다.',
    'nav.agents': '에이전트',
    'home.agents.eyebrow': '에이전트를 위해',
    'home.agents.title':
      '에이전트가 호출하도록 만들었습니다. 스크립트에서도 간단합니다.',
    'home.agents.lede':
      '모든 도구에 고정된 ID, JSON Schema, 읽기 쉬운 오류 코드가 있어 모델이 알맞은 도구를 찾고, 호출하고, 스스로 복구할 수 있습니다.',
    'home.agents.mcp.t': 'MCP 서버',
    'home.agents.mcp.d':
      'Claude Code, Cursor 등 MCP 클라이언트를 내 Gori 주소에 연결하세요. 코드 없이 에이전트에 도구가 나타납니다.',
    'home.agents.tools.t': '도구 호출',
    'home.agents.tools.d':
      '카탈로그의 JSON Schema를 Claude나 OpenAI 도구 정의에 그대로 넣고, 각 호출을 Gori로 전달하세요.',
    'home.agents.api.t': '일반 HTTP API',
    'home.agents.api.d':
      '에이전트가 없어도 됩니다. 스크립트, 백엔드, 크론 작업이 어떤 HTTP 클라이언트로든 같은 경로를 호출합니다.',
    'home.agents.more': '에이전트가 Gori에 연결하는 방법',
    'agents.eyebrow': '에이전트용',
    'agents.title': '에이전트가 호출할 수 있는 도구로 만든 한국 서비스.',
    'agents.lede':
      'Gori는 네이버, 카카오 등을 JSON Schema와 고정된 오류 코드를 갖춘 도구로 바꿉니다. 에이전트는 제공자마다 연동 코드를 짜지 않고도 도구를 찾고, 호출하고, 결과를 읽습니다.',
    'agents.cta.guide': '에이전트 가이드 읽기',
    'agents.loop.eyebrow': '흐름',
    'agents.loop.title': '에이전트가 Gori를 쓰는 방식',
    'agents.l1.t': '탐색',
    'agents.l1.d':
      '카탈로그를 가져옵니다. 모든 도구에 ID, 설명, 입력용 JSON Schema가 있습니다.',
    'agents.l2.t': '제공',
    'agents.l2.d':
      '도구를 모델에 도구 정의로 넘깁니다. 스키마는 그대로 사용할 수 있습니다.',
    'agents.l3.t': '호출',
    'agents.l3.d':
      '모델이 도구를 고르면 인자를 Gori로 보냅니다. Gori가 검증한 뒤 제공자를 호출합니다.',
    'agents.l4.t': '반환',
    'agents.l4.d':
      '결과를 모델에 돌려줍니다. 제공자 데이터이거나, 모델이 대응할 수 있는 오류 코드입니다. 각 호출에는 대시보드에서 찾을 수 있는 실행 ID가 붙습니다.',
    'agents.paths.eyebrow': '연결',
    'agents.paths.title': '에이전트를 연결하는 두 가지 방법',
    'agents.http.t': 'HTTP 도구 호출',
    'agents.http.d':
      'Claude, OpenAI 등 도구 호출을 지원하는 모든 모델에서 지금 바로 동작합니다. 카탈로그의 도구를 도구 정의로 바꾸고 호출을 실행 경로로 전달하세요.',
    'agents.http.more': '설정을 포함한 전체 예제',
    'agents.mcp.t': 'MCP 서버',
    'agents.mcp.d':
      'Claude Code, Cursor 등 MCP 클라이언트를 Gori 키로 내 Gori 주소에 연결합니다. 코드 없이 에이전트에 도구가 나타납니다. Docker와 Cloudflare Workers에서 실행됩니다.',
    'agents.mcp.preview': '설정',
    'agents.mcp.note':
      '상태 비저장 Streamable HTTP이며 HTTP API와 같은 키를 사용합니다. 도구 이름은 밑줄을 쓰고(kakao_search_search_places), 실패는 모델이 읽을 수 있는 도구 오류로 돌아옵니다.',
    'agents.err.eyebrow': '복구',
    'agents.err.title': '모델이 대응할 수 있는 오류',
    'agents.err.lede':
      'Gori는 제공자의 원시 오류 대신 고정된 snake_case 코드로 응답하므로, 모델이 무엇이 잘못됐고 다음에 무엇을 할지 판단할 수 있습니다.',
    'agents.err.code': '코드',
    'agents.err.means': '에이전트에게 의미하는 것',
    'agents.err.e1':
      '인자가 도구의 스키마와 맞지 않습니다. 고쳐서 다시 호출하세요.',
    'agents.err.e2':
      '카탈로그에 없는 도구 ID입니다. 도구 목록을 다시 읽으세요.',
    'agents.err.e3':
      '운영자가 이 제공자의 인증 정보를 추가하지 않았습니다. 사용자에게 알리세요. 다시 시도해도 해결되지 않습니다.',
    'agents.err.e6':
      '이 워크스페이스에는 해당 제공자의 인증 정보가 없습니다. 사용자에게 연결을 요청하세요. 다시 시도해도 해결되지 않습니다.',
    'agents.err.e8':
      '이 도구는 연결된 계정이나 저장된 여러 키 중 하나가 필요한데 지정되지 않았습니다. 반환된 이름 중 하나를 고르거나, 사용자에게 계정 연결을 요청하세요.',
    'agents.err.e9':
      '지정한 계정을 찾을 수 없거나, 필요한 권한이 없거나, 접근 권한이 취소되었습니다. 다른 계정을 쓰거나, 사용자에게 다시 연결을 요청하세요.',
    'agents.err.e10':
      '이 키로는 해당 도구를 호출하거나 연결을 사용할 수 없습니다. 사용자에게 알리세요. 다시 시도해도 해결되지 않습니다.',
    'agents.err.e11':
      '이번 1분 동안 해당 제공자에 대한 호출이 너무 많습니다. 안내된 시간(초)만큼 기다린 뒤 한 번 다시 시도하세요.',
    'agents.err.e7':
      '이 워크스페이스가 월간 사용량을 모두 썼습니다. 사용자에게 알리세요. 사용량이 초기화되기 전에는 다시 시도해도 해결되지 않습니다.',
    'agents.err.e4':
      '제공자의 요청 한도에 도달했습니다. 기다렸다가 다시 시도하세요.',
    'agents.err.e5':
      '제공자가 제때 응답하지 않았습니다. 나중에 다시 시도하세요.',
    'agents.err.more': '전체 오류 코드',
    'agents.api.eyebrow': '에이전트가 없나요?',
    'agents.api.title': '일반 HTTP API로도 쓸 수 있습니다.',
    'agents.api.lede':
      'Gori는 에이전트를 위해 만들었지만, 스크립트, 백엔드, 크론 작업도 어떤 HTTP 클라이언트로든 같은 경로를 호출할 수 있습니다.',
    'agents.api.cta': 'HTTP API 레퍼런스',
    copied: '복사했습니다',
  };
  const T_COPIED_EN = 'Copied';

  const store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* storage unavailable */
      }
    },
  };
  const root = document.documentElement;
  const EN = new Map();
  document
    .querySelectorAll('[data-i18n]')
    .forEach((el) => EN.set(el, el.innerHTML));

  let lang = store.get('gori-lang') === 'ko' ? 'ko' : 'en';

  // Terminal examples. Requests match docs/api.md; responses are shortened and the place name is an example.
  const COMMENT = {
    en: 'Call a tool from any agent or app',
    ko: '어떤 에이전트나 앱에서든 도구를 호출하세요',
  };
  const EX = {
    kakao: [
      'kakao_search.search_places',
      '성수 카페',
      '"documents"',
      '{ <span class="t-k">"place_name"</span>: <span class="t-s">"카페 고리"</span>,\n        <span class="t-k">"road_address_name"</span>: <span class="t-s">"서울 성동구 …"</span> }',
    ],
    youtube: [
      'youtube.search_videos',
      '고리',
      '"videos"',
      '{ <span class="t-k">"title"</span>: <span class="t-s">"…"</span>,\n        <span class="t-k">"channel_title"</span>: <span class="t-s">"…"</span> }',
    ],
  };
  let tab = 'kakao';
  const term = document.getElementById('term-code');
  function renderTerm() {
    if (!term) return;
    const [id, query, key, row] = EX[tab];
    term.innerHTML = `<span class="t-c"># ${COMMENT[lang]}</span>
<span class="t-g">curl</span> localhost:3000/v1/tools/<span class="t-k">${id}</span>/execute \\
  -H <span class="t-s">"Authorization: Bearer $GORI_API_KEY"</span> \\
  -H <span class="t-s">'Content-Type: application/json'</span> \\
  -d <span class="t-s">'{"query":"${query}"}'</span>

<span class="t-c">→ 200 OK</span>
{
  <span class="t-k">"data"</span>: {
    <span class="t-k">${key}</span>: [
      ${row}
    ]
  }
}<span class="cursor" aria-hidden="true"></span>`;
  }
  document.querySelectorAll('.tabs [role=tab]').forEach((b) =>
    b.addEventListener('click', () => {
      tab = b.dataset.tab;
      document
        .querySelectorAll('.tabs [role=tab]')
        .forEach((x) => x.setAttribute('aria-selected', String(x === b)));
      renderTerm();
    }),
  );

  function applyLang() {
    root.lang = lang;
    EN.forEach((en, el) => {
      el.innerHTML =
        lang === 'ko' && KO[el.dataset.i18n] ? KO[el.dataset.i18n] : en;
    });
    document.querySelectorAll('.lang input').forEach((b) => {
      b.checked = b.dataset.lang === lang;
    });
    renderTerm();
  }
  document.querySelectorAll('.lang input').forEach((b) =>
    b.addEventListener('change', () => {
      lang = b.dataset.lang;
      store.set('gori-lang', lang);
      applyLang();
    }),
  );

  // Theme: explicit choice persists; otherwise follow the OS.
  const tbtn = document.getElementById('theme-toggle');
  const mq = matchMedia('(prefers-color-scheme: light)');
  const effective = () => root.dataset.theme || (mq.matches ? 'light' : 'dark');
  function syncIcon() {
    const dark = effective() === 'dark';
    // Dark theme shows the sun (switch to light); light theme shows the moon.
    tbtn
      .querySelectorAll('svg')
      .forEach((svg) =>
        svg.toggleAttribute(
          'hidden',
          svg.dataset.themeIcon !== (dark ? 'dark' : 'light'),
        ),
      );
    tbtn.setAttribute(
      'aria-label',
      dark ? 'Switch to light theme' : 'Switch to dark theme',
    );
  }
  tbtn.addEventListener('click', () => {
    root.dataset.theme = effective() === 'dark' ? 'light' : 'dark';
    store.set('gori-theme', root.dataset.theme);
    syncIcon();
  });
  mq.addEventListener?.('change', syncIcon);
  syncIcon();

  // Copy buttons
  const announce = document.getElementById('announce');
  const CHECK = '<path d="M20 6 9 17l-5-5"/>';
  document.querySelectorAll('[data-copy-from]').forEach((btn) =>
    btn.addEventListener('click', async () => {
      const src = document.getElementById(btn.dataset.copyFrom);
      const text = src.innerText.trim();
      const svg = btn.querySelector('svg'),
        prev = svg.innerHTML;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        const r = document.createRange();
        r.selectNodeContents(src);
        const s = getSelection();
        s.removeAllRanges();
        s.addRange(r);
      }
      svg.innerHTML = CHECK;
      announce.textContent = lang === 'ko' ? KO.copied : T_COPIED_EN;
      setTimeout(() => {
        svg.innerHTML = prev;
        announce.textContent = '';
      }, 2000);
    }),
  );

  applyLang();
})();

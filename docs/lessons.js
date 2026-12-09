window.LESSONS=[
{"id":"class","title":"강의 진행 표현","sub":"강사가 계속 쓰는 말","q":"강사가 지금 하려는 것은?","opts":["S3 버킷을 만드는 실습","시험 점수 발표","쉬는 시간 안내"],"a":0,"s":[
{"en":"All right, let's [go ahead and] get started.","ko":"자, 이제 시작해 볼게요.","tip":"go ahead and는 '고어헤든'처럼 한 덩어리예요. 뜻은 거의 없으니 흘려들어도 돼요."},
{"en":"Today we're [going to] create an S3 bucket in the console.","ko":"오늘은 콘솔에서 S3 버킷을 만들어 볼 거예요.","tip":"going to는 빨라지면 '거너(gonna)'로 줄어요."},
{"en":"Don't worry [if you] miss a step.","ko":"한 단계를 놓쳐도 걱정하지 마세요.","tip":"if you는 '이퓨'로 붙어요. Don't의 t는 거의 안 들려요."},
{"en":"I'll walk you [through it] one more time.","ko":"한 번 더 차근차근 보여 드릴게요.","tip":"walk you through는 '단계별로 안내하다'예요. through it은 '쓰루잇'으로 이어져요."},
{"en":"Keep in mind that bucket names [have to] be unique.","ko":"버킷 이름은 고유해야 한다는 걸 기억하세요.","tip":"have to는 '해브 투'가 아니라 '햅터'에 가까워요."},
{"en":"Does that make sense [so far]?","ko":"여기까지 이해되시나요?","tip":"make sense는 '말이 되다, 이해되다'예요. 질문을 받겠다는 신호예요."}]},
{"id":"s3","title":"S3","sub":"파일 저장소","q":"오래된 로그는 어떻게 하라고 했나요?","opts":["바로 삭제한다","더 저렴한 스토리지 클래스로 옮긴다","EC2에 복사한다"],"a":1,"s":[
{"en":"Think of S3 [as a] place to store your files.","ko":"S3를 파일을 저장하는 곳이라고 생각하세요.","tip":"as a는 '애저'처럼 붙어요. Think of도 '띵커브'로 이어져요."},
{"en":"Each file is called an object, and objects [live in] buckets.","ko":"각 파일은 객체라고 부르고, 객체는 버킷 안에 있어요.","tip":"live in은 '리빈'이에요. 강의에서는 '~에 들어 있다'는 뜻으로 자주 써요."},
{"en":"By default, your bucket [is private].","ko":"기본적으로 버킷은 비공개예요.","tip":"By default(기본적으로)는 시험에도 강의에도 계속 나와요."},
{"en":"Let's say you have a [lot of] old log files.","ko":"오래된 로그 파일이 많다고 해 봅시다.","tip":"lot of는 미국식으로 '라러브'예요. t가 ㄹ처럼 바뀌어요."},
{"en":"You don't look [at them] very often.","ko":"그 파일들은 자주 보지 않죠.","tip":"at them은 약해져서 '앳뎀'이 '앳음'처럼 들리기도 해요."},
{"en":"So you can move them to a cheaper storage class [to save] money.","ko":"그래서 비용을 아끼려고 더 저렴한 스토리지 클래스로 옮길 수 있어요.","tip":"can은 약하게 '큰', to는 '트/터'로 들려요. 힘은 move, cheaper, money에 들어가요."}]},
{"id":"ec2","title":"EC2","sub":"가상 서버","q":"인스턴스를 중지해도 비용이 나올 수 있는 것은?","opts":["보안 그룹","연결된 EBS 볼륨","인스턴스 이름"],"a":1,"s":[
{"en":"An EC2 instance is [just a] virtual server in the cloud.","ko":"EC2 인스턴스는 그냥 클라우드에 있는 가상 서버예요.","tip":"just a는 '저스터'로 붙어요."},
{"en":"You can [spin up] a new one in a few minutes.","ko":"몇 분이면 새 인스턴스를 띄울 수 있어요.","tip":"spin up은 '스피넙'이에요. '서버를 띄우다'라는 뜻이에요."},
{"en":"First, you pick an instance type [based on] your workload.","ko":"먼저 워크로드에 맞춰 인스턴스 유형을 골라요.","tip":"based on은 '베이스톤'처럼 이어져요. pick an도 '피컨'이에요."},
{"en":"When you're done, [shut it down].","ko":"다 썼으면 중지하세요.","tip":"shut it은 '셔릿'이에요. 여기서는 stop(중지)을 말해요. 모음 사이의 t가 ㄹ처럼 부드러워져요."},
{"en":"You won't pay for compute [while it's] stopped.","ko":"중지된 동안에는 컴퓨팅 비용을 내지 않아요.","tip":"won't는 '워운트', want는 '원트'예요. 뜻이 정반대가 되니 주의하세요."},
{"en":"But you'll [still be] charged for the attached EBS volume.","ko":"하지만 연결된 EBS 볼륨 비용은 계속 청구돼요.","tip":"But 뒤에 중요한 내용이 와요. you'll은 '율'처럼 짧아요."}]},
{"id":"iam","title":"IAM","sub":"권한 관리","q":"EC2가 S3에 접근할 때 권장한 방법은?","opts":["액세스 키를 코드에 넣는다","루트 계정을 쓴다","IAM 역할을 붙인다"],"a":2,"s":[
{"en":"IAM controls who can do [what in] your account.","ko":"IAM은 계정에서 누가 무엇을 할 수 있는지 제어해요.","tip":"what in은 '와린'처럼 이어져요. IAM은 '아이에이엠'이라고 읽어요."},
{"en":"You should only give people the access [they need].","ko":"사람들에게 필요한 권한만 주어야 해요.","tip":"이게 최소 권한 원칙(least privilege)이에요. access는 앞에 강세가 있어요."},
{"en":"Now, what if your server [needs to] read from S3?","ko":"그럼 서버가 S3에서 읽어야 한다면 어떨까요?","tip":"what if는 '와리프'예요. '만약 ~라면?' 하고 예시를 시작하는 신호예요."},
{"en":"You [could have] put access keys in your code.","ko":"코드에 액세스 키를 넣을 수도 있었겠죠.","tip":"could have는 '쿠더브'로 줄어요. '할 수도 있었다(안 했다)'는 뜻이에요."},
{"en":"But that's [not a] good idea.","ko":"하지만 그건 좋은 생각이 아니에요.","tip":"not a는 '나러'예요. 짧지만 문장의 뜻을 뒤집으니 꼭 잡아야 해요."},
{"en":"Attach an IAM role to the instance [instead].","ko":"대신 인스턴스에 IAM 역할을 연결하세요.","tip":"Attach an은 '어태천'이에요. instead(대신)가 문장 끝에 자주 와요."}]},
{"id":"vpc","title":"VPC","sub":"네트워크","q":"데이터베이스는 어디에 두라고 했나요?","opts":["프라이빗 서브넷","퍼블릭 서브넷","인터넷 게이트웨이"],"a":0,"s":[
{"en":"A VPC is your [own private] network in AWS.","ko":"VPC는 AWS 안에 있는 나만의 사설 네트워크예요.","tip":"own은 '오운'이에요. private의 끝 t는 거의 안 들려요."},
{"en":"Inside it, you [set up] one or more subnets.","ko":"그 안에 서브넷을 하나 이상 만들어요.","tip":"set up은 '세럽'이에요. 실습 강의에서 정말 많이 나와요."},
{"en":"A public subnet has a route [to an] internet gateway.","ko":"퍼블릭 서브넷은 인터넷 게이트웨이로 가는 경로가 있어요.","tip":"to an은 '투언'으로 이어져요. route는 '루트'와 '라우트' 둘 다 써요."},
{"en":"That's where you'd [put your] load balancer.","ko":"로드 밸런서는 거기에 두죠.","tip":"put your는 '푸츄어'처럼 들려요. t와 y가 만나면 '츄'가 돼요."},
{"en":"Your database should be in a private subnet, [on the other hand].","ko":"반면 데이터베이스는 프라이빗 서브넷에 있어야 해요.","tip":"on the other hand(반면에)는 비교 신호예요. '온디아더핸드'로 이어져요."},
{"en":"You don't want anyone [to get to it] from the internet.","ko":"인터넷에서 아무나 접근하게 두면 안 되니까요.","tip":"get to it은 '게투잇'이에요. You don't want는 '~하면 안 된다'는 조언이에요."}]},
{"id":"asg","title":"Auto Scaling","sub":"자동 확장","q":"트래픽이 줄면 어떻게 되나요?","opts":["더 큰 서버로 바꾼다","인스턴스를 제거한다","아무 일도 없다"],"a":1,"s":[
{"en":"Imagine your website gets [a lot more] traffic on Friday night.","ko":"금요일 밤에 웹사이트 트래픽이 훨씬 많아진다고 상상해 보세요.","tip":"a lot more는 '얼랏모어'예요. Imagine도 예시 시작 신호예요."},
{"en":"One server [isn't going to] be enough.","ko":"서버 한 대로는 부족할 거예요.","tip":"isn't의 t가 사라져 '이즌거너'처럼 들려요. n 소리를 잡으세요."},
{"en":"If traffic goes up, Auto Scaling [adds more] instances.","ko":"트래픽이 늘면 Auto Scaling이 인스턴스를 추가해요.","tip":"adds의 ds는 '즈'로 짧게 나요."},
{"en":"That's what we call [scaling out].","ko":"이걸 스케일 아웃이라고 해요.","tip":"That's what we call 뒤에는 꼭 용어가 나와요. 받아 적을 준비를 하세요."},
{"en":"When things quiet down, it [gets rid of] the extra ones.","ko":"잠잠해지면 남는 인스턴스를 없애요.","tip":"gets rid of는 '겟츠리더브'예요. '없애다'라는 뜻이에요."},
{"en":"So you only pay for [what you] need.","ko":"그래서 필요한 만큼만 비용을 내요.","tip":"what you는 '와츄'예요. So 뒤에는 결론이 나와요."}]}
];

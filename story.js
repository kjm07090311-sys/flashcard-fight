/**
 * Flashcard Fight - Story script  [Merge 261125, Jaemin]
 *
 * "The Chronicle of Archaia" (아카이아 연대기)
 * Data only - adventure.js decides when each part plays.
 * Every line is { npc, en, ko } and may have choices: [{ en, ko, affinity, reply: { en, ko, npc? } }].
 * A reply is spoken by the same character unless reply.npc names someone else.
 * npc: "lumen" | "kai" | "moa" | "foglord" | "nox" | "boss" (boss = the dragon now on screen).
 *
 * Structure (matches Philipp's boss roster: Inferno Drake -> Jade Wyrm -> Dusk Colossus, repeating):
 *   prologue                      first visit, after the language choice
 *   chapters[0..4]                5 chapters x 3 bosses = Levels 1-15
 *     .intro   before the chapter's first boss
 *     .bosses  one short line as each boss (level) appears
 *     .clear   after the chapter's third boss is defeated
 *   epilogue                      after Level 15
 *   endless                       one random line every 3 levels after Level 15
 *   events                        one-time beats for study moments (first miss, streak, ...)
 *
 * Theme: the fog is forgetting. Cramming feeds it; reviewing a little every day clears it.
 * The dragons are not villains - they are the library's guardians, fogged until purified.
 */
window.FF_STORY = {
  world: { en: "Archaia", ko: "아카이아" },

  prologue: [
    { npc: "foglord", en: "Knowledge always fades. Every page, every name, every answer... it all turns to mist. Let it go.", ko: "지식은 결국 흩어진다. 모든 페이지도, 이름도, 정답도... 전부 안개가 되지. 놓아버려라." },
    { npc: "lumen", en: "Wake up, young one! You are in Archaia, the world where knowledge is magic. And it is fading.", ko: "정신 차리게, 젊은이! 여기는 지식이 곧 마법인 세계, 아카이아일세. 그리고 지금 사라져 가고 있지." },
    { npc: "lumen", en: "I am Lumen, keeper of the Great Library. A Fog of Forgetting rolled in last night. Students are losing what they learned only yesterday.", ko: "나는 대서고를 지키는 사서 마법사 루멘이네. 어젯밤 망각의 안개가 밀려왔어. 학생들이 어제 배운 것마저 잊고 있다네." },
    { npc: "lumen", en: "Worse, the fog crept into our guardian dragons. They have forgotten who they are and attack anyone who comes near.", ko: "더 큰 문제는 안개가 서고를 지키던 수호룡들에게까지 스며들었다는 걸세. 자기가 누군지 잊고 다가오는 이를 모두 공격하고 있어." },
    { npc: "lumen", en: "But you... a spark of memory magic answered my call. Will you become a Guardian of Archaia?", ko: "그런데 자네에게서 기억 마력이 반응했네. 아카이아의 수호자가 되어 주겠나?", choices: [
      { en: "Yes! I'll bring back every forgotten answer.", ko: "네! 잊힌 정답들을 전부 되찾을게요.", affinity: { lumen: 2 }, reply: { en: "That's the spirit. Remember it on the hard days, too.", ko: "그 마음이면 충분하네. 힘든 날에도 오늘을 기억하게." } },
      { en: "I'm not sure I'm ready... but I'll try.", ko: "준비됐는지 모르겠지만... 해볼게요.", affinity: { lumen: 1 }, reply: { en: "No one is ever ready. Scholars simply begin. I'll be beside you.", ko: "준비된 사람은 없네. 학자는 그냥 시작할 뿐이지. 내가 곁에 있겠네." } }
    ] },
    { npc: "lumen", en: "Here is how memory magic works: read the card, type the answer. A true answer becomes a spell that strikes the fog.", ko: "기억 마법은 이렇게 쓰네. 카드를 읽고 정답을 입력하게. 진짜 정답은 안개를 꿰뚫는 주문이 되지." },
    { npc: "lumen", en: "Get it wrong and I'll show you the right answer. Don't be ashamed - a forgotten card always comes back for a second chance.", ko: "틀리면 정답을 보여주겠네. 부끄러워할 것 없어. 잊은 카드는 반드시 다시 돌아와 기회를 주니까." },
    { npc: "kai", en: "Hold on. Lumen picked YOU? I've been top of the Academy three years running. Try to keep up, rookie.", ko: "잠깐. 루멘 님이 너를 골랐다고? 난 아카데미 3년 연속 수석이야. 따라올 수 있으면 따라와 봐, 신입." },
    { npc: "moa", en: "Meow~ Don't mind him, nya. I'm Moa! Purified dragons drop Rubies. Bring them to my stand for card skins and outfits!", ko: "야옹~ 쟤는 신경 쓰지 마라냥. 난 모아다냥! 정화된 드래곤은 루비를 떨어뜨린다냥. 내 상점에서 카드 스킨이랑 의상으로 바꿔가라냥!" }
  ],

  chapters: [
    {
      title: { en: "Chapter 1 · The Smoldering Archive", ko: "챕터 1 · 그을린 서고" },
      intro: [
        { npc: "lumen", en: "Our first stop: the Smoldering Archive, where the oldest textbooks are kept. Its guardian breathes fire to keep the pages warm.", ko: "첫 목적지는 가장 오래된 교과서를 모아둔 '그을린 서고'일세. 그곳 수호룡은 책장을 따뜻하게 지키려고 불을 뿜지." },
        { npc: "lumen", en: "Or it did. Now its flames are burning the books. Calm it with correct answers!", ko: "아니, 그랬었지. 지금은 그 불길이 책을 태우고 있네. 정답으로 진정시키게!" }
      ],
      bosses: [
        [{ npc: "boss", en: "GRRR... Who... am I? Why does everything... smell of smoke?", ko: "크르르... 나는... 누구지? 왜 전부... 탄 냄새가 나지?" }],
        [
          { npc: "boss", en: "Ssss... the words... they slip away like water...", ko: "스스스... 단어들이... 물처럼 빠져나가..." },
          { npc: "kai", en: "A second dragon in the same archive? The fog is spreading faster than I thought.", ko: "같은 서고에 드래곤이 또? 안개가 생각보다 빨리 퍼지고 있어." }
        ],
        [
          { npc: "foglord", en: "Impressive, little guardian. But this colossus has forgotten for a hundred years. Can your tiny cards reach it?", ko: "제법이구나, 꼬마 수호자. 하지만 이 거상은 백 년 동안 잊어왔다. 네 작은 카드가 닿기나 할까?" },
          { npc: "boss", en: "...TOO... HEAVY... TO... REMEMBER...", ko: "...너무... 무거워... 기억하기엔..." }
        ]
      ],
      clear: [
        { npc: "boss", en: "...I remember now. I was the Archive's keeper. Thank you, Guardian.", ko: "...이제 기억난다. 나는 이 서고의 파수꾼이었지. 고맙다, 수호자여." },
        { npc: "lumen", en: "Look - the smoke is lifting! The dragons weren't evil, only lost. Every true answer gives a piece of their memory back.", ko: "보게, 연기가 걷히고 있어! 드래곤들은 악한 게 아니라 길을 잃었을 뿐이야. 정답 하나하나가 그들의 기억 조각을 되돌려주지." },
        { npc: "kai", en: "...Fine. That wasn't bad. I'm heading to the Silent Spire tonight. I'll study until dawn and beat you there.", ko: "...인정. 나쁘지 않았어. 난 오늘 밤 침묵의 첨탑으로 간다. 새벽까지 공부해서 먼저 도착할 거야.", choices: [
          { en: "Don't stay up all night - that's how the fog gets in.", ko: "밤새지 마. 그러다 안개 먹는다.", affinity: { kai: 1, lumen: 1 }, reply: { en: "Hah. Sleep is for people who aren't top of the class.", ko: "하. 잠은 수석 아닌 애들이나 자는 거지." } },
          { en: "See you there. I won't lose.", ko: "거기서 보자. 안 질 거야.", affinity: { kai: 2 }, reply: { en: "Now THAT's a rival. Don't keep me waiting.", ko: "그래야 라이벌이지. 기다리게 하지 마." } }
        ] }
      ]
    },
    {
      title: { en: "Chapter 2 · The Silent Spire", ko: "챕터 2 · 침묵의 첨탑" },
      intro: [
        { npc: "lumen", en: "The Silent Spire, tower of languages. Once it was full of voices. Listen... nothing.", ko: "언어의 탑, 침묵의 첨탑일세. 한때는 목소리로 가득했지. 들어 보게... 아무 소리도 없어." },
        { npc: "moa", en: "Nyaa! Kai ran in here at midnight with a mountain of notes. He hasn't come out, nya!", ko: "냐아! 카이가 노트를 산더미처럼 들고 한밤중에 여기 뛰어들어갔다냥. 아직 안 나왔다냥!" }
      ],
      bosses: [
        [{ npc: "boss", en: "FIRE... FORGETS... AGAIN... The fog came back with the night...", ko: "불꽃이... 또... 잊는다... 밤과 함께 안개가 돌아왔어..." }],
        [
          { npc: "kai", en: "...Who are you? Wait. I know you. Why can't I remember your name?", ko: "...누구지? 잠깐, 아는 얼굴인데. 왜 이름이 기억 안 나지?" },
          { npc: "lumen", en: "Kai crammed all night and the fog took everything he read. Beat this wyrm - the fog around Kai will weaken too!", ko: "카이가 밤새 벼락치기를 하다가 읽은 걸 전부 안개에 빼앗겼군. 저 웜을 쓰러뜨리게. 카이를 감싼 안개도 약해질 걸세!" }
        ],
        [
          { npc: "boss", en: "SILENCE... IS... PEACE... Why... remember... anything...?", ko: "침묵이... 평화다... 왜... 기억해야... 하지...?" },
          { npc: "kai", en: "Rookie... I remember your face now. Go. I'll... I'll catch up.", ko: "신입... 이제 얼굴이 기억나. 가. 나도... 곧 따라갈게." }
        ]
      ],
      clear: [
        { npc: "kai", en: "I read 300 pages last night. I remember maybe three. You studied a little every day... and you remember all of it?", ko: "어젯밤 300쪽을 읽었는데 기억나는 건 세 쪽 정도야. 넌 매일 조금씩 했는데... 그걸 다 기억한다고?" },
        { npc: "lumen", en: "Memory is like a path through the forest, Kai. Walk it once and it grows over. Walk it again and again, a little at a time, and it stays.", ko: "기억은 숲속 오솔길 같은 거라네, 카이. 한 번 걸으면 금방 풀이 덮지. 조금씩 여러 번 걸어야 길이 남는 거야." },
        { npc: "kai", en: "...Teach me how you study. Just this once. Don't tell anyone.", ko: "...네가 공부하는 법 알려줘. 이번 한 번만. 아무한테도 말하지 마.", choices: [
          { en: "Sure. Short sessions, every day, and look again at what you missed.", ko: "좋아. 짧게, 매일, 그리고 틀린 건 다시 보기.", affinity: { kai: 2 }, reply: { en: "That's it? ...That's actually annoying. Thanks.", ko: "그게 다야? ...은근 짜증나네. 고마워." } },
          { en: "Only if you admit I'm the better guardian.", ko: "내가 더 나은 수호자라고 인정하면.", affinity: { kai: 1 }, reply: { en: "In your dreams. ...Okay, a little better. Today.", ko: "꿈 깨. ...좋아, 오늘은 조금 더 낫다." } }
        ] }
      ]
    },
    {
      title: { en: "Chapter 3 · The Clockwork Gallery", ko: "챕터 3 · 태엽 회랑" },
      intro: [
        { npc: "moa", en: "Next is the Clockwork Gallery... I used to work there, nya. A long, long time ago.", ko: "다음은 태엽 회랑이다냥... 나 예전에 거기서 일했었다냥. 아주 아주 옛날에." },
        { npc: "moa", en: "Actually... I don't remember most of it. That's why I write everything in my ledger. Prices, faces, promises. If I write it, it stays, nya.", ko: "사실... 대부분 기억이 안 난다냥. 그래서 전부 장부에 적어둔다냥. 가격도, 얼굴도, 약속도. 적어두면 남는다냥." }
      ],
      bosses: [
        [{ npc: "boss", en: "TICK... TOCK... The hours burn... I can't hold them...", ko: "째깍... 째깍... 시간이 타들어가... 붙잡을 수가 없어..." }],
        [
          { npc: "boss", en: "Yesterday... today... tomorrow... all the same grey...", ko: "어제도... 오늘도... 내일도... 전부 같은 잿빛..." },
          { npc: "moa", en: "That wyrm... it used to curl around the great clock and count the seconds with me. I remember! It's in my ledger, nya!", ko: "저 웜... 예전엔 큰 시계에 몸을 감고 나랑 같이 초를 셌다냥. 기억난다냥! 장부에 적혀 있다냥!" }
        ],
        [
          { npc: "foglord", en: "Why fight time, guardian? Every exam ends. Every grade is forgotten. Rest in the fog.", ko: "왜 시간과 싸우지, 수호자? 모든 시험은 끝나고, 모든 점수는 잊힌다. 안개 속에서 쉬어라." },
          { npc: "boss", en: "...REST... IN... FOG...", ko: "...안개... 속에서... 쉬어라..." }
        ]
      ],
      clear: [
        { npc: "moa", en: "The clocks are ticking again! And... I remember. I was the Gallery's timekeeper. The fog took my name, so I made a new one: Moa.", ko: "시계가 다시 움직인다냥! 그리고... 기억났다냥. 나는 이 회랑의 시간지기였다냥. 안개가 이름을 가져가서 새 이름을 붙였다냥. 모아." },
        { npc: "lumen", en: "Writing things down, reviewing them, coming back to them... Moa, you fought the fog all alone for years.", ko: "적고, 다시 보고, 또 돌아오고... 모아, 자네는 몇 년 동안 혼자서 안개와 싸워왔던 거군." },
        { npc: "moa", en: "Hehe. A good merchant never forgets a customer, nya. Here - your name is in my ledger now, Guardian.", ko: "헤헤. 좋은 상인은 손님을 잊지 않는다냥. 자, 이제 수호자 이름도 내 장부에 적혔다냥.", choices: [
          { en: "Then I'll make sure you never have to write it twice.", ko: "그럼 두 번 적을 일 없게 할게.", affinity: { moa: 2 }, reply: { en: "Nyaa... that's the nicest thing a customer ever said, nya.", ko: "냐아... 손님한테 들은 말 중에 제일 좋다냥." } },
          { en: "Does that mean I get a discount?", ko: "그럼 할인해 주는 거야?", affinity: { moa: 1 }, reply: { en: "Absolutely not, nya! ...Maybe a smile.", ko: "절대 안 된다냥! ...웃음 정도는 줄게냥." } }
        ] }
      ]
    },
    {
      title: { en: "Chapter 4 · The Mirror Labyrinth", ko: "챕터 4 · 거울 미궁" },
      intro: [
        { npc: "foglord", en: "Welcome to my labyrinth. Every mirror here shows an answer you got wrong. Look how many there are.", ko: "내 미궁에 온 걸 환영한다. 여기 거울마다 네가 틀린 답이 비친다. 얼마나 많은지 봐라." },
        { npc: "lumen", en: "Don't look away. A mistake you face is a lesson. A mistake you hide is fog.", ko: "눈 돌리지 말게. 마주한 실수는 배움이 되고, 숨긴 실수는 안개가 되네." }
      ],
      bosses: [
        [{ npc: "boss", en: "Wrong... wrong... WRONG... I see every mistake you ever made...", ko: "틀렸어... 틀렸어... 틀렸어... 네 모든 실수가 보인다..." }],
        [
          { npc: "boss", en: "You missed me before. You will miss me again.", ko: "넌 전에도 날 틀렸지. 또 틀릴 거다." },
          { npc: "kai", en: "I'm here! I studied a little every day like you said. Ten minutes a day, rookie - and it WORKED. Let's go!", ko: "왔다! 네 말대로 매일 조금씩 공부했어. 하루 10분, 신입. 진짜 되더라. 가자!" }
        ],
        [
          { npc: "boss", en: "...If I am every mistake... then what are you?", ko: "...내가 모든 실수라면... 너는 뭐지?" },
          { npc: "lumen", en: "Tell it, Guardian.", ko: "말해 주게, 수호자.", choices: [
            { en: "I'm someone who gets it wrong - and comes back to try again.", ko: "틀려도 다시 돌아와서 해보는 사람.", affinity: { lumen: 2 }, reply: { en: "That is all a scholar ever is.", ko: "학자란 원래 그런 사람이라네." } },
            { en: "I'm the one who's going to clear this fog.", ko: "이 안개를 걷어낼 사람.", affinity: { kai: 1 }, reply: { npc: "kai", en: "Ha! Took the words right out of my mouth.", ko: "하! 내가 하려던 말이야." } }
          ] }
        ]
      ],
      clear: [
        { npc: "lumen", en: "The mirrors are clear. Every wrong answer you corrected became a right one. That is how memory grows.", ko: "거울이 맑아졌네. 자네가 바로잡은 오답은 전부 정답이 됐어. 기억은 그렇게 자라는 거라네." },
        { npc: "nox", en: "...Lumen. You always did say that.", ko: "...루멘 선생님. 늘 그렇게 말씀하셨죠." },
        { npc: "lumen", en: "That voice... It can't be. Nox?", ko: "그 목소리... 설마. 녹스?" }
      ]
    },
    {
      title: { en: "Chapter 5 · The Throne of Fog", ko: "챕터 5 · 안개의 왕좌" },
      intro: [
        { npc: "lumen", en: "Nox was my brightest student. The night before the Grand Exam, he tried to learn the entire library at once.", ko: "녹스는 내 제자 중 가장 뛰어났네. 대시험 전날 밤, 그 아이는 서고 전체를 한 번에 외우려 했지." },
        { npc: "lumen", en: "By morning he remembered nothing. The shame and fear... became the fog. He became the Fog Lord.", ko: "아침이 되자 아무것도 기억나지 않았네. 그 부끄러움과 두려움이... 안개가 됐지. 그렇게 안개의 군주가 되었다네." },
        { npc: "kai", en: "...That could have been me. Last chapter, that was almost me.", ko: "...나였을 수도 있었어. 지난 챕터에서 거의 그렇게 될 뻔했고." }
      ],
      bosses: [
        [{ npc: "foglord", en: "You think your little habits can stop me? I AM what happens when you forget. Everyone forgets.", ko: "그런 작은 습관으로 날 막을 수 있을 것 같나? 나는 잊어버림 그 자체다. 누구나 잊는다." }],
        [
          { npc: "foglord", en: "I studied harder than any of you! All night! And it ALL disappeared!", ko: "난 너희 누구보다 열심히 했다! 밤새도록! 그런데 전부 사라졌어!" },
          { npc: "moa", en: "Working hard once isn't the same as remembering, nya... You have to come back to it. Again and again.", ko: "한 번 열심히 하는 거랑 기억하는 건 다르다냥... 다시 돌아와야 한다냥. 몇 번이고." }
        ],
        [
          { npc: "foglord", en: "Then show me! Show me that forgotten things can come back!", ko: "그럼 보여 봐라! 잊은 것도 돌아올 수 있다는 걸!" },
          { npc: "lumen", en: "This is it, Guardian. Every card you have ever reviewed is with you now. Answer him.", ko: "지금이네, 수호자. 자네가 복습한 모든 카드가 지금 함께하고 있어. 그에게 대답해 주게." }
        ]
      ],
      clear: [
        { npc: "nox", en: "...The fog is... thinning. I remember. The first card you ever showed me, Lumen. 'What is memory?'", ko: "...안개가... 옅어진다. 기억나요. 선생님이 처음 보여주신 카드. '기억이란 무엇인가?'" },
        { npc: "lumen", en: "And the answer, Nox?", ko: "정답은, 녹스?" },
        { npc: "nox", en: "'Something you choose to come back to.' ...I'm sorry. For everything.", ko: "'다시 돌아오기로 선택하는 것.' ...죄송해요. 전부 다." },
        { npc: "lumen", en: "Then come back with us. There's a seat in the library for you. There always was.", ko: "그럼 우리와 함께 돌아가세. 서고에 자네 자리가 있네. 늘 있었어.", choices: [
          { en: "Welcome back, Nox.", ko: "돌아온 걸 환영해, 녹스.", affinity: { lumen: 1, kai: 1, moa: 1 }, reply: { npc: "nox", en: "...Thank you, Guardian. I won't forget this. I'll make sure of it.", ko: "...고마워, 수호자. 이건 잊지 않을게. 꼭." } },
          { en: "You'll have to review a lot to catch up, you know.", ko: "따라오려면 복습 많이 해야 할걸.", affinity: { kai: 2 }, reply: { npc: "nox", en: "Ha... a little every day, right? I heard.", ko: "하하... 매일 조금씩, 맞지? 들었어." } }
        ] }
      ]
    }
  ],

  epilogue: [
    { npc: "lumen", en: "The Fog of Forgetting has become a gentle morning mist. Archaia remembers again - thanks to you.", ko: "망각의 안개는 부드러운 아침 안개가 되었네. 아카이아는 다시 기억하게 됐어. 자네 덕분일세." },
    { npc: "lumen", en: "But mist returns to any page no one opens. The dragons will grow restless again if we stop reviewing.", ko: "하지만 아무도 펼치지 않는 책장엔 다시 안개가 끼지. 복습을 멈추면 드래곤들도 다시 불안해할 걸세." },
    { npc: "kai", en: "So we keep going. Every day. ...Race you to Level 100, Guardian.", ko: "그러니까 계속하는 거지. 매일. ...레벨 100까지 경주다, 수호자." },
    { npc: "moa", en: "And I'll keep selling skins, nya! The Endless Archive is open!", ko: "난 계속 스킨을 팔 거다냥! 끝없는 서고, 개장이다냥!" },
    { npc: "nox", en: "I'll be in the library. Reviewing. ...Come visit.", ko: "난 서고에 있을게. 복습하면서. ...놀러 와." }
  ],

  endless: [
    { npc: "lumen", en: "Another echo of the fog, purified. Steady work, Guardian.", ko: "또 하나의 안개 메아리를 정화했군. 꾸준하네, 수호자." },
    { npc: "kai", en: "Still ahead of me? Not for long. I did my ten minutes today.", ko: "아직 나보다 앞서 있어? 오래 못 갈걸. 오늘 10분 했거든." },
    { npc: "moa", en: "New page in the ledger: you came back again, nya! Regulars get my best smile.", ko: "장부에 새 줄 추가다냥: 오늘도 왔다냥! 단골한텐 최고의 미소를 준다냥." },
    { npc: "nox", en: "I tested myself on yesterday's cards. I got them right. ...I'm still not used to that feeling.", ko: "어제 카드로 스스로 시험해 봤어. 다 맞혔어. ...아직도 그 기분이 익숙하지 않아." },
    { npc: "lumen", en: "The best scholars aren't the ones who never forget. They're the ones who keep coming back.", ko: "최고의 학자는 절대 안 잊는 사람이 아니라, 계속 돌아오는 사람이라네." }
  ],

  events: {
    firstMiss: [
      { npc: "lumen", en: "A miss! That's fine. Look at the right answer now - that card will come back soon for another try.", ko: "틀렸군! 괜찮네. 지금 정답을 봐 두게. 그 카드는 곧 다시 돌아와 기회를 줄 걸세." }
    ],
    firstCombo: [
      { npc: "kai", en: "Three in a row? Hmph. Your spells are getting stronger with every streak. Not bad.", ko: "세 개 연속? 흥. 연속으로 맞힐수록 주문이 세지네. 나쁘지 않아." }
    ],
    firstGame: [
      { npc: "moa", en: "You found the ruins and bridges, nya! Mini-games train the same cards. Two Rubies for every win!", ko: "유적이랑 다리를 찾았다냥! 미니게임도 같은 카드로 훈련하는 거다냥. 이길 때마다 루비 2개!" }
    ],
    firstQuest: [
      { npc: "lumen", en: "Your first daily quest! Small goals, every day. That is the strongest magic in Archaia.", ko: "첫 일일 퀘스트로군! 작은 목표를 매일. 그게 아카이아에서 가장 강한 마법이라네." }
    ],
    streak3: [
      { npc: "kai", en: "Three days in a row? ...Okay, I'm starting to believe your 'little every day' thing.", ko: "3일 연속이라고? ...좋아, 너의 '매일 조금씩' 이론 믿기 시작했어." }
    ],
    streak7: [
      { npc: "lumen", en: "A full week without stopping. The fog can't even find your door anymore.", ko: "일주일 내내 쉬지 않았군. 이제 안개가 자네 집 문도 못 찾을 걸세." }
    ],
    examDay: [
      { npc: "foglord", en: "Exam day... Your mind will go blank. It always does.", ko: "시험날이다... 머릿속이 하얘질 거다. 언제나 그렇듯." },
      { npc: "lumen", en: "Not this time. You reviewed, again and again. Breathe, read each question, and trust your memory. Good luck, Guardian!", ko: "이번엔 아닐세. 자네는 몇 번이고 복습했으니까. 숨 고르고, 문제를 하나씩 읽고, 자네 기억을 믿게. 행운을 비네, 수호자!" }
    ]
  }
};

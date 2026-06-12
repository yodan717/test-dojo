import React, { useState, useEffect, useRef, useCallback } from "react";

// ---------------- 問題バンク ----------------
const QUESTIONS = {
  spi: [
    { q: "原価800円の商品に25%の利益を見込んで定価をつけたが、売れないため定価の1割引で売った。利益はいくらか。", choices: ["80円", "100円", "120円", "200円"], a: 1, exp: "定価 = 800×1.25 = 1000円。売価 = 1000×0.9 = 900円。利益 = 900−800 = 100円。" },
    { q: "2個のサイコロを同時に投げるとき、出た目の和が8になる確率は。", choices: ["1/9", "5/36", "1/6", "7/36"], a: 1, exp: "和が8になる組合せは (2,6)(3,5)(4,4)(5,3)(6,2) の5通り。全事象は36通りなので 5/36。" },
    { q: "時速60kmで走る車が40分間に進む距離は。", choices: ["36km", "40km", "45km", "48km"], a: 1, exp: "40分 = 2/3時間。60 × 2/3 = 40km。" },
    { q: "50人のクラスで犬好きが28人、猫好きが22人、両方好きが12人いる。どちらも好きでない人は何人か。", choices: ["10人", "12人", "14人", "16人"], a: 1, exp: "少なくとも一方が好き = 28+22−12 = 38人。よって 50−38 = 12人。" },
    { q: "ある会社の社員のうち40%が女性で、女性のうち30%が管理職である。女性管理職は全社員の何%か。", choices: ["10%", "12%", "15%", "18%"], a: 1, exp: "0.4 × 0.3 = 0.12 → 12%。" },
    { q: "ある仕事をAは10日、Bは15日で終える。2人で一緒にやると何日かかるか。", choices: ["5日", "6日", "7日", "8日"], a: 1, exp: "1日の仕事量は A=1/10、B=1/15。合計 1/10+1/15 = 1/6。よって6日。" },
    { q: "10%の食塩水300gに水100gを加えると、濃度は何%になるか。", choices: ["6.5%", "7.5%", "8%", "8.5%"], a: 1, exp: "食塩は 300×0.1 = 30g。全体は400gになるので 30/400 = 7.5%。" },
    { q: "5人の中から2人の代表を選ぶ方法は何通りか。", choices: ["8通り", "10通り", "20通り", "25通り"], a: 1, exp: "組合せ 5C2 = (5×4)/(2×1) = 10通り。" },
    { q: "父は40歳、子は12歳である。父の年齢が子の3倍になるのは何年後か。", choices: ["1年後", "2年後", "3年後", "4年後"], a: 1, exp: "40+x = 3(12+x) → 40+x = 36+3x → x = 2。2年後。" },
    { q: "長さ200mの列車が秒速20mで長さ800mの鉄橋を渡り始めてから渡り終えるまでにかかる時間は。", choices: ["40秒", "50秒", "60秒", "80秒"], a: 1, exp: "進む距離 = 橋800m + 列車200m = 1000m。1000÷20 = 50秒。" },
    { q: "マラソンで、XはYの直後にゴールし、ZはYより先にゴールした。確実に言えるのはどれか。", choices: ["XはZより先にゴールした", "ZはXより先にゴールした", "YはZより先にゴールした", "Xが最後にゴールした"], a: 1, exp: "順序は Z → … → Y → X。よって「ZはXより先」は確実。Xが最後とは限らない（他の走者の情報がない）。" },
    { q: "AはBより背が高く、CはAより背が高い。3人の中で最も背が高いのは誰か。", choices: ["A", "C", "B", "判断できない"], a: 1, exp: "C > A > B なので最も高いのはC。" },
    { q: "ある商品を定価の2割引で売ったところ、売価は1,440円だった。定価はいくらか。", choices: ["1,728円", "1,800円", "1,860円", "1,920円"], a: 1, exp: "売価 = 定価×0.8。定価 = 1440 ÷ 0.8 = 1800円。" },
    { q: "ツルとカメが合わせて10匹おり、足の数の合計は28本である。カメは何匹か。", choices: ["3匹", "4匹", "5匹", "6匹"], a: 1, exp: "全部ツルなら足20本。差28−20=8本を、カメ1匹あたりの差2本で割って 8÷2 = 4匹。" },
    { q: "コインを3回投げるとき、表がちょうど2回出る確率は。", choices: ["1/4", "3/8", "1/2", "5/8"], a: 1, exp: "全事象8通りのうち（表表裏・表裏表・裏表表）の3通り。3/8。" },
    { q: "赤玉3個、白玉2個が入った袋から同時に2個取り出すとき、2個とも赤である確率は。", choices: ["1/5", "3/10", "2/5", "1/2"], a: 1, exp: "3C2 ÷ 5C2 = 3/10。" },
    { q: "4人を一列に並べる方法は何通りか。", choices: ["12通り", "24通り", "16通り", "32通り"], a: 1, exp: "4! = 4×3×2×1 = 24通り。" },
    { q: "今年の売上は2,300万円で、これは昨年の115%にあたる。昨年の売上はいくらか。", choices: ["1,955万円", "2,000万円", "2,100万円", "2,645万円"], a: 1, exp: "2300 ÷ 1.15 = 2000万円。" },
    { q: "行きは時速60km、帰りは同じ道を時速40kmで往復した。往復の平均時速は。", choices: ["50km/h", "48km/h", "52km/h", "45km/h"], a: 1, exp: "距離をdとすると往復2d、時間は d/60 + d/40 = d/24。平均 = 2d ÷ (d/24) = 48km/h。単純平均50ではない点に注意。" },
    { q: "ある仕事をAは12日、Bは6日で終える。2人で一緒にやると何日かかるか。", choices: ["3日", "4日", "5日", "9日"], a: 1, exp: "1/12 + 1/6 = 3/12 = 1/4。よって4日。" },
    { q: "100人が試験を受け、英語の合格者は70人、数学の合格者は60人、両方とも不合格は10人だった。両方合格した人は何人か。", choices: ["30人", "40人", "50人", "60人"], a: 1, exp: "少なくとも一方合格 = 100−10 = 90人。両方合格 = 70+60−90 = 40人。" },
    { q: "数列 2, 5, 11, 23, □ の□に入る数は。", choices: ["45", "47", "46", "49"], a: 1, exp: "「×2＋1」の規則。23×2+1 = 47。" },
    { q: "数列 3, 4, 7, 11, 18, □ の□に入る数は。", choices: ["27", "29", "30", "25"], a: 1, exp: "前の2項の和が次の項（4+7=11、7+11=18）。11+18 = 29。" },
    { q: "仕入れ値600円の商品に定価900円をつけた。定価の何%引きで売ると利益がちょうど120円になるか。", choices: ["15%引き", "20%引き", "25%引き", "30%引き"], a: 1, exp: "売価 = 600+120 = 720円。720 ÷ 900 = 0.8 なので2割引 = 20%引き。" },
    { q: "5%の食塩水と10%の食塩水を混ぜて、8%の食塩水を300g作りたい。5%の食塩水は何g必要か。", choices: ["100g", "120g", "150g", "180g"], a: 1, exp: "5%をxgとすると 0.05x + 0.1(300−x) = 300×0.08 = 24。30 − 0.05x = 24 → x = 120g。" },
    { q: "長さ150mの列車が秒速25mで走っている。長さ600mのトンネルに完全に隠れている時間は何秒か。", choices: ["24秒", "18秒", "30秒", "12秒"], a: 1, exp: "完全に隠れている距離 = 600 − 150 = 450m。450 ÷ 25 = 18秒。" },
    { q: "母は36歳、子は8歳である。母の年齢が子の3倍になるのは何年後か。", choices: ["4年後", "6年後", "8年後", "10年後"], a: 1, exp: "36+x = 3(8+x) → 36+x = 24+3x → x = 6。6年後。" },
    { q: "7で割ると3余り、5で割っても3余る自然数のうち、最小のもの（3より大きい）は。", choices: ["33", "38", "43", "73"], a: 1, exp: "7と5の最小公倍数35の倍数に3を足した数。最小は 35+3 = 38。" },
    { q: "BはAより重く、CはDより軽く、DはAより軽い。4人の中で最も重いのは誰か。", choices: ["A", "B", "C", "D"], a: 1, exp: "B > A > D > C の順になるので最も重いのはB。" },
    { q: "くじ10本のうち当たりは2本ある。同時に2本引いたとき、2本とも当たりである確率は。", choices: ["1/25", "1/45", "1/20", "2/45"], a: 1, exp: "2C2 ÷ 10C2 = 1 ÷ 45 = 1/45。" },
  ],
  tama: [
    { q: "□ × 8 = 392　□に入る数は？", choices: ["46", "49", "52", "56"], a: 1, exp: "392 ÷ 8 = 49。" },
    { q: "645 ÷ □ = 15　□に入る数は？", choices: ["41", "43", "45", "47"], a: 1, exp: "645 ÷ 15 = 43。" },
    { q: "□ + 178 = 4 × 96　□に入る数は？", choices: ["196", "206", "216", "226"], a: 1, exp: "4×96 = 384。384 − 178 = 206。" },
    { q: "3/4 × □ = 27　□に入る数は？", choices: ["32", "36", "40", "45"], a: 1, exp: "27 ÷ (3/4) = 27 × 4/3 = 36。" },
    { q: "□ ÷ 0.25 = 88　□に入る数は？", choices: ["20", "22", "24", "26"], a: 1, exp: "88 × 0.25 = 22。" },
    { q: "56 + □ = 13 × 7　□に入る数は？", choices: ["33", "35", "37", "39"], a: 1, exp: "13×7 = 91。91 − 56 = 35。" },
    { q: "□ × 0.6 = 4.2　□に入る数は？", choices: ["6", "7", "8", "9"], a: 1, exp: "4.2 ÷ 0.6 = 7。" },
    { q: "(□ − 17) × 3 = 96　□に入る数は？", choices: ["45", "49", "51", "53"], a: 1, exp: "96 ÷ 3 = 32。32 + 17 = 49。" },
    { q: "【図表】A社の売上は2023年が1,200百万円、2024年が1,500百万円だった。増加率は何%か。", choices: ["20%", "25%", "30%", "33%"], a: 1, exp: "(1500−1200) ÷ 1200 = 0.25 → 25%。" },
    { q: "【図表】ある店の来客数は4月が2,400人、5月が3,000人だった。5月は4月に比べて何%増えたか。", choices: ["20%", "25%", "30%", "40%"], a: 1, exp: "(3000−2400) ÷ 2400 = 0.25 → 25%増。" },
    { q: "【図表】X国の輸出額は4兆円、輸入額は5兆円である。輸出額は輸入額の何%か。", choices: ["75%", "80%", "85%", "125%"], a: 1, exp: "4 ÷ 5 = 0.8 → 80%。" },
    { q: "【言語】「すべての社員はIDカードを持っている。田中さんはIDカードを持っていない。」このとき論理的に正しいのは？", choices: ["田中さんは社員かもしれない", "田中さんは社員ではない", "社員でない人はIDカードを持たない", "判断できない"], a: 1, exp: "対偶：IDカードを持たない者は社員ではない。よって田中さんは社員ではない。" },
    { q: "□ ÷ 12 = 27　□に入る数は？", choices: ["314", "324", "334", "344"], a: 1, exp: "27 × 12 = 324。" },
    { q: "0.4 × □ = 18　□に入る数は？", choices: ["40", "45", "50", "72"], a: 1, exp: "18 ÷ 0.4 = 45。" },
    { q: "□ − 256 = 19 × 8　□に入る数は？", choices: ["398", "408", "418", "428"], a: 1, exp: "19×8 = 152。152 + 256 = 408。" },
    { q: "2/5 × □ = 14　□に入る数は？", choices: ["30", "35", "40", "70"], a: 1, exp: "14 ÷ (2/5) = 14 × 5/2 = 35。" },
    { q: "□ × 15 = 600 − 75　□に入る数は？", choices: ["30", "35", "40", "45"], a: 1, exp: "600−75 = 525。525 ÷ 15 = 35。" },
    { q: "91 ÷ □ = 6.5　□に入る数は？", choices: ["12", "14", "16", "13"], a: 1, exp: "91 ÷ 6.5 = 14。" },
    { q: "□ + 3/8 = 1　□に入る数は？", choices: ["3/8", "5/8", "1/2", "1/8"], a: 1, exp: "1 − 3/8 = 5/8。" },
    { q: "(84 + □) ÷ 7 = 15　□に入る数は？", choices: ["19", "21", "23", "31"], a: 1, exp: "15×7 = 105。105 − 84 = 21。" },
    { q: "□ × 1.2 = 96　□に入る数は？", choices: ["75", "80", "84", "90"], a: 1, exp: "96 ÷ 1.2 = 80。" },
    { q: "7/2 ÷ □ = 14　□に入る数は？", choices: ["1/2", "1/4", "2", "4"], a: 1, exp: "□ = (7/2) ÷ 14 = 7/28 = 1/4。" },
    { q: "【図表】総売上8,000万円のうち、A部門の構成比は35%である。A部門の売上はいくらか。", choices: ["2,400万円", "2,800万円", "3,200万円", "3,500万円"], a: 1, exp: "8000 × 0.35 = 2800万円。" },
    { q: "【図表】今年の利益は前年比20%減の960万円だった。前年の利益はいくらか。", choices: ["1,152万円", "1,200万円", "1,160万円", "1,250万円"], a: 1, exp: "960 ÷ 0.8 = 1200万円。" },
    { q: "【図表】ある会社の年間売上は4億5,000万円、社員数は150人である。社員1人あたりの売上はいくらか。", choices: ["250万円", "300万円", "330万円", "450万円"], a: 1, exp: "45000万 ÷ 150 = 300万円。" },
    { q: "【図表】市場規模500億円の業界で、B社のシェアは12%である。B社の売上はいくらか。", choices: ["50億円", "60億円", "72億円", "84億円"], a: 1, exp: "500 × 0.12 = 60億円。" },
    { q: "【図表】4店舗の平均来客数は250人で、3店舗の来客数は220人・260人・280人だった。残り1店舗の来客数は。", choices: ["230人", "240人", "250人", "260人"], a: 1, exp: "4店舗合計 = 250×4 = 1000人。1000 − (220+260+280) = 240人。" },
    { q: "【言語】「雨が降れば試合は中止になる。試合は中止にならなかった。」このとき論理的に正しいのは？", choices: ["雨が降った", "雨は降らなかった", "試合は延期された", "判断できない"], a: 1, exp: "対偶：中止にならなかったなら雨は降っていない。" },
    { q: "【言語】「すべての会員は学生である。」この文から確実に言えるのは？", choices: ["すべての学生は会員である", "学生でない者は会員ではない", "会員でない者は学生ではない", "学生の一部は会員ではない"], a: 1, exp: "対偶「学生でない→会員でない」のみ確実。逆（学生→会員）は成り立つとは限らない。" },
    { q: "【言語】「すべての金属は電気を通す。銅は金属である。」このとき確実に言えるのは？", choices: ["電気を通すものは金属である", "銅は電気を通す", "金属以外は電気を通さない", "判断できない"], a: 1, exp: "三段論法。銅は金属 → 金属は電気を通す → 銅は電気を通す。" },
  ],
  spig: [
    { q: "【二語関係】「医者：聴診器」と同じ関係になる組はどれか。", choices: ["教師：生徒", "大工：のこぎり", "病院：薬", "音楽：ピアノ"], a: 1, exp: "「職業：その職業が使う道具」の関係。大工が使う道具はのこぎり。" },
    { q: "【二語関係】「スポーツ：野球」と同じ関係になる組はどれか。", choices: ["バット：野球", "楽器：ピアノ", "ピアノ：音楽", "サッカー：ゴール"], a: 1, exp: "「全体（カテゴリ）：その一種」の包含関係。ピアノは楽器の一種。" },
    { q: "【二語関係】「倹約：節約」と同じ関係になる組はどれか。", choices: ["需要：供給", "永遠：永久", "原因：結果", "拡大：縮小"], a: 1, exp: "同義語（似た意味）の関係。永遠と永久は同義。他は対義・対の関係。" },
    { q: "【二語関係】「需要：供給」と同じ関係になる組はどれか。", choices: ["価格：商品", "抽象：具体", "生産：工場", "売買：取引"], a: 1, exp: "対義語の関係。抽象⇔具体。" },
    { q: "【二語関係】「大豆：豆腐」と同じ関係になる組はどれか。", choices: ["パン：小麦", "小麦：パン", "豆腐：味噌汁", "米：田んぼ"], a: 1, exp: "「原料：製品」の関係。語順も同じでなければならない点に注意（パン：小麦は逆）。" },
    { q: "【二語関係】「教師：学校」と同じ関係になる組はどれか。", choices: ["患者：病院", "医師：病院", "学校：授業", "店員：商品"], a: 1, exp: "「職業：働く場所」の関係。患者は職業ではないので不適。" },
    { q: "【二語関係】「鉛筆：文房具」と同じ関係になる組はどれか。", choices: ["魚：まぐろ", "まぐろ：魚", "ノート：鉛筆", "文房具：事務"], a: 1, exp: "「一種：カテゴリ」の関係。まぐろは魚の一種。語順（具体→抽象）に注意。" },
    { q: "【二語関係】「ペン：書く」と同じ関係になる組はどれか。", choices: ["切る：はさみ", "はさみ：切る", "紙：ペン", "読む：本"], a: 1, exp: "「道具：用途」の関係。はさみは切るための道具。語順が逆の選択肢に注意。" },
    { q: "【語句の意味】「腐心する」の意味として正しいものはどれか。", choices: ["ひどく落ち込むこと", "あれこれ心を砕いて努力すること", "心が腐るほど退屈なこと", "相手を疑うこと"], a: 1, exp: "腐心＝目的の達成のために心を悩ませ、工夫・努力すること。" },
    { q: "【語句の意味】「割愛する」の意味として正しいものはどれか。", choices: ["不要なので捨てること", "惜しみながら省略すること", "半分に分けること", "特別に許可すること"], a: 1, exp: "割愛＝惜しいと思いながらも手放す・省略すること。「単に省く」ではなく「惜しみつつ」がポイント。" },
    { q: "【語句の意味】「姑息（こそく）」の本来の意味として正しいものはどれか。", choices: ["卑怯なこと", "一時しのぎであること", "古くさいこと", "ささいなこと"], a: 1, exp: "姑息＝その場しのぎ・一時の間に合わせ。「卑怯」は本来誤用。" },
    { q: "【語句の意味】「敷衍（ふえん）する」の意味として正しいものはどれか。", choices: ["短くまとめること", "意味を押し広げて詳しく説明すること", "話題を変えること", "繰り返し述べること"], a: 1, exp: "敷衍＝趣旨をおし広げ、わかりやすく詳しく説明すること。" },
    { q: "【語句の意味】「鳥瞰（ちょうかん）」の意味として正しいものはどれか。", choices: ["細部を注意深く観察すること", "高い視点から全体を見渡すこと", "遠くのものを予測すること", "鳥のように自由であること"], a: 1, exp: "鳥瞰＝鳥が空から見下ろすように、全体を広く見渡すこと。" },
    { q: "【語句の意味】「吟味（ぎんみ）する」の意味として正しいものはどれか。", choices: ["味わって食べること", "念入りに調べて選ぶこと", "声に出して読むこと", "厳しく批判すること"], a: 1, exp: "吟味＝物事を念入りに調べ、よいものを選ぶこと。" },
    { q: "【熟語の成り立ち】「日没」と同じ成り立ちの熟語はどれか。", choices: ["読書", "地震", "温暖", "明暗"], a: 1, exp: "日没＝「日が没する」で主語＋述語の関係。地震＝「地が震える」も同じ。読書は動詞＋目的語、温暖は類義、明暗は対義。" },
    { q: "【熟語の成り立ち】「読書」と同じ成り立ちの熟語はどれか。", choices: ["日没", "登山", "温暖", "高低"], a: 1, exp: "読書＝「書を読む」で動詞＋目的語の関係。登山＝「山に登る」も同じ構造。" },
    { q: "【熟語の成り立ち】「温暖」と同じ成り立ちの熟語はどれか。", choices: ["明暗", "豊富", "日没", "読書"], a: 1, exp: "温暖＝似た意味の漢字を重ねた熟語。豊富も「豊か＋富む」で類義の組み合わせ。" },
    { q: "【熟語の成り立ち】「明暗」と同じ成り立ちの熟語はどれか。", choices: ["温暖", "高低", "登山", "地震"], a: 1, exp: "明暗＝反対の意味の漢字を重ねた熟語。高低も「高い⇔低い」で対義の組み合わせ。" },
    { q: "【並べ替え】ア〜ウを意味が通るように並べたとき、正しい順序はどれか。\nア「しかし実際のデータは」 イ「景気は回復していると多くの人が感じている」 ウ「むしろ逆の傾向を示している」", choices: ["ア→イ→ウ", "イ→ア→ウ", "ウ→ア→イ", "イ→ウ→ア"], a: 1, exp: "まず一般的な認識（イ）を述べ、「しかし」（ア）で転換し、結論（ウ）につなげる。" },
    { q: "【並べ替え】ア〜ウを意味が通るように並べたとき、正しい順序はどれか。\nア「その結果、作業時間が大幅に短縮された」 イ「新しいシステムを導入した」 ウ「さらに、ミスの件数も減少した」", choices: ["ア→イ→ウ", "イ→ア→ウ", "ウ→イ→ア", "イ→ウ→ア"], a: 1, exp: "原因（イ）→「その結果」（ア）→「さらに」追加の効果（ウ）の順。接続詞が並び順のヒント。" },
    { q: "【並べ替え】ア〜ウを意味が通るように並べたとき、正しい順序はどれか。\nア「例えば、通勤時間の削減や育児との両立が挙げられる」 イ「ただし、コミュニケーション不足という課題も残る」 ウ「在宅勤務には多くの利点がある」", choices: ["ア→ウ→イ", "ウ→ア→イ", "イ→ウ→ア", "ウ→イ→ア"], a: 1, exp: "主張（ウ）→「例えば」具体例（ア）→「ただし」留保（イ）。論説文の典型的な流れ。" },
    { q: "【空欄補充】「実験は失敗に終わった。（　　）、得られたデータは次の研究に大いに役立った。」", choices: ["つまり", "しかし", "なぜなら", "したがって"], a: 1, exp: "前後が逆の内容（失敗⇔役立った）なので逆接の「しかし」。" },
    { q: "【空欄補充】「彼は高熱を出している。（　　）、今日の会議は欠席するそうだ。」", choices: ["ところが", "したがって", "あるいは", "つまり"], a: 1, exp: "前が原因、後ろが結果なので順接の「したがって」。" },
    { q: "【空欄補充】「この製品は価格が手頃だ。（　　）、品質も非常に高い。」", choices: ["しかし", "しかも", "なぜなら", "要するに"], a: 1, exp: "良い点に良い点を付け加えているので添加の「しかも」。" },
  ],
  eng: [
    { q: "The meeting has been ___ until next week.", choices: ["postpone", "postponed", "postponing", "to postpone"], a: 1, exp: "受動態の現在完了 has been + 過去分詞。「会議は来週まで延期された」。" },
    { q: "Ms. Sato is responsible ___ managing the department budget.", choices: ["to", "for", "of", "with"], a: 1, exp: "be responsible for 〜「〜に責任がある」は定型表現。" },
    { q: "___ the heavy rain, the outdoor event was held as scheduled.", choices: ["Although", "Despite", "Because", "However"], a: 1, exp: "後ろが名詞句なので前置詞 Despite。Although は節（S+V）が続く。" },
    { q: "All reports must be submitted ___ Friday at 5 p.m.", choices: ["until", "by", "in", "at"], a: 1, exp: "期限を表す「〜までに」は by。until は継続「〜までずっと」。" },
    { q: "Employees ___ wish to attend the seminar should register online.", choices: ["which", "who", "whose", "whom"], a: 1, exp: "先行詞が人(Employees)で主格なので who。" },
    { q: "The new printer is much faster ___ the old model.", choices: ["as", "than", "to", "from"], a: 1, exp: "比較級 faster には than を用いる。" },
    { q: "We look forward to ___ from you soon.", choices: ["hear", "hearing", "heard", "be heard"], a: 1, exp: "look forward to の to は前置詞なので動名詞 hearing が続く。" },
    { q: "The company achieved a significant ___ in sales last quarter.", choices: ["increasing", "increase", "increasingly", "increased"], a: 1, exp: "冠詞 a + 形容詞 significant の後ろは名詞 increase。" },
    { q: "Neither the manager ___ the staff members were informed of the change.", choices: ["or", "nor", "and", "but"], a: 1, exp: "neither A nor B「AもBも〜ない」の相関表現。" },
    { q: "The documents were sent ___ to the client without review.", choices: ["direct", "directly", "direction", "directed"], a: 1, exp: "動詞 were sent を修飾するのは副詞 directly。" },
    { q: "If I ___ about the schedule change, I would have attended the meeting.", choices: ["knew", "had known", "have known", "know"], a: 1, exp: "仮定法過去完了：If + had 過去分詞, would have 過去分詞。" },
    { q: "The hotel is conveniently ___ near the central station.", choices: ["locating", "located", "location", "locate"], a: 1, exp: "be located「位置している」。建物は「位置される」側なので過去分詞。" },
    { q: "The CEO will announce the merger ___ the press conference tomorrow.", choices: ["on", "at", "to", "among"], a: 1, exp: "at the press conference「記者会見で」。イベントの場には at。" },
    { q: "___ of the applicants has submitted the required documents.", choices: ["All", "Each", "Most", "Both"], a: 1, exp: "動詞が has（単数）なので、単数扱いの Each。All / Most / Both は複数扱い。" },
    { q: "Sales figures have improved ___ since the new campaign started.", choices: ["considerable", "considerably", "consideration", "consider"], a: 1, exp: "動詞 have improved を修飾するのは副詞 considerably。" },
    { q: "The contract remains valid ___ the end of next year.", choices: ["by", "until", "since", "from"], a: 1, exp: "「〜までずっと（継続）」は until。by は期限「〜までに」。" },
    { q: "The seminar was ___ informative that many attendees stayed to ask questions.", choices: ["such", "so", "too", "very"], a: 1, exp: "so + 形容詞 + that 構文「とても〜なので…」。" },
    { q: "Mr. Tanaka asked his assistant ___ the meeting room for Friday.", choices: ["reserve", "to reserve", "reserving", "reserved"], a: 1, exp: "ask + 人 + to 不定詞「人に〜するよう頼む」。" },
    { q: "The factory has been in operation ___ 1985.", choices: ["for", "since", "from", "in"], a: 1, exp: "現在完了 + 起点（年号）は since。for は期間（for 40 years）。" },
    { q: "The two companies agreed to work ___ on the joint project.", choices: ["close", "closely", "closeness", "closer"], a: 1, exp: "動詞 work を修飾する副詞 closely「緊密に」。" },
    { q: "Ms. Lee was promoted ___ her outstanding performance.", choices: ["because", "because of", "due", "owing"], a: 1, exp: "後ろが名詞句なので because of。because は節（S+V）が続く。" },
    { q: "The instructions were ___ enough for everyone to follow.", choices: ["clearly", "clear", "clarity", "clarify"], a: 1, exp: "be動詞の補語なので形容詞 clear。「指示は十分明確だった」。" },
    { q: "Applicants must have at least three years of ___ experience.", choices: ["relevance", "relevant", "relevantly", "relate"], a: 1, exp: "名詞 experience を修飾する形容詞 relevant「関連する」。" },
    { q: "The shipment will arrive ___ than originally expected.", choices: ["late", "later", "latest", "lately"], a: 1, exp: "than があるので比較級 later。" },
    { q: "Our team is committed to ___ customer satisfaction.", choices: ["improve", "improving", "improved", "be improved"], a: 1, exp: "be committed to の to は前置詞なので動名詞 improving。" },
    { q: "___ the new policy takes effect, employees must update their passwords monthly.", choices: ["During", "Once", "Despite", "About"], a: 1, exp: "Once + S + V「いったん〜すると」。後ろに節が続くのは接続詞 Once のみ。" },
    { q: "The annual report contains detailed ___ about the company's finances.", choices: ["inform", "information", "informative", "informed"], a: 1, exp: "形容詞 detailed の後ろは名詞 information（不可算名詞）。" },
    { q: "Visitors are required to wear ID badges ___ all times.", choices: ["in", "at", "on", "for"], a: 1, exp: "at all times「常に」は定型表現。" },
    { q: "The proposal was rejected ___ it exceeded the approved budget.", choices: ["despite", "because", "due to", "instead of"], a: 1, exp: "後ろが節（S+V）なので接続詞 because。despite / due to は名詞句が続く。" },
    { q: "Please make sure ___ the door when you leave the office.", choices: ["lock", "to lock", "locking", "locked"], a: 1, exp: "make sure to do「必ず〜する」。" },
  ],
};

const CATS = {
  spi: { label: "SPI 非言語", sub: "損益算・確率・推論など", time: 60, color: "#1B2A4A" },
  spig: { label: "SPI 言語", sub: "二語関係・語句の意味・並べ替え", time: 40, color: "#8C5A14" },
  tama: { label: "玉手箱", sub: "四則逆算・図表読取・言語", time: 35, color: "#155E63" },
  eng: { label: "英語", sub: "TOEIC形式 文法・語彙", time: 45, color: "#6B3FA0" },
};

const MOCK_TIME = 15 * 60; // 15分
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

// 選択肢の順番をシャッフルし、正解インデックスを追従させる
function prepQuestion(item, cat) {
  const order = shuffle([0, 1, 2, 3]);
  return {
    ...item,
    cat,
    choices: order.map((i) => item.choices[i]),
    a: order.indexOf(item.a),
  };
}

// ---------------- ○×マーク (signature) ----------------
function MaruBatsu({ correct }) {
  return (
    <svg viewBox="0 0 100 100" className="mb-mark" aria-hidden="true">
      {correct ? (
        <circle cx="50" cy="50" r="36" fill="none" stroke="#C73E3A" strokeWidth="9" strokeLinecap="round" className="draw-maru" />
      ) : (
        <>
          <line x1="22" y1="22" x2="78" y2="78" stroke="#C73E3A" strokeWidth="9" strokeLinecap="round" className="draw-batsu1" />
          <line x1="78" y1="22" x2="22" y2="78" stroke="#C73E3A" strokeWidth="9" strokeLinecap="round" className="draw-batsu2" />
        </>
      )}
    </svg>
  );
}

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ---------------- 本体 ----------------
export default function App() {
  const [screen, setScreen] = useState("home"); // home | quiz | result
  const [mode, setMode] = useState("practice"); // practice | mock
  const [cat, setCat] = useState(null);
  const [qs, setQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState([]); // {pick, correct, timeout}
  const [picked, setPicked] = useState(null); // practice中の選択
  const [timeLeft, setTimeLeft] = useState(0);
  const [history, setHistory] = useState([]);
  const timerRef = useRef(null);
  const answersRef = useRef(answers);
  answersRef.current = answers;

  const stopTimer = () => { if (timerRef.current) clearInterval(timerRef.current); timerRef.current = null; };

  const finish = useCallback((finalAnswers, theQs, theMode, theCat) => {
    stopTimer();
    const score = finalAnswers.filter((a) => a && a.correct).length;
    setHistory((h) => [
      { date: new Date(), mode: theMode, cat: theCat, score, total: theQs.length },
      ...h,
    ].slice(0, 10));
    setScreen("result");
  }, []);

  // ----- 開始 -----
  const startPractice = (c) => {
    const items = shuffle(QUESTIONS[c]).slice(0, 10).map((it) => prepQuestion(it, c));
    setCat(c); setMode("practice"); setQs(items); setIdx(0);
    setAnswers(Array(items.length).fill(null)); setPicked(null);
    setScreen("quiz");
  };
  const startMock = () => {
    const items = [
      ...shuffle(QUESTIONS.spi).slice(0, 4).map((it) => prepQuestion(it, "spi")),
      ...shuffle(QUESTIONS.spig).slice(0, 4).map((it) => prepQuestion(it, "spig")),
      ...shuffle(QUESTIONS.tama).slice(0, 4).map((it) => prepQuestion(it, "tama")),
      ...shuffle(QUESTIONS.eng).slice(0, 4).map((it) => prepQuestion(it, "eng")),
    ];
    setCat(null); setMode("mock"); setQs(items); setIdx(0);
    setAnswers(Array(items.length).fill(null)); setPicked(null);
    setTimeLeft(MOCK_TIME);
    setScreen("quiz");
  };

  // ----- タイマー -----
  useEffect(() => {
    if (screen !== "quiz") { stopTimer(); return; }
    if (mode === "mock") {
      stopTimer();
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) { finish(answersRef.current, qs, mode, cat); return 0; }
          return t - 1;
        });
      }, 1000);
      return stopTimer;
    }
    // practice: 1問ごとのカウントダウン
    if (picked === null) {
      setTimeLeft(CATS[qs[idx]?.cat]?.time ?? 60);
      stopTimer();
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            stopTimer();
            // 時間切れ → 不正解扱い
            setPicked(-1);
            setAnswers((prev) => { const n = [...prev]; n[idx] = { pick: -1, correct: false, timeout: true }; return n; });
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return stopTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen, mode, idx, picked === null]);

  // ----- 回答 -----
  const answer = (i) => {
    if (mode === "practice") {
      if (picked !== null) return;
      stopTimer();
      const ok = i === qs[idx].a;
      setPicked(i);
      setAnswers((prev) => { const n = [...prev]; n[idx] = { pick: i, correct: ok, timeout: false }; return n; });
    } else {
      const ok = i === qs[idx].a;
      const next = [...answers];
      next[idx] = { pick: i, correct: ok, timeout: false };
      setAnswers(next);
      if (idx + 1 < qs.length) setIdx(idx + 1);
      else finish(next, qs, mode, cat);
    }
  };
  const nextQ = () => {
    if (idx + 1 < qs.length) { setIdx(idx + 1); setPicked(null); }
    else finish(answers, qs, mode, cat);
  };

  const score = answers.filter((a) => a && a.correct).length;
  const rate = qs.length ? Math.round((score / qs.length) * 100) : 0;

  // ---------------- 画面 ----------------
  return (
    <div className="app">
      <style>{css}</style>

      {screen === "home" && (
        <div className="wrap">
          <header className="hero">
            <p className="eyebrow">就活Webテスト対策</p>
            <h1>テスト<span className="accent">道場</span></h1>
            <p className="lede">SPI・玉手箱・英語を本番形式で。1問ごとに制限時間つき。</p>
          </header>

          <div className="cards">
            {Object.entries(CATS).map(([key, c]) => (
              <button key={key} className="cat-card" style={{ "--c": c.color }} onClick={() => startPractice(key)}>
                <div className="cat-name">{c.label}</div>
                <div className="cat-sub">{c.sub}</div>
                <div className="cat-meta">全{QUESTIONS[key].length}問から10問出題 ／ 1問 {c.time}秒</div>
              </button>
            ))}
          </div>

          <button className="mock-btn" onClick={startMock}>
            <span className="mock-title">模試モード</span>
            <span className="mock-sub">4科目ミックス 16問 ／ 制限時間 15:00 ／ 解説は最後にまとめて</span>
          </button>

          {history.length > 0 && (
            <section className="history">
              <h2>成績記録<span className="note">（このセッション中のみ保存）</span></h2>
              {history.map((h, i) => (
                <div key={i} className="hist-row">
                  <span className="hist-tag">{h.mode === "mock" ? "模試" : CATS[h.cat].label}</span>
                  <span className="hist-score">{h.score} / {h.total}</span>
                  <span className="hist-time">{h.date.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit" })}</span>
                </div>
              ))}
            </section>
          )}
        </div>
      )}

      {screen === "quiz" && qs[idx] && (
        <div className="wrap">
          <div className="quiz-head">
            <button className="back" onClick={() => { stopTimer(); setScreen("home"); }}>← 中断</button>
            <div className="progress">Q {idx + 1} / {qs.length}</div>
            <div className={"timer" + (timeLeft <= 10 ? " danger" : "")}>{fmt(timeLeft)}</div>
          </div>
          <div className="bar"><div className="bar-fill" style={{ width: `${((idx + (picked !== null ? 1 : 0)) / qs.length) * 100}%` }} /></div>

          <div className="q-card">
            <div className="q-tag" style={{ "--c": CATS[qs[idx].cat].color }}>{CATS[qs[idx].cat].label}</div>
            <p className="q-text">{qs[idx].q}</p>

            {picked !== null && mode === "practice" && (
              <div className="mark-wrap"><MaruBatsu correct={answers[idx]?.correct} /></div>
            )}

            <div className="choices">
              {qs[idx].choices.map((c, i) => {
                let cls = "choice";
                if (mode === "practice" && picked !== null) {
                  if (i === qs[idx].a) cls += " is-answer";
                  else if (i === picked) cls += " is-wrong";
                  else cls += " is-dim";
                }
                return (
                  <button key={i} className={cls} disabled={mode === "practice" && picked !== null} onClick={() => answer(i)}>
                    <span className="ch-key">{["ア", "イ", "ウ", "エ"][i]}</span>{c}
                  </button>
                );
              })}
            </div>

            {mode === "practice" && picked !== null && (
              <div className="exp">
                <div className="exp-head">{answers[idx]?.timeout ? "時間切れ" : answers[idx]?.correct ? "正解！" : "不正解"}　<span className="exp-label">解説</span></div>
                <p>{qs[idx].exp}</p>
                <button className="next-btn" onClick={nextQ}>{idx + 1 < qs.length ? "次の問題 →" : "結果を見る"}</button>
              </div>
            )}
          </div>
        </div>
      )}

      {screen === "result" && (
        <div className="wrap">
          <div className="result-top">
            <div className="stamp" data-pass={rate >= 70}>{rate >= 70 ? "合格圏" : "要復習"}</div>
            <div className="result-score"><span className="big">{score}</span><span className="of">/ {qs.length}</span></div>
            <p className="result-rate">正答率 {rate}%</p>
          </div>

          <h2 className="review-h">解説をまとめて確認</h2>
          <div className="review">
            {qs.map((q, i) => (
              <details key={i} className="rev-item" data-ok={answers[i]?.correct ? "1" : "0"}>
                <summary>
                  <span className="rev-mark">{answers[i]?.correct ? "○" : "×"}</span>
                  <span className="rev-q">Q{i + 1}. {q.q}</span>
                </summary>
                <div className="rev-body">
                  <p><strong>正解：</strong>{q.choices[q.a]}</p>
                  {answers[i] && !answers[i].correct && (
                    <p><strong>あなたの回答：</strong>{answers[i].timeout || answers[i].pick === -1 || answers[i].pick == null ? "（時間切れ／未回答）" : q.choices[answers[i].pick]}</p>
                  )}
                  <p>{q.exp}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="result-actions">
            <button className="retry" onClick={() => (mode === "mock" ? startMock() : startPractice(cat))}>もう一度</button>
            <button className="home-btn" onClick={() => setScreen("home")}>ホームへ</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------- スタイル ----------------
const css = `
:root{
  --ink:#1B2A4A; --paper:#F7F8FA; --line:#D9DDE4; --shu:#C73E3A; --muted:#6A7385;
}
*{box-sizing:border-box;margin:0}
.app{min-height:100vh;background:var(--paper);color:var(--ink);
  font-family:"Hiragino Kaku Gothic ProN","Yu Gothic","Noto Sans JP",sans-serif;}
.wrap{max-width:560px;margin:0 auto;padding:20px 16px 48px}

/* ---- home ---- */
.hero{padding:28px 4px 20px}
.eyebrow{font-size:12px;letter-spacing:.25em;color:var(--muted);margin-bottom:6px}
h1{font-size:44px;font-weight:800;letter-spacing:.04em;line-height:1.1}
.accent{color:var(--shu)}
.lede{margin-top:10px;color:var(--muted);font-size:14px;line-height:1.7}
.cards{display:grid;gap:10px;margin-top:8px}
.cat-card{display:block;text-align:left;background:#fff;border:1px solid var(--line);
  border-left:5px solid var(--c);border-radius:12px;padding:16px 18px;cursor:pointer;
  transition:transform .12s, box-shadow .12s}
.cat-card:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(27,42,74,.10)}
.cat-name{font-size:18px;font-weight:700}
.cat-sub{font-size:13px;color:var(--muted);margin-top:2px}
.cat-meta{font-size:12px;color:var(--c);margin-top:8px;font-weight:600;font-variant-numeric:tabular-nums}
.mock-btn{width:100%;margin-top:14px;background:var(--ink);color:#fff;border:none;border-radius:12px;
  padding:18px;text-align:left;cursor:pointer;transition:opacity .12s}
.mock-btn:hover{opacity:.92}
.mock-title{display:block;font-size:18px;font-weight:800;letter-spacing:.06em}
.mock-sub{display:block;font-size:12px;opacity:.75;margin-top:5px;font-variant-numeric:tabular-nums}
.history{margin-top:28px}
.history h2{font-size:15px;font-weight:700}
.note{font-size:11px;color:var(--muted);font-weight:400;margin-left:6px}
.hist-row{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid var(--line);
  border-radius:10px;padding:10px 14px;margin-top:8px;font-size:13px}
.hist-tag{font-weight:700}
.hist-score{margin-left:auto;font-variant-numeric:tabular-nums;font-weight:700;color:var(--shu)}
.hist-time{color:var(--muted);font-variant-numeric:tabular-nums}

/* ---- quiz ---- */
.quiz-head{display:flex;align-items:center;gap:12px;padding-top:6px}
.back{background:none;border:none;color:var(--muted);font-size:13px;cursor:pointer;padding:6px 0}
.progress{margin-left:auto;font-size:13px;color:var(--muted);font-variant-numeric:tabular-nums}
.timer{font-family:"SFMono-Regular",Menlo,Consolas,monospace;font-size:20px;font-weight:700;
  background:#fff;border:1px solid var(--line);border-radius:8px;padding:4px 12px;font-variant-numeric:tabular-nums}
.timer.danger{color:#fff;background:var(--shu);border-color:var(--shu);animation:pulse 1s infinite}
@keyframes pulse{50%{opacity:.65}}
.bar{height:4px;background:var(--line);border-radius:2px;margin:12px 0 18px;overflow:hidden}
.bar-fill{height:100%;background:var(--shu);transition:width .25s}
.q-card{position:relative;background:#fff;border:1px solid var(--line);border-radius:14px;padding:22px 20px}
.q-tag{display:inline-block;font-size:11px;font-weight:700;color:#fff;background:var(--c);
  border-radius:4px;padding:3px 9px;letter-spacing:.08em;margin-bottom:12px}
.q-text{font-size:17px;line-height:1.8;font-weight:600;white-space:pre-wrap}
.choices{display:grid;gap:9px;margin-top:18px}
.choice{display:flex;align-items:center;gap:12px;text-align:left;background:#fff;border:1.5px solid var(--line);
  border-radius:10px;padding:13px 14px;font-size:15px;cursor:pointer;transition:border-color .12s,background .12s;color:var(--ink)}
.choice:hover:not(:disabled){border-color:var(--ink)}
.ch-key{flex:none;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--line);
  display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--muted)}
.choice.is-answer{border-color:var(--shu);background:#FCF1F0}
.choice.is-answer .ch-key{border-color:var(--shu);color:var(--shu)}
.choice.is-wrong{border-color:var(--muted);background:#F1F2F5;text-decoration:line-through}
.choice.is-dim{opacity:.45}
.choice:disabled{cursor:default}

/* ○× signature mark */
.mark-wrap{position:absolute;top:8px;right:10px;width:84px;height:84px;pointer-events:none}
.mb-mark{width:100%;height:100%;opacity:.9}
.draw-maru{stroke-dasharray:227;stroke-dashoffset:227;animation:draw .45s ease-out forwards}
.draw-batsu1{stroke-dasharray:80;stroke-dashoffset:80;animation:draw .25s ease-out forwards}
.draw-batsu2{stroke-dasharray:80;stroke-dashoffset:80;animation:draw .25s ease-out .2s forwards}
@keyframes draw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion: reduce){
  .draw-maru,.draw-batsu1,.draw-batsu2{animation:none;stroke-dashoffset:0}
  .timer.danger{animation:none}
}

.exp{margin-top:18px;border-top:1px dashed var(--line);padding-top:14px}
.exp-head{font-weight:800;color:var(--shu);font-size:15px;margin-bottom:6px}
.exp-label{font-size:12px;color:var(--muted);font-weight:600}
.exp p{font-size:14px;line-height:1.8}
.next-btn{margin-top:14px;width:100%;background:var(--ink);color:#fff;border:none;border-radius:10px;
  padding:13px;font-size:15px;font-weight:700;cursor:pointer}
.next-btn:hover{opacity:.92}

/* ---- result ---- */
.result-top{text-align:center;padding:34px 0 10px;position:relative}
.stamp{display:inline-block;border:3px solid var(--shu);color:var(--shu);border-radius:8px;
  padding:6px 16px;font-size:18px;font-weight:800;letter-spacing:.2em;transform:rotate(-7deg);
  margin-bottom:14px;opacity:.9}
.stamp[data-pass="false"]{border-color:var(--muted);color:var(--muted)}
.result-score .big{font-size:64px;font-weight:800;font-variant-numeric:tabular-nums}
.result-score .of{font-size:22px;color:var(--muted);margin-left:6px}
.result-rate{color:var(--muted);font-size:14px;margin-top:4px}
.review-h{font-size:15px;font-weight:700;margin:22px 0 10px}
.rev-item{background:#fff;border:1px solid var(--line);border-radius:10px;margin-bottom:8px;overflow:hidden}
.rev-item summary{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;cursor:pointer;list-style:none;font-size:14px;line-height:1.6}
.rev-item summary::-webkit-details-marker{display:none}
.rev-mark{flex:none;font-weight:800;font-size:16px;color:var(--shu)}
.rev-item[data-ok="0"] .rev-mark{color:var(--muted)}
.rev-body{padding:0 14px 14px 38px;font-size:13.5px;line-height:1.8;color:#333}
.rev-body p{margin-top:6px}
.result-actions{display:flex;gap:10px;margin-top:22px}
.retry,.home-btn{flex:1;border-radius:10px;padding:14px;font-size:15px;font-weight:700;cursor:pointer}
.retry{background:var(--shu);color:#fff;border:none}
.home-btn{background:#fff;color:var(--ink);border:1.5px solid var(--line)}
button:focus-visible{outline:3px solid #8FB3FF;outline-offset:2px}
`;

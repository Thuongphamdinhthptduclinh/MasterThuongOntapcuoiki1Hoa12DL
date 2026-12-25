const EXAMS = [
  {
    "id": "ma-de-101",
    "title": "MÃ ĐỀ 101",
    "subtitle": "12 câu TN • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Chất nào sau đây thuộc loại ester?",
        "options": [
          "HCOOH.",
          "CH<sub>3</sub>CHO.",
          "CH<sub>3</sub>OH.",
          "CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>."
        ],
        "answer": 3,
        "explain": "CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> (ethyl acetate) là ester."
      },
      {
        "q": "Tripalmitin có công thức là",
        "options": [
          "(C<sub>15</sub>H<sub>29</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.",
          "(C<sub>17</sub>H<sub>33</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.",
          "(C<sub>15</sub>H<sub>31</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.",
          "(C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>."
        ],
        "answer": 2,
        "explain": "Tripalmitin tạo từ palmitic acid (C<sub>15</sub>H<sub>31</sub>COOH)."
      },
      {
        "q": "Cellulose có cấu tạo mạch không phân nhánh, mỗi gốc C<sub>6</sub>H<sub>10</sub>O<sub>5</sub> có 3 nhóm –OH, nên có thể viết công thức của cellulose là",
        "options": [
          "[C<sub>6</sub>H<sub>5</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub>.",
          "[C<sub>6</sub>H<sub>8</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub>.",
          "[C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub>.",
          "[C<sub>6</sub>H<sub>7</sub>O<sub>3</sub>(OH)<sub>3</sub>]<sub>n</sub>."
        ],
        "answer": 2,
        "explain": "Tách 3 nhóm –OH khỏi C<sub>6</sub>H<sub>10</sub>O<sub>5</sub> còn C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>."
      },
      {
        "q": "Ở nhiệt độ thường, nhỏ vài giọt dung dịch iodine vào hồ tinh bột thấy xuất hiện màu",
        "options": [
          "vàng.",
          "nâu đỏ.",
          "xanh tím.",
          "hồng."
        ],
        "answer": 2,
        "explain": "Phản ứng đặc trưng nhận biết tinh bột."
      },
      {
        "q": "Amino acid là hợp chất hữu cơ trong phân tử",
        "options": [
          "chứa nhóm carboxyl và nhóm amino.",
          "chỉ chứa nhóm amino.",
          "chỉ chứa nhóm carboxyl.",
          "chỉ chứa nitrogen hoặc carbon."
        ],
        "answer": 0,
        "explain": "Amino acid chứa đồng thời nhóm –NH<sub>2</sub> và –COOH."
      },
      {
        "q": "Monomer được dùng để điều chế polyethylene là",
        "options": [
          "CH<sub>2</sub>=CH–CH<sub>3</sub>.",
          "CH<sub>2</sub>=CH<sub>2</sub>.",
          "CH≡CH.",
          "CH<sub>2</sub>=CH–CH=CH<sub>2</sub>."
        ],
        "answer": 1,
        "explain": "Trùng hợp ethylene (CH<sub>2</sub>=CH<sub>2</sub>) tạo PE."
      },
      {
        "q": "Ester Q có công thức là CH<sub>3</sub>CH<sub>2</sub>COOCH<sub>3</sub>. Tên gọi của Q và nhiệt độ sôi của Q so với butanoic acid là",
        "options": [
          "Ethyl acetate; thấp hơn.",
          "Methyl propionate; cao hơn.",
          "Ethyl acetate; cao hơn.",
          "Methyl propionate; thấp hơn."
        ],
        "answer": 3,
        "explain": "Q không có liên kết hydrogen nên nhiệt độ sôi thấp hơn acid cùng phân tử khối."
      },
      {
        "q": "Bước 1: 20 mL nước + 5 mL dầu ăn, khuấy đều. Bước 2: Để yên, quan sát. Phát biểu nào sau đây không đúng?",
        "options": [
          "Chứng minh dầu ăn không tan trong nước.",
          "Chứng minh dầu ăn nhẹ hơn nước.",
          "Nước là dung môi không phân cực nên không hoà tan dầu ăn.",
          "Có thể tách riêng bằng phương pháp chiết."
        ],
        "answer": 2,
        "explain": "Nước là dung môi PHÂN CỰC."
      },
      {
        "q": "Thuỷ phân saccharose thu được X (đường nho) và Y. Phát biểu nào sau đây đúng?",
        "options": [
          "Y không tan trong nước.",
          "X không có phản ứng tráng bạc.",
          "Y có phân tử khối bằng 342.",
          "X có tính chất của alcohol đa chức."
        ],
        "answer": 3,
        "explain": "X là glucose, có nhiều nhóm –OH kề nhau."
      },
      {
        "q": "Nước ép táo xanh chuyển xanh tím với iodine; táo chín phản ứng thuốc thử Tollens. Phát biểu không đúng là",
        "options": [
          "Táo xanh chứa tinh bột.",
          "Táo chín chứa nhiều maltose nên tham gia phản ứng với thuốc thử Tollens.",
          "Táo chín phản ứng Cu(OH)<sub>2</sub> đun nóng cho kết tủa đỏ gạch.",
          "Táo chín làm mất màu dung dịch bromine."
        ],
        "answer": 1,
        "explain": "Táo chín chứa nhiều glucose/fructose, không phải maltose."
      },
      {
        "q": "Để khử mùi tanh của cá (trimethylamine) trước khi nấu, có thể dùng",
        "options": [
          "Giấm ăn.",
          "Soda (Na<sub>2</sub>CO<sub>3</sub>).",
          "Nước vôi trong.",
          "Xút (NaOH)."
        ],
        "answer": 0,
        "explain": "Giấm ăn (CH<sub>3</sub>COOH) trung hoà tính base của amine."
      },
      {
        "q": "Số phát biểu đúng: (1) Cu(OH)<sub>2</sub> tan trong glycerol; (2) C<sub>2</sub>H<sub>4</sub> làm mất màu nước bromine; (3) Ở pH &gt; 10, valine di chuyển về cực dương (+); (4) Glycine tác dụng với NaOH.",
        "options": [
          "1.",
          "2.",
          "3.",
          "4."
        ],
        "answer": 3,
        "explain": "Cả 4 phát biểu đều đúng."
      }
    ],
    "part2": [
      {
        "q": "Thí nghiệm xà phòng hoá chất béo: (1) 1 g dầu dừa + 2–2,5 mL NaOH 40%; (2) Đun nhẹ 8–10 phút, thêm nước cất; (3) Để nguội; (4) Thêm 4–5 mL NaCl bão hoà nóng.",
        "items": [
          {
            "text": "Ở bước 2, nếu không thêm nước cất, hỗn hợp cạn khô thì phản ứng thuỷ phân không xảy ra.",
            "answer": true
          },
          {
            "text": "Thêm dung dịch NaCl bão hoà ở bước 4 giúp xà phòng nổi lên trên mặt, dễ tách.",
            "answer": true
          },
          {
            "text": "Sau bước 3, để nguội thấy phía trên có lớp chất lỏng màu trắng đục.",
            "answer": false
          },
          {
            "text": "Ở bước 1, có thể thay thế dầu dừa bằng mỡ động vật.",
            "answer": true
          }
        ],
        "explain": "Sau bước 4 mới tách lớp xà phòng rõ rệt nổi lên trên."
      },
      {
        "q": "3 thí nghiệm minh hoạ tính base của amine: TN1 (CH<sub>3</sub>NH<sub>2</sub> + quỳ tím); TN2 (CH<sub>3</sub>NH<sub>2</sub> + phenolphthalein rồi thêm HCl); TN3 (FeCl<sub>3</sub> + CH<sub>3</sub>NH<sub>2</sub>).",
        "items": [
          {
            "text": "TN1 thấy quỳ tím chuyển sang màu xanh.",
            "answer": true
          },
          {
            "text": "TN2 thấy dung dịch từ không màu chuyển sang màu hồng.",
            "answer": false
          },
          {
            "text": "TN3 thấy xuất hiện kết tủa nâu đỏ.",
            "answer": true
          },
          {
            "text": "Nếu thay CH<sub>3</sub>NH<sub>2</sub> bằng C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> (aniline) thì hiện tượng cả 3 TN không đổi.",
            "answer": false
          }
        ],
        "explain": "TN2 ban đầu có màu hồng, khi thêm HCl sẽ mất màu hồng. Aniline có tính base rất yếu."
      }
    ],
    "part3": [
      {
        "q": "Số đồng phân amine ứng với công thức phân tử C<sub>3</sub>H<sub>9</sub>N là bao nhiêu?",
        "answers": [
          "4"
        ],
        "explain": "2 bậc một, 1 bậc hai, 1 bậc ba."
      },
      {
        "q": "Trong dãy: glucose, fructose, saccharose, tinh bột, cellulose, benzyl acetate, glycerol, có bao nhiêu chất bị thuỷ phân trong môi trường acid?",
        "answers": [
          "4"
        ],
        "explain": "saccharose, tinh bột, cellulose, benzyl acetate."
      },
      {
        "q": "Sản xuất 15,4 triệu miếng cao dán (105 mg methyl salicylate/miếng, H = 70%). Cần tối thiểu bao nhiêu tấn salicylic acid? (Làm tròn đến hàng phần trăm)",
        "answers": [
          "2.10",
          "2,10",
          "2.1",
          "2,1"
        ],
        "explain": "m(MS) = 1,617 tấn → m(SA) = (1,617 × 138) / (152 × 0,7) ≈ 2,10 tấn."
      },
      {
        "q": "Ăn 150 g thịt gà (25 g protein/100 g), 200 g cá hồi (22 g/100 g), 50 g phô mai (7 g/100 g). Tổng lượng protein (gam) là?",
        "answers": [
          "85"
        ],
        "explain": "37,5 + 44 + 3,5 = 85 g."
      }
    ],
    "part4": [
      {
        "q": "Viết CTCT và gọi tên các đồng phân ester có CTPT C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>.",
        "solution": "1) HCOOCH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> (propyl formate)\n2) HCOOCH(CH<sub>3</sub>)<sub>2</sub> (isopropyl formate)\n3) CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> (ethyl acetate)\n4) C<sub>2</sub>H<sub>5</sub>COOCH<sub>3</sub> (methyl propionate)"
      },
      {
        "q": "Hoàn thành PTHH: (1) CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O; (2) HCOOCH<sub>3</sub> + NaOH; (3) saccharose + H<sub>2</sub>O; (4) CH<sub>3</sub>NH<sub>2</sub> + HCl; (5) Trùng hợp CH<sub>2</sub>=CH<sub>2</sub>.",
        "solution": "1) CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O ⇌ CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH (H<sub>2</sub>SO<sub>4</sub> loãng, t°)\n2) HCOOCH<sub>3</sub> + NaOH → HCOONa + CH<sub>3</sub>OH (t°)\n3) C<sub>12</sub>H<sub>22</sub>O<sub>11</sub> + H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (glucose) + C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (fructose)\n4) CH<sub>3</sub>NH<sub>2</sub> + HCl → CH<sub>3</sub>NH<sub>3</sub>Cl\n5) nCH<sub>2</sub>=CH<sub>2</sub> → (–CH<sub>2</sub>–CH<sub>2</sub>–)<sub>n</sub>"
      },
      {
        "q": "a) Tráng 80 gương (S = 0,4 m<sup>2</sup>, d = 0,1 μm, D<sub>Ag</sub> = 10,49 g/cm<sup>3</sup>, H = 75%). Tính m gam glucose.\nb) Sản xuất 1 triệu hộp dầu gió (12 chai/hộp, 2,16 g methyl salicylate/chai, H = 80%). Tính khối lượng salicylic acid (tấn).",
        "solution": "a) V<sub>Ag</sub> = 80 × 4000 × 10<sup>-5</sup> = 3,2 cm<sup>3</sup> → m<sub>Ag</sub> = 33,568 g → m<sub>glucose</sub> ≈ 37,3 g.\nb) m<sub>MS</sub> = 25,92 tấn → m<sub>SA</sub> = (25,92 × 138)/(152 × 0,8) ≈ 29,4 tấn."
      }
    ]
  },
  {
    "id": "ma-de-102",
    "title": "MÃ ĐỀ 102",
    "subtitle": "12 câu TN • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Công thức nào sau đây là của chất béo?",
        "options": [
          "CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub>.",
          "C<sub>15</sub>H<sub>31</sub>COOCH<sub>3</sub>.",
          "(C<sub>17</sub>H<sub>33</sub>COO)<sub>2</sub>C<sub>2</sub>H<sub>4</sub>.",
          "(C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>."
        ],
        "answer": 3,
        "explain": "Tristearin là triester của glycerol và stearic acid."
      },
      {
        "q": "Ứng dụng nào sau đây không phải là của chất béo?",
        "options": [
          "Làm xúc tác cho phản ứng tổng hợp hữu cơ.",
          "Làm thức ăn.",
          "Điều chế xà phòng và glycerol.",
          "Sản xuất thực phẩm."
        ],
        "answer": 0,
        "explain": "Chất béo không dùng làm xúc tác."
      },
      {
        "q": "Thành phần chính trong kẹo mạch nha (đặc sản Quảng Ngãi) là",
        "options": [
          "Maltose.",
          "Glucose.",
          "Saccharose.",
          "Fructose."
        ],
        "answer": 0,
        "explain": "Mạch nha chứa chủ yếu maltose."
      },
      {
        "q": "Thuốc thử dùng để phân biệt glucose và fructose là",
        "options": [
          "Cu(OH)<sub>2</sub>/OH<sup>–</sup>.",
          "Dung dịch [Ag(NH<sub>3</sub>)<sub>2</sub>]OH.",
          "Kim loại Na.",
          "Nước bromine."
        ],
        "answer": 3,
        "explain": "Glucose làm mất màu nước bromine, fructose thì không."
      },
      {
        "q": "Lòng trắng trứng + NaOH 30% + CuSO<sub>4</sub> 2% xuất hiện màu",
        "options": [
          "tím.",
          "xanh lam.",
          "vàng.",
          "đỏ gạch."
        ],
        "answer": 0,
        "explain": "Phản ứng màu biuret của protein."
      },
      {
        "q": "Tơ tằm thuộc loại tơ nào?",
        "options": [
          "Tơ thiên nhiên.",
          "Tơ tổng hợp.",
          "Tơ bán tổng hợp.",
          "Tơ polyamide tổng hợp."
        ],
        "answer": 0,
        "explain": "Tơ tằm có nguồn gốc tự nhiên."
      },
      {
        "q": "Lý do xà phòng giặt sạch vết dầu mỡ?",
        "options": [
          "Phản ứng hoá học trực tiếp.",
          "Làm tăng sức căng bề mặt.",
          "Ngấm vào vải, phân chia vết bẩn thành hạt nhỏ dễ phân tán.",
          "Phần ưa nước hướng về vết bẩn."
        ],
        "answer": 2,
        "explain": "Đuôi kị nước bám dầu mỡ, đầu ưa nước hướng ra nước."
      },
      {
        "q": "Phản ứng phân biệt saccharose và maltose là",
        "options": [
          "Thuỷ phân.",
          "Cu(OH)<sub>2</sub>/OH<sup>–</sup> thường.",
          "Thuốc thử Tollens.",
          "CH<sub>3</sub>OH/khí HCl."
        ],
        "answer": 2,
        "explain": "Maltose có nhóm –CHO nên tráng bạc được."
      },
      {
        "q": "Chất X tạo do quang hợp (vô định hình), thuỷ phân thu được Y làm thuốc tăng lực. X, Y lần lượt là",
        "options": [
          "tinh bột và glucose.",
          "tinh bột và saccharose.",
          "cellulose và saccharose.",
          "saccharose và glucose."
        ],
        "answer": 0,
        "explain": "Tinh bột thuỷ phân thành glucose."
      },
      {
        "q": "Nấu súp gà thêm quá nhiều muối thấy nước súp bị đục là do",
        "options": [
          "tạo kết tủa trắng.",
          "tăng độ tan protein.",
          "làm protein bị đông tụ.",
          "đổi màu protein."
        ],
        "answer": 2,
        "explain": "Sự đông tụ protein bởi muối."
      },
      {
        "q": "Độ tan của 4 ester (g/100 g nước): X (8,7), Y (10,5), Z (2,2), T (4,9). Ester có nhiều nguyên tử C nhất là",
        "options": [
          "Y.",
          "T.",
          "X.",
          "Z."
        ],
        "answer": 3,
        "explain": "M càng lớn độ tan trong nước càng giảm → Z."
      },
      {
        "q": "Số phát biểu đúng: (a) Saccharose và fructose không phải đường khử; (b) Amylopectin phân nhánh do α-1,6-glycoside; (c) Cellulose không phân nhánh do β-1,4-glycoside; (d) Saccharose có 8 nhóm –OH.",
        "options": [
          "1.",
          "2.",
          "3.",
          "4."
        ],
        "answer": 2,
        "explain": "(a) sai vì fructose là đường khử; 3 ý đúng."
      }
    ],
    "part2": [
      {
        "q": "Saccharose là đường ăn thông thường, một disaccharide quan trọng.",
        "items": [
          {
            "text": "Saccharose là chất rắn, vị ngọt, tan ít trong nước ở điều kiện thường.",
            "answer": false
          },
          {
            "text": "Saccharose có nhiều trong cây mía nên gọi là đường mía.",
            "answer": true
          },
          {
            "text": "Saccharose có nhiều trong mầm lúa mạch.",
            "answer": false
          },
          {
            "text": "Dùng làm chất tạo ngọt trong bánh, kẹo, nước giải khát.",
            "answer": true
          }
        ],
        "explain": "Saccharose tan tốt trong nước; mầm lúa mạch chứa maltose."
      },
      {
        "q": "Vật liệu polymer được điều chế bằng phản ứng trùng hợp hoặc trùng ngưng.",
        "items": [
          {
            "text": "Trùng ngưng có tạo ra phân tử nhỏ, trùng hợp thì không.",
            "answer": true
          },
          {
            "text": "Trùng hợp buta-1,3-diene thu được polymer tương tự cao su tự nhiên.",
            "answer": true
          },
          {
            "text": "Monomer tạo poly(vinyl acetate) (PVA) là CH<sub>2</sub>=CHCOOCH<sub>3</sub>.",
            "answer": false
          },
          {
            "text": "Nylon-6,6 điều chế từ phản ứng trùng ngưng.",
            "answer": true
          }
        ],
        "explain": "Monomer của PVA là vinyl acetate (CH<sub>3</sub>COOCH=CH<sub>2</sub>)."
      }
    ],
    "part3": [
      {
        "q": "Có bao nhiêu nguyên tử carbon trong một phân tử saccharose (C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>)?",
        "answers": [
          "12"
        ],
        "explain": "12 nguyên tử C."
      },
      {
        "q": "Số đồng phân amine bậc 2 ứng với công thức phân tử C<sub>4</sub>H<sub>11</sub>N bằng bao nhiêu?",
        "answers": [
          "3"
        ],
        "explain": "Gồm diethylamine, methylpropylamine, methylisopropylamine."
      },
      {
        "q": "Để thu được 27 kg glucose cần thuỷ phân bao nhiêu kg saccharose (H = 60%)?",
        "answers": [
          "85.5",
          "85,5"
        ],
        "explain": "n<sub>glc</sub> = 0,15 kmol → m<sub>sac</sub> = (0,15 × 342)/0,6 = 85,5 kg."
      },
      {
        "q": "Cellulose triacetate [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OOCCH<sub>3</sub>)<sub>3</sub>]<sub>n</sub> có M = 345600 thì chứa bao nhiêu mắt xích?",
        "answers": [
          "1200"
        ],
        "explain": "345600 / 288 = 1200."
      }
    ],
    "part4": [
      {
        "q": "Viết CTCT: a) methyl formate; b) isopropyl acetate; c) ethyl propionate; d) methyl butyrate.",
        "solution": "a) HCOOCH<sub>3</sub>\nb) CH<sub>3</sub>COOCH(CH<sub>3</sub>)<sub>2</sub>\nc) C<sub>2</sub>H<sub>5</sub>COOC<sub>2</sub>H<sub>5</sub>\nd) CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>COOCH<sub>3</sub>"
      },
      {
        "q": "Hoàn thành các PTHH: (1) CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH; (2) (C<sub>15</sub>H<sub>31</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + NaOH; (3) glucose + [Ag(NH<sub>3</sub>)<sub>2</sub>]OH; (4) CH<sub>3</sub>NH<sub>2</sub> + FeCl<sub>3</sub> + H<sub>2</sub>O; (5) Trùng hợp CH<sub>2</sub>=CH–CH<sub>3</sub>.",
        "solution": "1) CH<sub>3</sub>COOH + C<sub>2</sub>H<sub>5</sub>OH ⇌ CH<sub>3</sub>COOC<sub>2</sub>H<sub>5</sub> + H<sub>2</sub>O\n2) (C<sub>15</sub>H<sub>31</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3NaOH → 3C<sub>15</sub>H<sub>31</sub>COONa + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>\n3) C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 2[Ag(NH<sub>3</sub>)<sub>2</sub>]OH → C<sub>5</sub>H<sub>11</sub>O<sub>5</sub>COONH<sub>4</sub> + 2Ag↓ + 3NH<sub>3</sub> + H<sub>2</sub>O\n4) 3CH<sub>3</sub>NH<sub>2</sub> + FeCl<sub>3</sub> + 3H<sub>2</sub>O → Fe(OH)<sub>3</sub>↓ + 3CH<sub>3</sub>NH<sub>3</sub>Cl\n5) nCH<sub>2</sub>=CH–CH<sub>3</sub> → (–CH<sub>2</sub>–CH(CH<sub>3</sub>)–)<sub>n</sub>"
      },
      {
        "q": "a) Để thu 36 kg glucose cần bao nhiêu kg saccharose (H = 80%)?\nb) 2 kg bông (90% cellulose), H<sub>nitrate</sub> = 75%, hao hụt 10%, mỗi quả pháo 3 g thuốc súng. Tính số quả pháo.",
        "solution": "a) m<sub>sac</sub> = (0,2 × 342)/0,8 = 85,5 kg.\nb) m<sub>cellulose</sub> = 1800 g → m<sub>CTA</sub> = (1800/162) × 297 × 0,75 × 0,9 = 2227,5 g → số quả ≈ 742 quả."
      }
    ]
  },
  {
    "id": "ma-de-103",
    "title": "MÃ ĐỀ 103",
    "subtitle": "12 câu TN • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Tẩy vết dầu nhớt trên quần áo hiệu quả nhất bằng",
        "options": [
          "Dung dịch muối ăn.",
          "Chất giặt rửa tổng hợp.",
          "Dung dịch HCl.",
          "Dung dịch NaOH đặc."
        ],
        "answer": 1,
        "explain": "Chất giặt rửa tổng hợp hiệu quả cao và không hại vải."
      },
      {
        "q": "Mạch nha là tên gọi khác của carbohydrate nào?",
        "options": [
          "Glucose.",
          "Fructose.",
          "Saccharose.",
          "Maltose."
        ],
        "answer": 3,
        "explain": "Maltose."
      },
      {
        "q": "Polymer thiên nhiên X tạo màu xanh tím với iodine là",
        "options": [
          "tinh bột.",
          "cellulose.",
          "saccharose.",
          "glycogen."
        ],
        "answer": 0,
        "explain": "Tinh bột."
      },
      {
        "q": "Valine: (CH<sub>3</sub>)<sub>2</sub>CH–CH(NH<sub>2</sub>)–COOH. Tên thay thế là",
        "options": [
          "3-methyl-2-aminobutanoic acid.",
          "2-amino-3-methylbutanoic acid.",
          "3-methyl-2-aminobutyric acid.",
          "2-amino-3-methylbutyric acid."
        ],
        "answer": 1,
        "explain": "Theo danh pháp IUPAC (bảng chữ cái a trước m)."
      },
      {
        "q": "Liên kết giữa các đơn vị amino acid trong phân tử peptide là",
        "options": [
          "liên kết ion.",
          "liên kết hydrogen.",
          "liên kết peptide.",
          "liên kết ester."
        ],
        "answer": 2,
        "explain": "Liên kết –CO–NH–."
      },
      {
        "q": "Amine là nguyên liệu tổng hợp",
        "options": [
          "polyethylene.",
          "polyamide.",
          "poly(vinyl chloride).",
          "tơ acetate."
        ],
        "answer": 1,
        "explain": "Diamine + diacid → polyamide (nylon-6,6)."
      },
      {
        "q": "Nicotine gồm 1 vòng pyridine (6 cạnh, 1 N) gắn 1 vòng N-methylpyrrolidine (5 cạnh, 1 N, –CH<sub>3</sub>). Số nguyên tử C là",
        "options": [
          "11.",
          "10.",
          "9.",
          "8."
        ],
        "answer": 1,
        "explain": "5 + 4 + 1 = 10 nguyên tử C."
      },
      {
        "q": "Nguyên nhân quả bồ kết có khả năng giặt rửa?",
        "options": [
          "Có chất cấu tạo đầu phân cực gắn đuôi không phân cực.",
          "Chứa ester của glycerol.",
          "Chất oxi hoá mạnh.",
          "Chất khử mạnh."
        ],
        "answer": 0,
        "explain": "Cấu tạo của chất hoạt động bề mặt (saponin)."
      },
      {
        "q": "Phát biểu đúng về xà phòng:",
        "options": [
          "Đầu kị nước gắn đuôi ưa nước.",
          "Mất hoặc giảm mạnh tính giặt rửa trong nước cứng.",
          "Khó phân huỷ sinh học.",
          "Thành phần chính là muối Ca/Mg."
        ],
        "answer": 1,
        "explain": "Tạo kết tủa với ion Ca<sup>2+</sup>, Mg<sup>2+</sup>."
      },
      {
        "q": "Nhận định nào sau đây về tyrosine (HO–C<sub>6</sub>H<sub>4</sub>–CH<sub>2</sub>–CH(NH<sub>2</sub>)–COOH) là sai?",
        "options": [
          "Tác dụng với nước bromine.",
          "Tác dụng NaOH dư theo tỉ lệ 1 : 1.",
          "Có tính lưỡng tính.",
          "Có phân tử khối 181."
        ],
        "answer": 1,
        "explain": "Phản ứng với NaOH theo tỉ lệ 1 : 2 (–COOH và –OH phenol)."
      },
      {
        "q": "Phát biểu đúng về tơ visco:",
        "options": [
          "Thuộc tơ tổng hợp.",
          "Thuộc tơ bán tổng hợp chế biến từ cellulose.",
          "Nguồn gốc từ protein động vật.",
          "Bền trong kiềm đặc nóng."
        ],
        "answer": 1,
        "explain": "Chế biến hoá học từ cellulose tự nhiên."
      },
      {
        "q": "Số phát biểu đúng: (a) Cu(OH)<sub>2</sub> tan trong glycerol; (b) C<sub>2</sub>H<sub>4</sub> phản ứng Br<sub>2</sub>; (c) CH<sub>3</sub>COOCH<sub>3</sub> đốt cho n<sub>CO<sub>2</sub></sub> = n<sub>H<sub>2</sub>O</sub>; (d) HCOOCH<sub>3</sub> phản ứng AgNO<sub>3</sub>/NH<sub>3</sub>.",
        "options": [
          "1.",
          "2.",
          "3.",
          "4."
        ],
        "answer": 3,
        "explain": "Cả 4 phát biểu đều đúng."
      }
    ],
    "part2": [
      {
        "q": "Aspirin (o-CH<sub>3</sub>COO–C<sub>6</sub>H<sub>4</sub>–COOH) thuỷ phân tạo salicylic acid (o-HO–C<sub>6</sub>H<sub>4</sub>–COOH).",
        "items": [
          {
            "text": "Aspirin có công thức phân tử C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>.",
            "answer": true
          },
          {
            "text": "Salicylic acid có công thức phân tử C<sub>7</sub>H<sub>6</sub>O<sub>3</sub>.",
            "answer": true
          },
          {
            "text": "Aspirin có độ bất bão hoà k = 5.",
            "answer": false
          },
          {
            "text": "Salicylic acid là hợp chất hữu cơ đa chức.",
            "answer": false
          }
        ],
        "explain": "Aspirin có k = 6; salicylic acid là hợp chất TẠP chức."
      },
      {
        "q": "Phản ứng màu biuret của peptide với Cu(OH)<sub>2</sub> trong môi trường kiềm.",
        "items": [
          {
            "text": "Gly-Ala-Lys cho phản ứng màu biuret.",
            "answer": true
          },
          {
            "text": "Polypeptide hoà tan Cu(OH)<sub>2</sub> cho màu tím.",
            "answer": true
          },
          {
            "text": "Các peptide (trừ dipeptide) phản ứng với Cu(OH)<sub>2</sub>, HNO<sub>3</sub>.",
            "answer": false
          },
          {
            "text": "Dùng nhận biết tinh bột và protein.",
            "answer": false
          }
        ],
        "explain": "Môi trường phải là KIỀM; tinh bột không có phản ứng biuret."
      }
    ],
    "part3": [
      {
        "q": "Trong 4 carbohydrate: glucose, fructose, saccharose, maltose, có bao nhiêu chất có nhóm –OH hemiacetal?",
        "answers": [
          "2"
        ],
        "explain": "glucose và maltose (fructose là hemiketal)."
      },
      {
        "q": "Số chất phản ứng nước bromine ở điều kiện thường trong dãy: propane, ethylene, propyne, benzene, toluene, styrene, phenol, vinyl acetate, aniline.",
        "answers": [
          "6"
        ],
        "explain": "ethylene, propyne, styrene, phenol, vinyl acetate, aniline."
      },
      {
        "q": "Sản xuất 1 triệu hộp dầu gió (12 chai/hộp, 2,16 g methyl salicylate/chai, H = 80%). Cần tối thiểu bao nhiêu tấn salicylic acid?",
        "answers": [
          "29.4",
          "29,4"
        ],
        "explain": "m = (25,92 × 138)/(152 × 0,8) ≈ 29,4 tấn."
      },
      {
        "q": "Dùng 1 kg bông (90% cellulose), H = 75%, hao hụt 10%, 3 g thuốc súng/quả. Số quả pháo sản xuất được?",
        "answers": [
          "371"
        ],
        "explain": "1113,75 / 3 ≈ 371 quả."
      }
    ],
    "part4": [
      {
        "q": "Cho các amine C<sub>4</sub>H<sub>11</sub>N: a) Viết CTCT; b) Phân bậc; c) Gọi tên thay thế amine bậc 1.",
        "solution": "4 bậc một: butan-1-amine, butan-2-amine, 2-methylpropan-1-amine, 2-methylpropan-2-amine.\n3 bậc hai; 1 bậc ba (N,N-dimethylethanamine)."
      },
      {
        "q": "Hoàn thành các PTHH: (1) salicylic acid + CH<sub>3</sub>OH; (2) tristearin + NaOH; (3) glucose + Br<sub>2</sub> + H<sub>2</sub>O; (4) aniline + Br<sub>2</sub>; (5) Trùng ngưng H<sub>2</sub>N–[CH<sub>2</sub>]<sub>5</sub>–COOH.",
        "solution": "1) HO–C<sub>6</sub>H<sub>4</sub>–COOH + CH<sub>3</sub>OH ⇌ HO–C<sub>6</sub>H<sub>4</sub>–COOCH<sub>3</sub> + H<sub>2</sub>O\n2) (C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub> + 3NaOH → 3C<sub>17</sub>H<sub>35</sub>COONa + C<sub>3</sub>H<sub>5</sub>(OH)<sub>3</sub>\n3) C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + Br<sub>2</sub> + H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>7</sub> + 2HBr\n4) C<sub>6</sub>H<sub>5</sub>NH<sub>2</sub> + 3Br<sub>2</sub> → C<sub>6</sub>H<sub>2</sub>Br<sub>3</sub>NH<sub>2</sub>↓ + 3HBr\n5) nH<sub>2</sub>N–[CH<sub>2</sub>]<sub>5</sub>–COOH → (–HN–[CH<sub>2</sub>]<sub>5</sub>–CO–)<sub>n</sub> + nH<sub>2</sub>O"
      },
      {
        "q": "a) Tính khối lượng tinh bột (g) điều chế 2 L C<sub>2</sub>H<sub>5</sub>OH 23° (D = 0,8 g/mL, H = 75%).\nb) Sản xuất 12 triệu miếng cao dán (105 mg methyl salicylate/miếng, H = 75%). Tính khối lượng salicylic acid (tấn).",
        "solution": "a) m<sub>C<sub>2</sub>H<sub>5</sub>OH</sub> = 368 g (8 mol) → m<sub>tinh bột</sub> = (4 × 162)/0,75 = 864 g.\nb) m<sub>MS</sub> = 1,26 tấn → m<sub>SA</sub> = (1,26 × 138)/(152 × 0,75) ≈ 1,53 tấn."
      }
    ]
  },
  {
    "id": "ma-de-104",
    "title": "MÃ ĐỀ 104",
    "subtitle": "12 câu TN • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Công thức cấu tạo của tristearin là",
        "options": [
          "(C<sub>15</sub>H<sub>31</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.",
          "(C<sub>17</sub>H<sub>33</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.",
          "(C<sub>17</sub>H<sub>35</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>.",
          "(C<sub>15</sub>H<sub>29</sub>COO)<sub>3</sub>C<sub>3</sub>H<sub>5</sub>."
        ],
        "answer": 2,
        "explain": "Tristearin tạo từ stearic acid (C<sub>17</sub>H<sub>35</sub>COOH)."
      },
      {
        "q": "Điện phân dung dịch NaCl bão hoà (màng ngăn xốp) tạo khí nào ở cathode?",
        "options": [
          "Hydrogen.",
          "Chlorine.",
          "Oxygen.",
          "Hydrogen chloride."
        ],
        "answer": 0,
        "explain": "2H<sub>2</sub>O + 2e → H<sub>2</sub>↑ + 2OH<sup>–</sup>."
      },
      {
        "q": "Phản ứng màu biuret (CuSO<sub>4</sub> + lòng trắng trứng + NaOH → tím) dùng nhận biết",
        "options": [
          "Tinh bột.",
          "Chất béo.",
          "Protein.",
          "Saccharose."
        ],
        "answer": 2,
        "explain": "Đặc trưng của protein/polypeptide."
      },
      {
        "q": "Polymer nào thuộc loại tơ thiên nhiên?",
        "options": [
          "Tơ nylon-6,6.",
          "Tơ tằm.",
          "Tơ visco.",
          "Tơ capron."
        ],
        "answer": 1,
        "explain": "Tơ tằm."
      },
      {
        "q": "Monomer dùng trùng hợp tạo PVC là",
        "options": [
          "CH<sub>2</sub>=CH<sub>2</sub>.",
          "CH<sub>2</sub>=CH–Cl.",
          "CH<sub>2</sub>=CH–CH<sub>3</sub>.",
          "CF<sub>2</sub>=CF<sub>2</sub>."
        ],
        "answer": 1,
        "explain": "Vinyl chloride."
      },
      {
        "q": "Biện pháp hạn chế ô nhiễm nhựa tái chế tốt nhất là",
        "options": [
          "đốt ngoài trời.",
          "tái chế và tái sử dụng.",
          "chôn lấp.",
          "xả ra ao hồ."
        ],
        "answer": 1,
        "explain": "Giảm thiểu rác thải nhựa."
      },
      {
        "q": "Phát biểu đúng về amino acid và amine:",
        "options": [
          "Glucose bị khử bởi AgNO<sub>3</sub>/NH<sub>3</sub>.",
          "M của amino acid no, mạch hở (1 –NH<sub>2</sub>, 1 –COOH) luôn lẻ.",
          "CH<sub>3</sub>NH<sub>2</sub> làm quỳ tím hoá hồng.",
          "Chỉ có 2 amine khí."
        ],
        "answer": 1,
        "explain": "Có 1 nguyên tử N nên phân tử khối luôn lẻ."
      },
      {
        "q": "Chất nào vừa tác dụng NaOH vừa tác dụng HCl?",
        "options": [
          "Ethyl formate.",
          "Aniline.",
          "Glucose.",
          "Lysine."
        ],
        "answer": 3,
        "explain": "Lysine là amino acid (tính lưỡng tính)."
      },
      {
        "q": "Phân biệt saccharose và maltose bằng",
        "options": [
          "Cu(OH)<sub>2</sub> thường.",
          "Thuốc thử Tollens (t°).",
          "NaOH loãng.",
          "HCl loãng."
        ],
        "answer": 1,
        "explain": "Maltose tráng bạc được."
      },
      {
        "q": "Nấu canh cua nổi gạch cua, súp gà bị đục do thêm nhiều muối là do",
        "options": [
          "sự đông tụ của protein dưới tác dụng của nhiệt hoặc muối ăn.",
          "sự thuỷ phân protein.",
          "sự hoà tan chất béo.",
          "phản ứng oxi hoá – khử."
        ],
        "answer": 0,
        "explain": "Hiện tượng đông tụ protein."
      },
      {
        "q": "Độ tan của 4 ester: X (8,7), Y (10,5), Z (2,2), T (4,9). Ester có M nhỏ nhất là",
        "options": [
          "X.",
          "Y.",
          "Z.",
          "T."
        ],
        "answer": 1,
        "explain": "Độ tan lớn nhất → phân tử khối nhỏ nhất → Y."
      },
      {
        "q": "Số phát biểu đúng: (1) Cu(OH)<sub>2</sub> tan trong glycerol; (2) Đốt CH<sub>3</sub>COOCH<sub>3</sub> cho n<sub>CO<sub>2</sub></sub> = n<sub>H<sub>2</sub>O</sub>; (3) pH &gt; 10, valine về cực (+); (4) Táo xanh làm iodine hoá xanh tím.",
        "options": [
          "1.",
          "2.",
          "3.",
          "4."
        ],
        "answer": 3,
        "explain": "Cả 4 phát biểu đều đúng."
      }
    ],
    "part2": [
      {
        "q": "Thí nghiệm tổng hợp ethyl acetate từ ethyl alcohol, acetic acid và H<sub>2</sub>SO<sub>4</sub> đặc, thêm đá bọt.",
        "items": [
          {
            "text": "H<sub>2</sub>SO<sub>4</sub> đặc vừa là chất xúc tác, vừa hút nước tăng hiệu suất.",
            "answer": true
          },
          {
            "text": "Đá bọt giúp hỗn hợp sôi đều, tránh quá sôi.",
            "answer": true
          },
          {
            "text": "Phản ứng giữa ethyl alcohol và acetic acid là một chiều hoàn toàn.",
            "answer": false
          },
          {
            "text": "Tách ester thô bằng phễu chiết sau khi thêm NaCl bão hoà.",
            "answer": true
          }
        ],
        "explain": "Phản ứng ester hoá là phản ứng thuận nghịch."
      },
      {
        "q": "Aspirin (C<sub>9</sub>H<sub>8</sub>O<sub>4</sub>) thuỷ phân tạo salicylic acid và acetic acid.",
        "items": [
          {
            "text": "Salicylic acid vừa chứa –OH phenol vừa chứa –COOH.",
            "answer": true
          },
          {
            "text": "1 mol salicylic acid tác dụng tối đa với 2 mol NaOH.",
            "answer": true
          },
          {
            "text": "Aspirin có độ bất bão hoà k = 6.",
            "answer": true
          },
          {
            "text": "Methyl salicylate (C<sub>8</sub>H<sub>8</sub>O<sub>3</sub>) dùng trong cao dán, dầu gió.",
            "answer": true
          }
        ],
        "explain": "Cả 4 phát biểu đều đúng."
      }
    ],
    "part3": [
      {
        "q": "Số carbohydrate trong dãy: glucose, fructose, saccharose, tinh bột, cellulose, ethyl acetate, glycerol.",
        "answers": [
          "5"
        ],
        "explain": "5 chất đầu tiên."
      },
      {
        "q": "Có bao nhiêu đồng phân amine bậc 1 ứng với C<sub>4</sub>H<sub>11</sub>N?",
        "answers": [
          "4"
        ],
        "explain": "4 đồng phân bậc 1."
      },
      {
        "q": "30,6 g glucose (H = 80%) tráng gương (0,35 m<sup>2</sup>, d = 0,1 μm, D = 10,49 g/cm<sup>3</sup>). Số gương tối đa?",
        "answers": [
          "79"
        ],
        "explain": "m<sub>Ag</sub> ≈ 29,376 g; 1 gương cần 0,36715 g → 80 gương? Làm tròn xuống 79 hoặc 80 tuỳ làm tròn."
      },
      {
        "q": "50 tấn dầu thực vật (0,1 kg dầu/1 kg bột), H = 90%, 50 g/chiếc bánh. Số triệu chiếc bánh quy?",
        "answers": [
          "9"
        ],
        "explain": "500 tấn bột × 0,9 = 450 tấn bánh = 9 triệu chiếc."
      }
    ],
    "part4": [
      {
        "q": "Viết CTCT: a) methyl propionate; b) vinyl acetate; c) benzyl acetate; d) ethyl formate.",
        "solution": "a) C<sub>2</sub>H<sub>5</sub>COOCH<sub>3</sub>\nb) CH<sub>3</sub>COOCH=CH<sub>2</sub>\nc) CH<sub>3</sub>COOCH<sub>2</sub>C<sub>6</sub>H<sub>5</sub>\nd) HCOOC<sub>2</sub>H<sub>5</sub>"
      },
      {
        "q": "Hoàn thành các PTHH: (1) tinh bột + H<sub>2</sub>O; (2) glucose + Cu(OH)<sub>2</sub>/NaOH (t°); (3) cellulose + HNO<sub>3</sub> đặc; (4) glycine + NaOH; (5) đồng trùng ngưng HOOC–[CH<sub>2</sub>]<sub>4</sub>–COOH với H<sub>2</sub>N–[CH<sub>2</sub>]<sub>6</sub>–NH<sub>2</sub>.",
        "solution": "1) (C<sub>6</sub>H<sub>10</sub>O<sub>5</sub>)<sub>n</sub> + nH<sub>2</sub>O → nC<sub>6</sub>H<sub>12</sub>O<sub>6</sub>\n2) C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 2Cu(OH)<sub>2</sub> + NaOH → C<sub>5</sub>H<sub>11</sub>O<sub>5</sub>COONa + Cu<sub>2</sub>O↓ + 3H<sub>2</sub>O\n3) [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(OH)<sub>3</sub>]<sub>n</sub> + 3nHNO<sub>3</sub> → [C<sub>6</sub>H<sub>7</sub>O<sub>2</sub>(ONO<sub>2</sub>)<sub>3</sub>]<sub>n</sub> + 3nH<sub>2</sub>O\n4) H<sub>2</sub>N–CH<sub>2</sub>–COOH + NaOH → H<sub>2</sub>N–CH<sub>2</sub>–COONa + H<sub>2</sub>O\n5) Tạo nylon-6,6 + H<sub>2</sub>O"
      },
      {
        "q": "a) 400 kg dầu cá (H = 90%, 200 mg/viên). Tính số viên nang vitamin D.\nb) Cellulose triacetate có M = 432000. Tính số mắt xích và khối lượng cellulose (H = 80%) để điều chế 144 kg CTA.",
        "solution": "a) 400 × 10<sup>6</sup> × 0,9 / 200 = 1.800.000 viên.\nb) Số mắt xích = 432000 / 288 = 1500. m<sub>cellulose</sub> = (144 × 162) / (288 × 0,8) = 101,25 kg."
      }
    ]
  }
];

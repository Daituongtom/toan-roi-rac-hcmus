// Complete mathematically verified seed data:
// 2 Real Exams + Complete Exercise Bank (14 Ch.4 problems + counting + Ch.5/6/7 bonus)
// Every prose/label/note math token is wrapped in $...$ for KaTeX rendering.

export const REAL_EXAMS = [
  {
    id: 'exam-1',
    name: 'Đề Thi Mẫu 01: Toán rời rạc (TH) chuẩn 90 phút',
    subtitle: 'Đủ 4 chương (4, 5, 6, 7) | Tự luận đề đóng | Thang điểm 10,0',
    durationMinutes: 90,
    totalPoints: 10,
    isGenerated: false,
    questions: [
      {
        id: 'e1-q1',
        title: 'Câu 1 (1,5 điểm): Hệ thức đệ quy (Chương 4)',
        points: 1.5,
        chapter: 4,
        promptText: 'Cho hệ thức đệ quy tuyến tính bậc 2 sau. Tìm công thức tổng quát của $a_n$:',
        promptLatex:
          'a_0 = 0,\\; a_1 = 6;\\quad a_{n+2} - 4a_{n+1} + 4a_n = (n + 5)3^n \\quad (\\forall n \\ge 0).',
        steps: [
          {
            label: 'Bước 1: Phương trình đặc trưng & nghiệm thuần nhất',
            latex:
              'r^2 - 4r + 4 = 0 \\iff (r - 2)^2 = 0 \\implies r = 2 \\text{ (nghiệm kép)} \\implies a_n^{(h)} = (c_1 + c_2 n)2^n.',
          },
          {
            label: 'Bước 2: Xét cộng hưởng & gọi dạng nghiệm riêng',
            latex:
              '\\text{Vế phải có } \\alpha = 3 \\text{ (không là nghiệm PTĐT)},\\; r = 1 \\implies a_n^{(p)} = (An + B)3^n.',
          },
          {
            label: 'Bước 3: Thế vào HTĐQ, rút gọn $3^n$ và đồng nhất hệ số',
            latex:
              '\\begin{aligned}&9(An + 2A + B) - 12(An + A + B) + 4(An + B) = n + 5 \\\\ &\\iff An + (6A + B) = n + 5 \\implies A = 1,\\; B = -1 \\implies a_n^{(p)} = (n - 1)3^n.\\end{aligned}',
          },
          {
            label: 'Bước 4: Thế $a_0, a_1$ vào nghiệm tổng quát $a_n = a_n^{(h)} + a_n^{(p)}$',
            latex:
              '\\begin{cases} a_0 = c_1 - 1 = 0 \\implies c_1 = 1 \\\\ a_1 = 2(c_1 + c_2) + 0 = 6 \\implies c_2 = 2 \\end{cases}',
          },
          {
            label: 'Bước 5: Kết luận đáp án',
            latex: 'a_n = (2n + 1)2^n + (n - 1)3^n \\quad (\\forall n \\ge 0).',
          },
        ],
        finalLatex: 'a_n = (2n + 1)2^n + (n - 1)3^n',
      },
      {
        id: 'e1-q2',
        title: 'Câu 2 (3,5 điểm): Số nguyên, Euclide & Đồng dư (Chương 5)',
        points: 3.5,
        chapter: 5,
        promptText: 'Cho $m = 2947$, $n = 1071$ và $A = 13721400$.',
        promptLatex:
          '\\begin{aligned}&\\text{a) Dùng thuật chia Euclide tìm } d = (m, n)\\text{ và } r, s \\in \\mathbb{Z}: d = rm + sn.\\text{ Suy ra dạng tối giản của } \\frac{m}{n},\\; e = [m, n]\\text{ và } u, v: \\frac{1}{e} = \\frac{u}{m} + \\frac{v}{n}.\\\\ &\\text{b) Áp dụng câu a, giải phương trình } 153\\cdot \\bar{x} = \\overline{25} \\text{ trong } \\mathbb{Z}_{421}.\\\\ &\\text{c) Phân tích } A \\text{ ra TSNT. Hỏi } A \\text{ có bao nhiêu ước số nguyên và ước nguyên dương chia hết cho } 6?\\end{aligned}',
        steps: [
          {
            label: 'Câu a: Chạy thuật toán Euclide (dừng khi dư 0)',
            latex:
              '\\begin{aligned}2947 &= 2\\cdot 1071 + 805 \\\\ 1071 &= 1\\cdot 805 + 266 \\\\ 805 &= 3\\cdot 266 + 7 \\\\ 266 &= 38\\cdot 7 + 0 \\implies d = (2947, 1071) = 7.\\end{aligned}',
          },
          {
            label: 'Câu a: Truy ngược tìm $r, s$ (giữ nguyên $m, n$)',
            latex:
              '\\begin{aligned}7 &= 805 - 3\\cdot 266 \\\\ &= 805 - 3(1071 - 805) = 4\\cdot 805 - 3\\cdot 1071 \\\\ &= 4(2947 - 2\\cdot 1071) - 3\\cdot 1071 = 4\\cdot 2947 + (-11)\\cdot 1071 \\implies r = 4,\\; s = -11.\\end{aligned}',
          },
          {
            label: 'Câu a: Dạng tối giản, BCNN và đổi chéo $u, v$',
            latex:
              '\\frac{m}{n} = \\frac{2947/7}{1071/7} = \\frac{421}{153},\\quad e = \\frac{2947\\cdot 1071}{7} = 450891,\\\\ \\frac{7}{mn} = \\frac{4}{n} + \\frac{-11}{m} \\iff \\frac{1}{e} = \\frac{-11}{m} + \\frac{4}{n} \\implies u = -11,\\; v = 4.',
          },
          {
            label: 'Câu b: Giải phương trình đồng dư trong $\\mathbb{Z}_{421}$',
            latex:
              '\\text{Chia } d = 7\\text{ vào } 4m - 11n = 7: \\; 4\\cdot 421 - 11\\cdot 153 = 1 \\implies (\\overline{153})^{-1} = \\overline{-11}.\\\\ \\bar{x} = \\overline{-11}\\cdot \\overline{25} = \\overline{-275} = \\overline{421 - 275} = \\overline{146}.',
          },
          {
            label: 'Câu c: Phân tích thừa số nguyên tố và đếm ước',
            latex:
              'A = 13721400 = 2^3 \\cdot 3^4 \\cdot 5^2 \\cdot 7^1 \\cdot 11^2.\\\\ \\tau(A) = 4\\cdot 5\\cdot 3\\cdot 2\\cdot 3 = 360 \\implies \\text{Số ước nguyên} = 2\\cdot 360 = 720.\\\\ \\text{Ước dương chia hết cho } 6 = 2^1\\cdot 3^1: \\; (3-1+1)(4-1+1)\\cdot 3\\cdot 2\\cdot 3 = 3\\cdot 4\\cdot 3\\cdot 2\\cdot 3 = 216.',
          },
        ],
        finalLatex:
          'd=7,\\; (r,s)=(4,-11),\\; (u,v)=(-11,4),\\; \\bar{x}=\\overline{146},\\; \\text{ước nguyên}=720,\\; \\text{ước }\\vdots 6=216',
      },
      {
        id: 'e1-q3',
        title: 'Câu 3 (3,0 điểm): Quan hệ hai ngôi & Sơ đồ Hasse (Chương 6)',
        points: 3.0,
        chapter: 6,
        promptText: 'Giải 2 câu sau:',
        promptLatex:
          '\\begin{aligned}&\\text{a) Trên } S = \\{1, 2, 3, 4\\},\\text{ xét } x\\mathcal{R}y \\iff |x - y| \\le 1.\\text{ Viết } \\mathcal{R},\\; M_{\\mathcal{R}}\\text{ và xét 4 tính chất.}\\\\&\\text{b) Trên } T = \\{2, 3, 4, 6, 8, 9, 12, 18, 24\\}\\text{ với quan hệ chia hết } \\mid.\\text{ Vẽ sơ đồ Hasse, tìm min, max, tối tiểu, tối đại.}\\end{aligned}',
        steps: [
          {
            label: 'Câu a: Tập hợp $\\mathcal{R}$ và ma trận biểu diễn',
            latex:
              '\\mathcal{R} = \\{(1,1),(1,2),(2,1),(2,2),(2,3),(3,2),(3,3),(3,4),(4,3),(4,4)\\}\\\\ M_{\\mathcal{R}} = \\begin{bmatrix}1 & 1 & 0 & 0\\\\ 1 & 1 & 1 & 0\\\\ 0 & 1 & 1 & 1\\\\ 0 & 0 & 1 & 1\\end{bmatrix}',
          },
          {
            label: 'Câu a: Xét 4 tính chất (kèm phản ví dụ)',
            latex:
              '\\text{Phản xạ: Có (đường chéo toàn 1).} \\\\ \\text{Đối xứng: Có } (M_{\\mathcal{R}} = M_{\\mathcal{R}}^T). \\\\ \\text{Phản xứng: Không, vì } (1,2), (2,1) \\in \\mathcal{R}. \\\\ \\text{Truyền: Không, vì } (1,2), (2,3) \\in \\mathcal{R} \\text{ nhưng } (1,3) \\notin \\mathcal{R}.',
          },
          {
            label: 'Câu b: Đủ 11 cạnh trội trực tiếp trên Hasse (nhớ cạnh $9 \\to 18$!)',
            latex:
              '2\\to 4,\\; 2\\to 6,\\; 3\\to 6,\\; 3\\to 9,\\; 4\\to 8,\\; 4\\to 12,\\; 6\\to 12,\\; 6\\to 18,\\; 8\\to 24,\\; 9\\to 18,\\; 12\\to 24.',
          },
          {
            label: 'Câu b: Sơ đồ Hasse & 4 phần tử đặc biệt',
            latex:
              '\\text{Thứ tự bán phần (do } 2\\nmid 3,\\; 3\\nmid 2\\text{).} \\\\ \\text{Tối tiểu: } 2, 3 \\quad|\\quad \\text{Min: Không.} \\\\ \\text{Tối đại: } 18, 24 \\quad|\\quad \\text{Max: Không.}',
            hasseElements: [2, 3, 4, 6, 8, 9, 12, 18, 24],
          },
        ],
        finalLatex: '\\text{Tối tiểu: } 2, 3;\\; \\text{Min: Không};\\; \\text{Tối đại: } 18, 24;\\; \\text{Max: Không}',
      },
      {
        id: 'e1-q4',
        title: 'Câu 4 (2,0 điểm): Hàm Boole & Biểu đồ Karnaugh (Chương 7)',
        points: 2.0,
        chapter: 7,
        promptText: 'Cho hàm Boole 4 biến:',
        promptLatex:
          'f(x, y, z, t) = x\\bar{y}\\bar{z} \\vee \\bar{x}z\\bar{t} \\vee \\bar{x}yzt \\vee xyz\\bar{t} \\vee x\\bar{y}zt.',
        steps: [
          {
            label: 'a) Đổi sang các ô nhị phân bằng 1 & vẽ $Kar(f)$',
            latex:
              '\\text{7 ô bằng 1: } \\{0010,\\; 0110,\\; 0111,\\; 1000,\\; 1001,\\; 1011,\\; 1110\\}.',
            karnaughMinterms: [2, 6, 7, 8, 9, 11, 14],
          },
          {
            label: 'a) 5 tế bào lớn (đều cỡ 2 và đều bắt buộc)',
            latex:
              'P_1 = x\\bar{y}\\bar{z}\\; (1000,1001),\\quad P_2 = x\\bar{y}t\\; (1001,1011),\\\\ P_3 = \\bar{x}z\\bar{t}\\; (0010,0110),\\quad P_4 = yz\\bar{t}\\; (0110,1110),\\quad P_5 = \\bar{x}yz\\; (0110,0111).',
          },
          {
            label: 'Cảnh báo bẫy quấn vòng trên đề gốc',
            latex:
              '\\bar{y}zt = \\{0011, 1011\\}:\\text{ vì ô } 0011 = 0 \\text{ nên KHÔNG PHẢI tế bào lớn!}',
          },
          {
            label: 'b) Công thức đa thức tối tiểu duy nhất',
            latex:
              'f = x\\bar{y}\\bar{z} \\vee x\\bar{y}t \\vee \\bar{x}z\\bar{t} \\vee yz\\bar{t} \\vee \\bar{x}yz.',
          },
        ],
        note: 'Lưu ý: Trong một bản chép tay khác của đề gốc, cụm thứ 3 là $\\bar{x}\\bar{y}zt$ (xem ở mục Bài Tập Bổ Sung phía dưới, có 6 tế bào lớn và 3 đa thức tối tiểu 4 cụm).',
        finalLatex: 'f = x\\bar{y}\\bar{z} \\vee x\\bar{y}t \\vee \\bar{x}z\\bar{t} \\vee yz\\bar{t} \\vee \\bar{x}yz',
      },
    ],
  },
  {
    id: 'exam-2',
    name: 'Đề Thi Thật 02: de_thi_TRR_C456_de3',
    subtitle: '3 chương (4, 5, 6) | Đổi cơ số, Fermat, Euclide, $\\mathbb{Z}_{100}$, Hasse & Tương đương',
    durationMinutes: 90,
    totalPoints: 10,
    isGenerated: false,
    questions: [
      {
        id: 'e2-q1',
        title: 'Câu 1 (2,0 điểm): Hệ thức đệ quy cộng hưởng (Chương 4)',
        points: 2.0,
        chapter: 4,
        promptText: 'Giải hệ thức đệ quy sau:',
        promptLatex:
          'a_0 = 2,\\; a_1 = -1;\\quad a_{n+2} = a_{n+1} + 6a_n + (10n - 1)(-2)^{n+1}\\; (\\forall n \\ge 0).',
        steps: [
          {
            label: 'Bước 1: Đưa về chuẩn & giải PT đặc trưng',
            latex:
              'a_{n+2} - a_{n+1} - 6a_n = (-20n + 2)(-2)^n.\\\\ r^2 - r - 6 = 0 \\implies r_1 = 3,\\; r_2 = -2 \\implies a_n^{(h)} = c_1 \\cdot 3^n + c_2(-2)^n.',
          },
          {
            label: 'Bước 2: Phát hiện cộng hưởng đơn $\\beta = -2$',
            latex:
              '\\beta = -2 \\text{ là nghiệm đơn PTĐT} \\implies a_n^{(p)} = n(An + B)(-2)^n = (An^2 + Bn)(-2)^n.',
          },
          {
            label: 'Bước 3: Thế vào HTĐQ, rút gọn $(-2)^n$ tìm $A, B$',
            latex:
              '\\begin{aligned}&4\\big(A(n+2)^2 + B(n+2)\\big) + 2\\big(A(n+1)^2 + B(n+1)\\big) - 6(An^2 + Bn) = -20n + 2 \\\\ &\\iff 20An + (18A + 10B) = -20n + 2 \\implies A = -1,\\; B = 2.\\\\ &\\implies a_n^{(p)} = (-n^2 + 2n)(-2)^n.\\end{aligned}',
          },
          {
            label: 'Bước 4: Thay $a_0 = 2, a_1 = -1$ tìm $c_1, c_2$',
            latex:
              '\\begin{cases} a_0 = c_1 + c_2 = 2 \\\\ a_1 = 3c_1 - 2c_2 + 1\\cdot(-2) = -1 \\iff 3c_1 - 2c_2 = 1 \\end{cases} \\implies c_1 = 1,\\; c_2 = 1.',
          },
          {
            label: 'Bước 5: Kết luận đáp án',
            latex: 'a_n = 3^n + (-n^2 + 2n + 1)(-2)^n \\quad (\\forall n \\ge 0).',
          },
        ],
        finalLatex: 'a_n = 3^n + (-n^2 + 2n + 1)(-2)^n',
      },
      {
        id: 'e2-q2',
        title: 'Câu 2 (2,0 điểm): Đổi cơ số & Định lý Fermat nhỏ (Chương 5)',
        points: 2.0,
        chapter: 5,
        promptText: 'Giải hai ý sau:',
        promptLatex:
          '\\begin{aligned}&\\text{a) Cho } a = (4B9)_{16},\\; b = (1267)_8.\\text{ Tính } a + b \\text{ theo hệ nhị phân và hệ thập lục phân.}\\\\&\\text{b) Tìm số dư khi chia } 7^{2027} + 8^{2026} \\text{ cho } 19.\\end{aligned}',
        steps: [
          {
            label: 'Câu a: Đổi sang hệ nhị phân theo từng nhóm bit',
            latex:
              'a = (4B9)_{16} = (0100\\;1011\\;1001)_2 = (10010111001)_2 = 1209.\\\\ b = (1267)_8 = (001\\;010\\;110\\;111)_2 = (1010110111)_2 = 695.',
          },
          {
            label: 'Câu a: Cộng nhị phân và gom nhóm 4 bit ra hệ 16',
            latex:
              'a + b = 1904 = (11101110000)_2 = (0111\\;0111\\;0000)_2 = (770)_{16}.',
          },
          {
            label: 'Câu b: Hạ mũ $7^{2027} \\bmod 19$',
            latex:
              '7^3 = 343 = 18\\cdot 19 + 1 \\equiv 1 \\pmod{19}.\\\\ 2027 = 3\\cdot 675 + 2 \\implies 7^{2027} \\equiv 7^2 = 49 \\equiv 11 \\pmod{19}.',
          },
          {
            label: 'Câu b: Hạ mũ $8^{2026} \\bmod 19$ & cộng kết quả',
            latex:
              '8^2 = 64 \\equiv 7 \\implies 8^6 \\equiv 7^3 \\equiv 1 \\pmod{19}.\\\\ 2026 = 6\\cdot 337 + 4 \\implies 8^{2026} \\equiv 8^4 \\equiv 7^2 \\equiv 11 \\pmod{19}.\\\\ \\implies 7^{2027} + 8^{2026} \\equiv 11 + 11 = 22 \\equiv 3 \\pmod{19}.',
          },
        ],
        finalLatex: 'a+b = (11101110000)_2 = (770)_{16};\\quad \\text{dư } 3',
      },
      {
        id: 'e2-q3',
        title: 'Câu 3 (2,5 điểm): Euclide, BCNN & Đồng dư $\\mathbb{Z}_{100}$ (Chương 5)',
        points: 2.5,
        chapter: 5,
        promptText: 'Giải ba ý sau:',
        promptLatex:
          '\\begin{aligned}&\\text{a) Tìm } d = (3276, 741) \\text{ và } u, v \\in \\mathbb{Z}: d = 3276u + 741v.\\\\ &\\text{b) Tính } [3276, 741] \\text{ và đếm số ước nguyên dương.}\\\\ &\\text{c) Giải } \\overline{11}x + \\overline{15} = \\overline{-21}x + \\overline{43} \\text{ trong } \\mathbb{Z}_{100}.\\end{aligned}',
        steps: [
          {
            label: 'Câu a: Thuật chia Euclide',
            latex:
              '3276 = 4\\cdot 741 + 312;\\quad 741 = 2\\cdot 312 + 117;\\quad 312 = 2\\cdot 117 + 78;\\\\ 117 = 1\\cdot 78 + 39;\\quad 78 = 2\\cdot 39 + 0 \\implies d = 39.',
          },
          {
            label: 'Câu a: Truy ngược tìm $u, v$',
            latex:
              '39 = (-7)\\cdot 3276 + 31\\cdot 741 \\implies u = -7,\\; v = 31.',
          },
          {
            label: 'Câu b: BCNN và đếm ước dương',
            latex:
              'e = [3276, 741] = \\frac{3276\\cdot 741}{39} = 84\\cdot 741 = 62244 = 2^2\\cdot 3^2\\cdot 7^1\\cdot 13^1\\cdot 19^1.\\\\ \\tau(62244) = 3\\cdot 3\\cdot 2\\cdot 2\\cdot 2 = 72 \\text{ ước nguyên dương}.',
          },
          {
            label: 'Câu c: Chuyển vế & giải phương trình trên $\\mathbb{Z}_{100}$ (4 nghiệm)',
            latex:
              '\\overline{32}x = \\overline{28} \\text{ trong } \\mathbb{Z}_{100}.\\quad d = (32, 100) = 4 \\mid 28 \\implies \\text{có 4 nghiệm.}\\\\ \\text{Rút gọn chia 4: } \\overline{8}x = \\overline{7} \\text{ trong } \\mathbb{Z}_{25}.\\quad (\\overline{8})^{-1} = \\overline{-3} = \\overline{22} \\implies x_0 \\equiv 22\\cdot 7 = 154 \\equiv 4 \\pmod{25}.\\\\ \\text{4 nghiệm: } \\bar{x} \\in \\{\\overline{4},\\; \\overline{29},\\; \\overline{54},\\; \\overline{79}\\}.',
          },
        ],
        finalLatex: 'd=39,\\; (u,v)=(-7,31),\\; e=62244\\; (72\\text{ ước dương}),\\; \\bar{x}\\in\\{\\overline{4},\\overline{29},\\overline{54},\\overline{79}\\}',
      },
      {
        id: 'e2-q4',
        title: 'Câu 4 (1,5 điểm): Sơ đồ Hasse trên $S$ (Chương 6)',
        points: 1.5,
        chapter: 6,
        promptText: 'Cho $S = \\{2, 3, 6, 7, 12, 14, 21, 42, 84\\}$ với quan hệ ước số $\\mid$.',
        promptLatex:
          '\\begin{aligned}&\\text{a) Vẽ sơ đồ Hasse của } (S, \\mid).\\text{ Thứ tự toàn phần hay bán phần? Vì sao?}\\\\&\\text{b) Tìm min, max, tối tiểu, tối đại (nếu có).}\\end{aligned}',
        steps: [
          {
            label: 'a) 12 cạnh trội trực tiếp',
            latex:
              '2\\to 6,\\; 2\\to 14,\\; 3\\to 6,\\; 3\\to 21,\\; 6\\to 12,\\; 6\\to 42,\\; 7\\to 14,\\; 7\\to 21,\\; 12\\to 84,\\; 14\\to 42,\\; 21\\to 42,\\; 42\\to 84.',
          },
          {
            label: 'a) Thứ tự & sơ đồ Hasse trực quan',
            latex: '\\text{Bán phần, vì } 2 \\nmid 3 \\text{ và } 3 \\nmid 2.',
            hasseElements: [2, 3, 6, 7, 12, 14, 21, 42, 84],
          },
          {
            label: 'b) Kết luận 4 phần tử đặc biệt',
            latex:
              '\\text{Tối tiểu: } 2, 3, 7 \\quad|\\quad \\text{Min: Không.} \\\\ \\text{Tối đại: } 84 \\quad|\\quad \\text{Max: } 84 \\text{ (mọi phần tử của } S \\text{ đều chia hết } 84\\text{).}',
          },
        ],
        finalLatex: '\\text{Tối tiểu: } 2,3,7;\\; \\text{Min: Không};\\; \\text{Tối đại = Max = } 84',
      },
      {
        id: 'e2-q5',
        title: 'Câu 5 (2,0 điểm): Quan hệ tương đương lượng giác (Chương 6)',
        points: 2.0,
        chapter: 6,
        promptText: 'Trên tập số thực $\\mathbb{R}$, xét quan hệ:',
        promptLatex: 'x\\mathcal{R}y \\iff \\sin(x + y)\\sin(x - y) = 0.',
        steps: [
          {
            label: 'a) Biến đổi về dạng $f(x) = f(y)$',
            latex:
              '\\sin(x+y)\\sin(x-y) = \\frac{1}{2}(\\cos 2y - \\cos 2x) = \\sin^2 x - \\sin^2 y = 0 \\iff |\\sin x| = |\\sin y|.',
          },
          {
            label: 'a) Chứng minh 3 tính chất tương đương',
            latex:
              '\\begin{aligned}&\\text{Phản xạ: } |\\sin x| = |\\sin x| \\implies x\\mathcal{R}x.\\; (\\forall x \\in \\mathbb{R})\\\\ &\\text{Đối xứng: } |\\sin x| = |\\sin y| \\implies |\\sin y| = |\\sin x| \\implies y\\mathcal{R}x.\\\\ &\\text{Truyền: } |\\sin x| = |\\sin y| \\text{ và } |\\sin y| = |\\sin z| \\implies |\\sin x| = |\\sin z| \\implies x\\mathcal{R}z.\\end{aligned}',
          },
          {
            label: 'b) Xác định lớp tương đương $[a]$ và biện luận theo $a$',
            latex:
              '[a] = \\{x \\in \\mathbb{R} : |\\sin x| = |\\sin a|\\} = \\{\\pm a + k\\pi \\mid k \\in \\mathbb{Z}\\}.\\\\ \\begin{cases} a = m\\pi\\; (m\\in\\mathbb{Z}): & [a] = \\{k\\pi \\mid k \\in \\mathbb{Z}\\} \\\\ a = \\frac{\\pi}{2} + m\\pi: & [a] = \\{\\frac{\\pi}{2} + k\\pi \\mid k \\in \\mathbb{Z}\\} \\\\ a \\ne \\frac{m\\pi}{2}: & [a] = \\{a + k\\pi \\mid k \\in \\mathbb{Z}\\} \\cup \\{-a + k\\pi \\mid k \\in \\mathbb{Z}\\} \\text{ (2 dãy rời nhau)}.\\end{cases}',
          },
        ],
        finalLatex: '[a] = \\{\\pm a + k\\pi \\mid k \\in \\mathbb{Z}\\}',
      },
    ],
  },
];

// Complete Exercise Bank (14 Ch.4 + Counting + Bonus Ch.5, 6, 7)
export const EXERCISE_BANK = [
  // --- Ch.4 Thuần nhất ---
  {
    id: 'ex-4-h1',
    chapter: 4,
    group: 'Thuần nhất',
    title: 'Đệ quy cấp 1 thuần nhất',
    promptLatex: 'a_0 = 2,\\; a_{n+1} = -3a_n \\quad (\\forall n \\ge 0).',
    steps: [
      { label: 'PT đặc trưng', latex: '\\lambda = -3 \\implies a_n = c_1(-3)^n.' },
      { label: 'Thay $a_0 = 2$', latex: 'a_0 = c_1 = 2 \\implies a_n = 2(-3)^n.' },
    ],
    answerLatex: 'a_n = 2(-3)^n',
  },
  {
    id: 'ex-4-h2',
    chapter: 4,
    group: 'Thuần nhất',
    title: 'Cấp 2 thuần nhất (2 nghiệm phân biệt)',
    promptLatex: 'a_0 = 1,\\; a_1 = 0,\\; a_{n+1} = 5a_n - 6a_{n-1} \\quad (\\forall n \\ge 1).',
    steps: [
      { label: 'PT đặc trưng', latex: 'r^2 - 5r + 6 = 0 \\implies r_1 = 2,\\; r_2 = 3 \\implies a_n = c_1 2^n + c_2 3^n.' },
      { label: 'Giải hệ $c_1, c_2$', latex: '\\begin{cases} c_1 + c_2 = 1 \\\\ 2c_1 + 3c_2 = 0 \\end{cases} \\implies c_1 = 3,\\; c_2 = -2.' },
    ],
    answerLatex: 'a_n = 3\\cdot 2^n - 2\\cdot 3^n',
  },
  {
    id: 'ex-4-h3',
    chapter: 4,
    group: 'Thuần nhất',
    title: 'Cấp 2 thuần nhất (nghiệm kép, bẫy $a_1, a_2$)',
    promptLatex: 'a_1 = 6,\\; a_2 = 8,\\; a_{n+2} = 4a_{n+1} - 4a_n \\quad (\\forall n \\ge 1).',
    steps: [
      { label: 'PT đặc trưng', latex: '(r - 2)^2 = 0 \\implies r = 2 \\text{ (kép)} \\implies a_n = (c_1 + c_2 n)2^n.' },
      { label: 'Cẩn thận thay $n = 1$ và $n = 2$', latex: '\\begin{cases} 2(c_1 + c_2) = 6 \\implies c_1 + c_2 = 3 \\\\ 4(c_1 + 2c_2) = 8 \\implies c_1 + 2c_2 = 2 \\end{cases} \\implies c_1 = 4,\\; c_2 = -1.' },
    ],
    answerLatex: 'a_n = (4 - n)2^n',
  },
  // --- Ch.4 Cấp 1 không thuần nhất ---
  {
    id: 'ex-4-c1-1',
    chapter: 4,
    group: 'Cấp 1 không thuần nhất',
    title: 'Cấp 1, cơ số khác nghiệm (bẫy $a_1$)',
    promptLatex: 'a_1 = 13,\\; a_{n+2} = -2a_{n+1} + 5\\cdot 3^{n+1} \\quad (\\forall n \\ge 0).',
    steps: [
      { label: 'Đổi chỉ số về $m = n + 2$', latex: 'a_m + 2a_{m-1} = 5\\cdot 3^{m-1} \\;(\\forall m \\ge 2).' },
      { label: 'Nghiệm thuần nhất & riêng', latex: 'a_m^{(h)} = c(-2)^m;\\quad a_m^{(p)} = A\\cdot 3^m \\implies (3A + 2A)3^{m-1} = 5\\cdot 3^{m-1} \\implies A = 1.' },
      { label: 'Thay $a_1 = 13$', latex: 'a_1 = -2c + 3 = 13 \\implies c = -5 \\implies a_n = -5(-2)^n + 3^n.' },
    ],
    answerLatex: 'a_n = -5(-2)^n + 3^n',
  },
  {
    id: 'ex-4-c1-2',
    chapter: 4,
    group: 'Cấp 1 không thuần nhất',
    title: 'Cấp 1, vế phải đa thức bậc 1 ($\\beta = 1$)',
    promptLatex: 'a_0 = 4,\\; a_{n+1} = 3a_n + 4n - 6 \\quad (\\forall n \\ge 0).',
    steps: [
      { label: 'Dạng nghiệm riêng', latex: 'a_n^{(h)} = c\\cdot 3^n;\\quad \\beta = 1 \\ne 3 \\implies a_n^{(p)} = An + B.' },
      { label: 'Đồng nhất hệ số', latex: '(An + A + B) - 3(An + B) = 4n - 6 \\iff -2An + (A - 2B) = 4n - 6 \\implies A = -2,\\; B = 2.' },
      { label: 'Thay $a_0 = 4$', latex: 'a_0 = c + 2 = 4 \\implies c = 2 \\implies a_n = 2\\cdot 3^n - 2n + 2.' },
    ],
    answerLatex: 'a_n = 2\\cdot 3^n - 2n + 2',
  },
  {
    id: 'ex-4-c1-3',
    chapter: 4,
    group: 'Cấp 1 không thuần nhất',
    title: 'Cấp 1 có cộng hưởng',
    promptLatex: 'a_0 = -7,\\; a_{n+1} = -4a_n - 2(-4)^{n+1}(n - 2) \\quad (\\forall n \\ge 0).',
    steps: [
      { label: 'Viết lại & xét cộng hưởng', latex: 'a_{n+1} + 4a_n = (-2n + 4)(-4)^{n+1}.\\; \\beta = -4 \\text{ trùng nghiệm} \\implies a_n^{(p)} = n(An + B)(-4)^n.' },
      { label: 'Thế vào & chia $(-4)^{n+1}$', latex: '[(n+1)(An+A+B) - n(An+B)] = -2n + 4 \\iff 2An + (A + B) = -2n + 4 \\implies A = -1,\\; B = 5.' },
      { label: 'Thay $a_0 = -7$', latex: 'a_0 = c + 0 = -7 \\implies a_n = (-n^2 + 5n - 7)(-4)^n.' },
    ],
    answerLatex: 'a_n = (-n^2 + 5n - 7)(-4)^n',
  },
  // --- Ch.4 Cấp 2 không thuần nhất ---
  {
    id: 'ex-4-c2-1',
    chapter: 4,
    group: 'Cấp 2 không thuần nhất',
    title: 'Không trùng nghiệm (đa thức bậc 2)',
    promptLatex: 'x_0 = 1,\\; x_1 = 3,\\; 2x_n - 5x_{n-1} + 2x_{n-2} = -n^2 - 2n + 3 \\quad (\\forall n \\ge 2).',
    steps: [
      { label: 'PT đặc trưng', latex: '2r^2 - 5r + 2 = 0 \\implies r_1 = 2,\\; r_2 = \\frac{1}{2}.' },
      { label: 'Nghiệm riêng ($\\beta = 1$ không trùng)', latex: 'x_n^{(p)} = An^2 + Bn + C \\implies -A = -1,\\; 2A - B = -2,\\; 3A + B - C = 3 \\implies A=1, B=4, C=4.' },
      { label: 'Tìm $c_1, c_2$ (chú ý $c_2 = 0$)', latex: 'x_0 = c_1 + c_2 + 4 = 1,\\; x_1 = 2c_1 + \\frac{1}{2}c_2 + 9 = 3 \\implies c_1 = -3,\\; c_2 = 0.' },
    ],
    answerLatex: 'x_n = -3\\cdot 2^n + n^2 + 4n + 4',
  },
  {
    id: 'ex-4-c2-2',
    chapter: 4,
    group: 'Cấp 2 không thuần nhất',
    title: 'Nghiệm kép, không trùng',
    promptLatex: 'a_0 = 4,\\; a_1 = 24,\\; a_{n+2} = 6a_{n+1} - 9a_n - (4n - 17)2^n \\quad (\\forall n \\ge 0).',
    steps: [
      { label: 'PT đặc trưng', latex: '(r - 3)^2 = 0 \\implies r = 3 \\text{ (kép)} \\implies a_n^{(h)} = (c_1 + c_2 n)3^n.' },
      { label: 'Nghiệm riêng ($\\beta = 2$)', latex: 'a_n^{(p)} = (An + B)2^n \\implies An - 4A + B = -4n + 17 \\implies A = -4,\\; B = 1.' },
      { label: 'Tìm $c_1, c_2$', latex: 'a_0 = c_1 + 1 = 4 \\implies c_1 = 3;\\; a_1 = 3(3+c_2) - 6 = 24 \\implies c_2 = 7.' },
    ],
    answerLatex: 'a_n = (3 + 7n)3^n + (-4n + 1)2^n',
  },
  {
    id: 'ex-4-c2-3',
    chapter: 4,
    group: 'Cấp 2 không thuần nhất',
    title: 'Trùng nghiệm đơn ($\\beta = 1$)',
    promptLatex: 'x_0 = 0,\\; x_1 = -5,\\; x_n + 4x_{n-1} - 5x_{n-2} = 12n + 8 \\quad (\\forall n \\ge 2).',
    steps: [
      { label: 'PTĐT & cộng hưởng đơn $\\beta = 1$', latex: 'r^2 + 4r - 5 = 0 \\implies r = 1, -5.\\; x_n^{(p)} = n(An + B) = An^2 + Bn.' },
      { label: 'Đồng nhất hệ số', latex: '12An + (-16A + 6B) = 12n + 8 \\implies A = 1,\\; B = 4 \\implies x_n^{(p)} = n^2 + 4n.' },
      { label: 'Tìm $c_1, c_2$', latex: 'x_0 = c_1 + c_2 = 0,\\; x_1 = c_1 - 5c_2 + 5 = -5 \\implies c_1 = -\\frac{5}{3},\\; c_2 = \\frac{5}{3}.' },
    ],
    answerLatex: 'x_n = -\\frac{5}{3} + \\frac{5}{3}(-5)^n + n^2 + 4n',
  },
  {
    id: 'ex-4-c2-4',
    chapter: 4,
    group: 'Cấp 2 không thuần nhất',
    title: 'Trùng nghiệm kép (nhân $n^2$)',
    promptLatex: 'a_0 = 2,\\; a_1 = 9,\\; a_n = 6a_{n-1} - 9a_{n-2} + n\\cdot 3^{n+1} \\quad (\\forall n \\ge 2).',
    steps: [
      { label: 'PTĐT & cộng hưởng kép $\\beta = 3$', latex: '(r - 3)^2 = 0 \\implies r = 3 \\text{ (kép)}.\\; a_n^{(p)} = n^2(An + B)3^n = (An^3 + Bn^2)3^n.' },
      { label: 'Thế vào & chia $3^n$', latex: '[A(6n - 6) + 2B]3^n = 3n\\cdot 3^n \\implies A = \\frac{1}{2},\\; B = \\frac{3}{2}.' },
      { label: 'Thay $a_0, a_1$', latex: 'a_0 = c_1 = 2;\\; a_1 = 3(2+c_2) + 2\\cdot 3 = 9 \\implies c_2 = -1.' },
    ],
    answerLatex: 'a_n = \\left(2 - n + \\frac{3}{2}n^2 + \\frac{1}{2}n^3\\right)3^n',
  },
  {
    id: 'ex-4-c2-5',
    chapter: 4,
    group: 'Cấp 2 không thuần nhất',
    title: 'Gộp cùng cơ số + trùng nghiệm đơn',
    promptLatex: 'a_0 = 8,\\; a_1 = 5,\\; a_n = a_{n-1} + 6a_{n-2} + 10n(-2)^n - 3(-2)^{n-1}.',
    steps: [
      { label: 'Gộp cùng cơ số $(-2)^n$', latex: '10n(-2)^n - 3(-2)^{n-1} = \\left(10n + \\frac{3}{2}\\right)(-2)^n.' },
      { label: 'PTĐT & cộng hưởng đơn $\\beta = -2$', latex: 'r^2 - r - 6 = 0 \\implies r_1 = 3, r_2 = -2.\\; a_n^{(p)} = n(An + B)(-2)^n.' },
      { label: 'Đồng nhất & thay $a_0, a_1$', latex: 'A = 2,\\; B = 5;\\quad c_1 = 7,\\; c_2 = 1 \\implies a_n = 7\\cdot 3^n + (2n^2 + 5n + 1)(-2)^n.' },
    ],
    answerLatex: 'a_n = 7\\cdot 3^n + (2n^2 + 5n + 1)(-2)^n',
  },
  // --- Ch.4 Tính tổng S_n ---
  {
    id: 'ex-4-s1',
    chapter: 4,
    group: 'Tính tổng $S_n$',
    title: 'Tổng có cơ số $6$',
    promptLatex: 'S_n = \\sum_{k=0}^n (30k - 4)6^k \\quad (n \\ge 0).',
    steps: [
      { label: 'Lập HTĐQ cấp 1', latex: 'S_0 = -4;\\quad S_n - S_{n-1} = (30n - 4)6^n.' },
      { label: 'Nghiệm riêng $S_n^{(p)} = (An + B)6^n$', latex: '\\frac{5}{6}An + \\left(\\frac{1}{6}A + \\frac{5}{6}B\\right) = 30n - 4 \\implies A = 36,\\; B = -12.' },
      { label: 'Thay $S_0 = -4$', latex: 'c - 12 = -4 \\implies c = 8 \\implies S_n = 8 + (36n - 12)6^n.' },
    ],
    answerLatex: 'S_n = 8 + (36n - 12)6^n',
  },
  {
    id: 'ex-4-s2',
    chapter: 4,
    group: 'Tính tổng $S_n$',
    title: 'Tổng bậc 2 nhân $2^k$',
    promptLatex: 'S_n = \\sum_{k=1}^n k(k + 1)2^k \\quad (n \\ge 1).',
    steps: [
      { label: 'Lập HTĐQ cấp 1', latex: 'S_1 = 4;\\quad S_n - S_{n-1} = (n^2 + n)2^n.' },
      { label: 'Nghiệm riêng $(An^2 + Bn + C)2^n$', latex: 'A = 2,\\; B = -2,\\; C = 4 \\implies S_n^{(p)} = (2n^2 - 2n + 4)2^n.' },
      { label: 'Thay $S_1 = 4$', latex: 'c + 4\\cdot 2 = 4 \\implies c = -4 \\implies S_n = -4 + (2n^2 - 2n + 4)2^n.' },
    ],
    answerLatex: 'S_n = -4 + (2n^2 - 2n + 4)2^n',
  },
  {
    id: 'ex-4-s3',
    chapter: 4,
    group: 'Tính tổng $S_n$',
    title: 'Tổng lập phương đầu tiên',
    promptLatex: 'S_n = 1^3 + 2^3 + \\dots + n^3 \\quad (n \\ge 1).',
    steps: [
      { label: 'Lập HTĐQ & cộng hưởng $\\beta = 1$', latex: 'S_1 = 1;\\; S_n - S_{n-1} = n^3 \\implies S_n^{(p)} = n(An^3+Bn^2+Cn+D).' },
      { label: 'Đồng nhất & thay $S_1 = 1$', latex: 'A = \\frac{1}{4}, B = \\frac{1}{2}, C = \\frac{1}{4}, D = 0, c = 0 \\implies S_n = \\left(\\frac{n(n+1)}{2}\\right)^2.' },
    ],
    answerLatex: 'S_n = \\frac{n^2(n+1)^2}{4}',
  },
  {
    id: 'ex-4-cnt',
    chapter: 4,
    group: 'Đếm cơ bản',
    title: 'Lát gạch $2\\times n$ & chuỗi bit không chứa `00` / `000`',
    promptLatex: '\\text{Lập HTĐQ cho bài toán lát gạch } 2\\times n \\text{ và chuỗi bit dài } n \\text{ không chứa } 00 \\text{ (hoặc } 000\\text{).}',
    steps: [
      { label: 'Lát gạch $2\\times n$ bằng viên $1\\times 2$', latex: 'a_n = a_{n-1} + a_{n-2}\\; (\\text{viên cuối dọc hoặc 2 viên ngang}),\\; a_1 = 1,\\; a_2 = 2.' },
      { label: 'Chuỗi nhị phân không chứa `00`', latex: 'a_n = a_{n-1} + a_{n-2}\\; (\\text{đuôi } 1 \\text{ hoặc } 10),\\; a_1 = 2,\\; a_2 = 3.' },
      { label: 'Chuỗi nhị phân không chứa `000`', latex: 'a_n = a_{n-1} + a_{n-2} + a_{n-3}\\; (\\text{đuôi } 1,\\; 10,\\; 100),\\; a_1 = 2,\\; a_2 = 4,\\; a_3 = 7.' },
    ],
    answerLatex: '\\text{Chia theo đuôi loại trừ lẫn nhau!}',
  },
  // --- Ch.5, 6, 7 bổ sung ---
  {
    id: 'ex-5-big',
    chapter: 5,
    group: 'Euclide số lớn',
    title: 'Luyện bấm máy `÷R` với số 6-7 chữ số',
    promptLatex: 'm = 1035767,\\quad n = 321133.\\; \\text{Tìm } d = (m, n),\\; r, s,\\; e = [m, n],\\; u, v.',
    steps: [
      { label: 'Các dòng chia có dư', latex: '1035767 = 3\\cdot 321133 + 72368;\\; 321133 = 4\\cdot 72368 + 31661;\\; 72368 = 2\\cdot 31661 + 9046;\\; 31661 = 3\\cdot 9046 + 4523;\\; 9046 = 2\\cdot 4523 + 0.' },
      { label: 'Kết quả truy ngược & đổi chéo', latex: 'd = 4523 = (-31)m + 100n;\\quad \\frac{m}{n} = \\frac{229}{71};\\quad e = 73539457;\\quad u = 100,\\; v = -31.' },
    ],
    answerLatex: 'd=4523,\\; r=-31,\\; s=100,\\; u=100,\\; v=-31',
  },
  {
    id: 'ex-5-cong2',
    chapter: 5,
    group: 'Đồng dư $\\mathbb{Z}_n$',
    title: 'Đồng dư #2 trong $\\mathbb{Z}_8$',
    promptLatex: '3\\bar{x} + \\bar{7} = \\bar{4} \\text{ trong } \\mathbb{Z}_8.',
    steps: [
      { label: 'Chuyển vế', latex: '3\\bar{x} = \\overline{4 - 7} = \\overline{-3} = \\overline{5} \\text{ trong } \\mathbb{Z}_8.' },
      { label: 'Tìm nghịch đảo & nhân hai vế', latex: '3\\cdot 3 = 9 \\equiv 1 \\pmod 8 \\implies (\\bar{3})^{-1} = \\bar{3} \\implies \\bar{x} = \\bar{3}\\cdot \\bar{5} = \\overline{15} = \\bar{7}.' },
    ],
    answerLatex: '\\bar{x} = \\bar{7}',
  },
  {
    id: 'ex-6-hasse2',
    chapter: 6,
    group: 'Sơ đồ Hasse',
    title: 'Hasse #2 (có min nhưng không có max)',
    promptLatex: 'T = \\{1, 2, 5, 6, 9, 12, 15, 20, 30\\} \\text{ với quan hệ chia hết } \\mid.',
    steps: [
      { label: '10 cạnh trội trực tiếp', latex: '1\\to 2,\\; 1\\to 5,\\; 1\\to 9,\\; 2\\to 6,\\; 2\\to 20,\\; 5\\to 15,\\; 5\\to 20,\\; 6\\to 12,\\; 6\\to 30,\\; 15\\to 30.' },
      { label: 'Sơ đồ & kết luận', latex: '\\text{Tối tiểu = Min = } 1;\\quad \\text{Tối đại: } 9, 12, 20, 30;\\quad \\text{Max: Không.}', hasseElements: [1, 2, 5, 6, 9, 12, 15, 20, 30] },
    ],
    answerLatex: '\\text{Min} = 1;\\; \\text{Max: Không};\\; \\text{Tối đại: } 9,12,20,30',
  },
  {
    id: 'ex-7-v2',
    chapter: 7,
    group: 'Karnaugh biến thể',
    title: 'Biến thể 2 đề gốc (3 đa thức tối tiểu tương đương!)',
    promptLatex: 'f(x, y, z, t) = x\\bar{y}\\bar{z} \\vee \\bar{x}z\\bar{t} \\vee \\bar{x}\\bar{y}zt \\vee xyz\\bar{t} \\vee x\\bar{y}zt.',
    steps: [
      { label: '7 ô bằng 1 & bảng $Kar(f)$', latex: '\\{0010,\\; 0011,\\; 0110,\\; 1000,\\; 1001,\\; 1011,\\; 1110\\}.', karnaughMinterms: [2, 3, 6, 8, 9, 11, 14] },
      { label: '6 tế bào lớn (chỉ có 2 bắt buộc)', latex: '\\text{EPI: } yz\\bar{t},\\; x\\bar{y}\\bar{z}.\\quad \\text{Khác: } \\bar{y}zt\\; (\\text{quấn vòng!}),\\; \\bar{x}z\\bar{t},\\; \\bar{x}\\bar{y}z,\\; x\\bar{y}t.' },
      { label: '3 công thức đa thức tối tiểu (đều 4 cụm)', latex: 'f_1 = yz\\bar{t} \\vee x\\bar{y}\\bar{z} \\vee \\bar{y}zt \\vee \\bar{x}z\\bar{t} \\\\ f_2 = yz\\bar{t} \\vee x\\bar{y}\\bar{z} \\vee \\bar{y}zt \\vee \\bar{x}\\bar{y}z \\\\ f_3 = yz\\bar{t} \\vee x\\bar{y}\\bar{z} \\vee \\bar{x}\\bar{y}z \\vee x\\bar{y}t.' },
    ],
    answerLatex: '3 \\text{ đa thức tối tiểu (đều 4 cụm)}',
  },
];

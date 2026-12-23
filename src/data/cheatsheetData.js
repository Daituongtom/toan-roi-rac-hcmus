// Verified cheatsheet content, 6 deadly traps checklist, and 5-hour sprint roadmap.
// Zero em-dashes; every mathematical expression wrapped in $...$ for crisp KaTeX rendering.

export const CHAPTER_META = [
  {
    id: 4,
    code: 'Ch.4',
    title: 'Hệ thức đệ quy',
    weight: '1,5 - 2,0 điểm',
    summary: 'Cấp 1, cấp 2 không thuần nhất, cộng hưởng, tính tổng $S_n$ và đếm cơ bản.',
    color: 'indigo',
    milestones: [
      { id: 'c4-m1', label: 'Nắm chắc PT đặc trưng (2 nghiệm phân biệt & nghiệm kép)' },
      { id: 'c4-m2', label: 'Thuộc quy tắc nhân $n$ hoặc $n^2$ khi cơ số trùng nghiệm (cộng hưởng)' },
      { id: 'c4-m3', label: 'Luyện 1 câu cấp 2 có cộng hưởng + gộp cùng cơ số' },
      { id: 'c4-m4', label: 'Luyện 1 câu tính tổng $S_n$ và xem lại đếm chuỗi bit/lát gạch' },
    ],
  },
  {
    id: 5,
    code: 'Ch.5',
    title: 'Số nguyên & Đồng dư',
    weight: '2,5 - 3,5 điểm',
    summary: 'Euclide ngược, đổi chéo $u/v$, phương trình trên $\\mathbb{Z}_n$, đếm ước số, đổi cơ số & Fermat.',
    color: 'sky',
    milestones: [
      { id: 'c5-m1', label: 'Làm trơn tru Euclide chia tới dư 0 và thế ngược giữ nguyên $m, n$' },
      { id: 'c5-m2', label: 'Nhớ mẹo đổi chéo $u = s, v = r$ (và xử lý dấu âm)' },
      { id: 'c5-m3', label: 'Giải thành thạo $\\bar{a}x = \\bar{b}$ trên $\\mathbb{Z}_n$ (cả $d = 1$ và $d > 1$)' },
      { id: 'c5-m4', label: 'Phân biệt ước dương vs ước nguyên (nhân 2) & ước chia hết cho $k$' },
    ],
  },
  {
    id: 6,
    code: 'Ch.6',
    title: 'Quan hệ & Sơ đồ Hasse',
    weight: '3,0 - 4,0 điểm',
    summary: 'Ma trận 4 tính chất, lớp tương đương $[a]$, sơ đồ Hasse, min/max vs tối tiểu/tối đại.',
    color: 'emerald',
    milestones: [
      { id: 'c6-m1', label: 'Phân biệt số quan hệ $2^{|A|\\cdot|B|}$ và kiểm tra ánh xạ' },
      { id: 'c6-m2', label: 'Xét 4 tính chất trên ma trận 0/1 và nêu đúng phản ví dụ' },
      { id: 'c6-m3', label: 'Vẽ tay 2 sơ đồ Hasse không thừa cạnh bắc cầu' },
      { id: 'c6-m4', label: 'Chứng minh quan hệ tương đương và biện luận lớp $[a]$ theo tham số' },
    ],
  },
  {
    id: 7,
    code: 'Ch.7',
    title: 'Hàm Boole & Karnaugh',
    weight: '2,0 điểm',
    summary: 'Bảng $Kar(f)$ 4 biến mã Gray, tế bào lớn, quấn biên/4 góc và đa thức tối tiểu.',
    color: 'amber',
    milestones: [
      { id: 'c7-m1', label: 'Thuộc thứ tự mã Gray bắt buộc: `00 - 01 - 11 - 10`' },
      { id: 'c7-m2', label: 'Phân biệt tế bào lớn (PI) và tế bào lớn bắt buộc (EPI)' },
      { id: 'c7-m3', label: 'Luyện 3 bảng có quấn biên trái-phải, trên-dưới hoặc 4 góc' },
      { id: 'c7-m4', label: 'Tránh bẫy khoanh nhầm ô 0 khi quấn vòng' },
    ],
  },
];

export const DEADLY_TRAPS = [
  {
    id: 'trap-1',
    chapter: 'Ch.4',
    title: 'Thay $a_0, a_1$ vào $a_n^{(h)}$ hoặc quên cộng hưởng $n, n^2$',
    detail:
      'Phải cộng đủ $a_n = a_n^{(h)} + a_n^{(p)}$ trước rồi mới thay điều kiện đầu. Khi cơ số $\\beta$ trùng nghiệm đơn thì nhân $n$, trùng nghiệm kép thì nhân $n^2$. Kiểm tra kỹ đề cho $(a_0, a_1)$ hay $(a_1, a_2)$.',
    latex: 'a_n^{(p)} = n^m Q_r(n)\\beta^n,\\quad a_n = a_n^{(h)} + a_n^{(p)}',
  },
  {
    id: 'trap-2',
    chapter: 'Ch.5',
    title: 'Quên nhân 2 khi đề hỏi "số ước nguyên"',
    detail:
      'Công thức $\\tau(A)$ chỉ đếm ước nguyên dương. Nếu đề hỏi "ước số nguyên" (bao gồm cả âm lẫn dương), bắt buộc phải nhân 2. Ngoài ra khi đếm ước dương chia hết cho $d$, phải kiểm tra $A$ có chứa đủ các thừa số nguyên tố của $d$ không.',
    latex: '\\text{Ước nguyên} = 2\\cdot \\tau(A) = 2\\prod (k_i + 1)',
  },
  {
    id: 'trap-3',
    chapter: 'Ch.5',
    title: 'Nhầm hệ số $(u, v)$ khi viết $\\frac{1}{e} = \\frac{u}{m} + \\frac{v}{n}$',
    detail:
      'Từ $d = rm + sn$ chia cả hai vế cho $mn$ sẽ bị ĐỔI CHÉO mẫu số: $r$ đi với $n$, $s$ đi với $m$! Do đó $u = s, v = r$ (và đảo dấu cả hai nếu $m\\cdot n < 0$).',
    latex: '\\frac{d}{mn} = \\frac{r}{n} + \\frac{s}{m} \\iff \\frac{1}{e} = \\frac{s}{m} + \\frac{r}{n}',
  },
  {
    id: 'trap-4',
    chapter: 'Ch.5',
    title: 'Có $d$ nghiệm trên $\\mathbb{Z}_n$ nhưng chỉ ghi 1 nghiệm',
    detail:
      'Khi giải $\\bar{a}x = \\bar{b}$ trong $\\mathbb{Z}_n$, tính $d = (a, n)$. Nếu $d > 1$ và $d \\mid b$ thì rút gọn chia cả $a, b, n$ cho $d$ để tìm $x_0$, sau đó PHẢI liệt kê đủ $d$ nghiệm $x_k = x_0 + k(n/d)$.',
    latex: 'x_k = x_0 + k\\frac{n}{d},\\quad k = 0, 1, \\dots, d-1',
  },
  {
    id: 'trap-5',
    chapter: 'Ch.6',
    title: 'Đếm sai số quan hệ & nhầm min/max với tối tiểu/tối đại',
    detail:
      'Số quan hệ từ $A$ đến $B$ là $2^{|A|\\cdot|B|}$, không phải $|A|\\cdot|B|$. Trên sơ đồ Hasse, nếu có từ 2 phần tử tối tiểu trở lên thì KHÔNG có min; có từ 2 tối đại trở lên thì KHÔNG có max. Không vẽ thừa cạnh bắc cầu.',
    latex: '|\\mathcal{P}(A\\times B)| = 2^{|A|\\cdot|B|}',
  },
  {
    id: 'trap-6',
    chapter: 'Ch.7',
    title: 'Sai thứ tự mã Gray & bẫy quấn vòng chứa ô 0',
    detail:
      'Nhãn hàng ($xy$) và cột ($zt$) bắt buộc là `00 - 01 - 11 - 10` (không phải `00 - 01 - 10 - 11`). Chỉ được quấn biên/4 góc khi MỌI ô trong nhóm đều bằng 1 (bẫy điển hình: $\\bar{y}zt$ chứa ô `0011 = 0`).',
    latex: '00 \\to 01 \\to 11 \\to 10 \\quad (\\text{kích thước } 2^k)',
  },
];

export const SPRINT_ROADMAP = [
  {
    id: 'sp-1',
    slot: 'Tiếng 1 (60p)',
    chapter: 'Chương 5',
    title: 'Euclide ngược, đồng dư $\\mathbb{Z}_n$, đếm ước & bổ sung',
    tasks: [
      'Tự giải 2 câu Euclide ngược (giữ nguyên $m, n$, suy ra $u, v$)',
      'Làm 1 câu phân tích thừa số + đếm ước dương chia hết cho $k$',
      'Lướt 10 phút mẹo đổi cơ số 8/16 sang hệ 2 và Fermat nhỏ',
    ],
  },
  {
    id: 'sp-2',
    slot: 'Tiếng 2 (60p)',
    chapter: 'Chương 6',
    title: 'Ma trận 4 tính chất, sơ đồ Hasse & tương đương',
    tasks: [
      'Vẽ tay 2 sơ đồ Hasse (tránh thừa cạnh bắc cầu, chốt min/max/tối tiểu/tối đại)',
      'Làm 1 câu phương trình trên $\\mathbb{Z}_n$ (trường hợp $d > 1$ có nhiều nghiệm)',
      'Làm 1 câu ma trận 4 tính chất + 1 câu tương đương biện luận $[a]$',
    ],
  },
  {
    id: 'sp-3',
    slot: 'Tiếng 3 (45p)',
    chapter: 'Chương 7',
    title: 'Biểu đồ Karnaugh 4 biến có quấn biên',
    tasks: [
      'Tập khoanh 3 bảng Karnaugh 4 biến trong Lab 4',
      'Soát kỹ quấn biên trái-phải, trên-dưới và 4 góc',
      'Liệt kê đủ PI, EPI trước khi chốt đa thức tối tiểu',
    ],
  },
  {
    id: 'sp-4',
    slot: '45 phút tiếp',
    chapter: 'Chương 4',
    title: 'Đệ quy cấp 2 cộng hưởng & tính tổng $S_n$',
    tasks: [
      'Chốt 1 câu cấp 2 có cộng hưởng (nhân $n$ hoặc $n^2$)',
      'Chốt 1 câu gộp cùng cơ số và 1 câu tính tổng $S_n$',
      'Đọc lướt dạng đếm chuỗi bit không chứa `00` / lát gạch $2\\times n$',
    ],
  },
  {
    id: 'sp-5',
    slot: 'Tiếng cuối (90p)',
    chapter: 'Thi thử',
    title: 'Bấm giờ 90 phút làm trọn Đề Thi Thật 1',
    tasks: [
      'Không mở tài liệu, bật đồng hồ 90 phút làm ra giấy',
      'Mở lời giải từng bước để chấm sát điểm tự luận',
      'Ghi lại mọi lỗi tính nhầm dấu, nhầm chỉ số trước giờ vào phòng thi',
    ],
  },
];

export const CHEATSHEET_SECTIONS = [
  {
    id: 'ch4',
    tabLabel: 'Ch.4: Đệ quy',
    weight: '1,5 - 2,0 điểm',
    title: 'Hệ thức đệ quy tuyến tính hệ số hằng',
    blocks: [
      {
        heading: '1. Phương trình thuần nhất bậc 1 & bậc 2',
        formulas: [
          {
            label: 'Cấp 1: $a_{n+1} = \\lambda a_n$',
            latex: 'a_n = c_1 \\lambda^n',
          },
          {
            label: 'Cấp 2: $a_{n+2} + p a_{n+1} + q a_n = 0 \\implies$ PTĐT: $r^2 + pr + q = 0$',
            latex:
              '\\begin{cases} r_1 \\ne r_2: & a_n^{(h)} = c_1 r_1^n + c_2 r_2^n \\\\ r_1 = r_2 = r_0: & a_n^{(h)} = (c_1 + c_2 n) r_0^n \\end{cases}',
          },
        ],
      },
      {
        heading: '2. Nghiệm riêng cho vế phải 1 cụm $f_n = P_r(n) \\cdot \\alpha^n$',
        formulas: [
          {
            label: '$\\alpha$ không là nghiệm PTĐT ($m = 0$)',
            latex: 'a_n^{(p)} = Q_r(n) \\cdot \\alpha^n',
          },
          {
            label: '$\\alpha$ là nghiệm đơn PTĐT ($m = 1$)',
            latex: 'a_n^{(p)} = n \\cdot Q_r(n) \\cdot \\alpha^n',
          },
          {
            label: '$\\alpha$ là nghiệm kép PTĐT ($m = 2$)',
            latex: 'a_n^{(p)} = n^2 \\cdot Q_r(n) \\cdot \\alpha^n',
          },
          {
            label: 'Chọn đa thức tổng quát $Q_r(n)$ theo bậc $r$',
            latex: 'r=0 \\to A;\\quad r=1 \\to An + B;\\quad r=2 \\to An^2 + Bn + C',
          },
        ],
        tip: 'Mẹo gộp cùng cơ số: nếu vế phải có dạng $10n(-2)^n - 3(-2)^{n-1}$, viết $(-2)^{n-1} = (-\\frac{1}{2})(-2)^n$ để gộp thành $(10n + \\frac{3}{2})(-2)^n$ trước khi gọi nghiệm riêng.',
      },
      {
        heading: '3. Dạng tính tổng $S_n$ & Bài toán đếm cơ bản',
        formulas: [
          {
            label: 'Tổng $S_n = \\sum u_k$',
            latex: 'S_n - S_{n-1} = u_n,\\quad \\text{kèm } S_0 = u_0 \\text{ (hoặc } S_1 = u_1\\text{)}',
          },
          {
            label: 'Lát gạch $2 \\times n$ (bằng gạch $1 \\times 2$)',
            latex: 'a_n = a_{n-1} + a_{n-2},\\quad a_1 = 1,\\; a_2 = 2',
          },
          {
            label: 'Chuỗi nhị phân độ dài $n$ không chứa `00` / `000`',
            latex:
              '\\text{Không 00: } a_n = a_{n-1} + a_{n-2}\\; (a_1=2, a_2=3);\\quad \\text{Không 000: } a_n = a_{n-1}+a_{n-2}+a_{n-3}',
          },
        ],
        tip: 'Phạm vi bỏ qua để tối ưu 90 phút: vế phải là tổng nhiều cụm khác cơ số hoàn toàn.',
      },
    ],
    templateSteps: [
      'Viết HTĐQ thuần nhất tương ứng, lập PT đặc trưng và giải ra nghiệm tổng quát $a_n^{(h)}$.',
      'Xác định cơ số $\\alpha$, bậc $r$ từ vế phải; kiểm tra cộng hưởng với nghiệm PTĐT để đặt đúng dạng $a_n^{(p)}$.',
      'Thế $a_n^{(p)}$ vào PT không thuần nhất, chia cả hai vế cho $\\alpha^n$, đồng nhất hệ số tìm $A, B, C$.',
      'Viết nghiệm tổng quát $a_n = a_n^{(h)} + a_n^{(p)}$, thay điều kiện ban đầu tìm $c_1, c_2$ rồi kết luận.',
    ],
    traps: [
      'Thay điều kiện ban đầu $a_0, a_1$ vào $a_n^{(h)}$ thay vì $a_n = a_n^{(h)} + a_n^{(p)}$.',
      'Quên nhân thêm $n$ hoặc $n^2$ khi cơ số $\\alpha$ trùng nghiệm PTĐT.',
      'Nhầm dấu khi đồng nhất hệ số hoặc đọc nhầm đề cho $(a_1, a_2)$ thay vì $(a_0, a_1)$.',
    ],
  },
  {
    id: 'ch5',
    tabLabel: 'Ch.5: Số nguyên',
    weight: '2,5 - 3,5 điểm',
    title: 'Thuật toán Euclide, Đồng dư $\\mathbb{Z}_n$ & Đếm ước số',
    blocks: [
      {
        heading: '1. Thuật toán Euclide & Mẹo đổi chéo $u, v$',
        formulas: [
          {
            label: 'Chia liên tiếp, dừng ngay khi số dư bằng 0 ($d$ là số dư khác 0 cuối cùng)',
            latex: 'd = (m, n),\\quad e = [m, n] = \\frac{|mn|}{d},\\quad \\frac{m}{n} = \\frac{m/d}{n/d}',
          },
          {
            label: 'Truy ngược giữ nguyên $m, n$ (tuyệt đối không nhân bung làm mất $m, n$)',
            latex: 'd = r\\cdot m + s\\cdot n \\xrightarrow{\\text{chia } mn} \\frac{d}{mn} = \\frac{r}{n} + \\frac{s}{m} \\iff \\frac{1}{e} = \\frac{s}{m} + \\frac{r}{n}',
          },
        ],
        tip: 'Nếu $m, n$ cùng dương thì $u = s, v = r$ (đổi chéo so với $r, s$!). Nếu $m\\cdot n < 0$ thì vì $e = |mn|/d$ nên phải đổi dấu cả hai: $u = -s, v = -r$.',
      },
      {
        heading: '2. Phương trình bậc nhất trên $\\mathbb{Z}_k$: $\\bar{a}x = \\bar{b}$',
        formulas: [
          {
            label: 'Đặt $d = (a, k)$ và xét 3 trường hợp',
            latex:
              '\\begin{cases} d \\nmid b: & \\text{vô nghiệm} \\\\ d = 1: & \\text{1 nghiệm duy nhất } \\bar{x} = (\\bar{a})^{-1}\\bar{b} \\\\ d \\mid b\\; (d>1): & \\text{chia } a,b,k \\text{ cho } d,\\text{ liệt kê } d \\text{ nghiệm } x_0 + j\\frac{k}{d} \\end{cases}',
          },
          {
            label: 'Tìm nghịch đảo từ kết quả Euclide',
            latex: 'r\\cdot k + s\\cdot a = 1 \\implies (\\bar{a})^{-1} = \\bar{s} \\text{ trong } \\mathbb{Z}_k',
          },
        ],
        tip: 'Phân biệt rõ phép nhân với nghịch đảo trong $\\mathbb{Z}_k$ với phép chia lấy dư thông thường. Nhớ quy về đại diện chuẩn trong $\\{0, 1, \\dots, k-1\\}$.',
      },
      {
        heading: '3. Phân tích thừa số nguyên tố & Đếm ước số',
        formulas: [
          {
            label: 'Với $|A| = p_1^{k_1} p_2^{k_2} \\dots p_t^{k_t}$',
            latex: '\\tau(A) = (k_1+1)(k_2+1)\\cdots(k_t+1) \\quad (\\text{ước nguyên dương})',
          },
          {
            label: 'Số ước nguyên (cả âm và dương)',
            latex: '\\text{Số ước nguyên} = 2\\cdot \\tau(A)',
          },
          {
            label: 'Số ước dương chia hết cho $d = p_1^{a_1}\\dots p_t^{a_t}$',
            latex: '\\prod_{i=1}^t (k_i - a_i + 1) \\quad (\\text{bằng 0 nếu có } a_i > k_i)',
          },
          {
            label: 'Số ước nguyên thủy (unitary: $(u, A/u) = 1$)',
            latex: '2^t \\text{ ước dương (mỗi thừa số chỉ chọn mũ 0 hoặc } k_i\\text{)}',
          },
        ],
      },
    ],
    templateSteps: [
      'Ghi rõ từng dòng phép chia có dư $a = q\\cdot b + r$ cho tới khi dư 0, kết luận $d = (m, n)$.',
      'Thế ngược từ dòng áp chót lên dòng đầu, giữ nguyên ký hiệu/hệ số $m, n$ để ra $d = rm + sn$.',
      'Rút gọn phân số $m/n$ (xử lý dấu âm về mẫu dương), tính $e = [m, n]$ và chia cả 2 vế cho $mn$ suy ra $u, v$.',
      'Với đồng dư $\\mathbb{Z}_k$, luôn tính $d = (a, k)$ trước; kết luận đủ $d$ nghiệm nếu $d > 1$ và $d \\mid b$.',
    ],
    traps: [
      'Nhân bung làm mất hệ số $m, n$ khi truy ngược Euclide.',
      'Quên đổi chéo $u = s, v = r$ hoặc sai dấu khi $m, n$ âm.',
      'Quên nhân 2 khi đề hỏi số ước NGUYÊN.',
      'Cộng nhầm số mũ khi đếm ước dương chia hết cho $k$ (phải trừ $a_i$ trong $k$ trước rồi mới cộng 1).',
    ],
  },
  {
    id: 'ch6',
    tabLabel: 'Ch.6: Quan hệ',
    weight: '3,0 - 4,0 điểm',
    title: 'Quan hệ hai ngôi, Lớp tương đương & Sơ đồ Hasse',
    blocks: [
      {
        heading: '1. Khái niệm nền tảng & 4 tính chất trên ma trận $M_{\\mathcal{R}}$',
        formulas: [
          {
            label: 'Số quan hệ từ $A$ đến $B$ (mỗi quan hệ là tập con của $A \\times B$)',
            latex: '2^{|A|\\cdot |B|} \\quad (\\text{VD: } |A|=|B|=3 \\implies 2^9 = 512,\\text{ không phải } 9)',
          },
          {
            label: 'Điều kiện ánh xạ / hàm số từ $A$ vào $B$',
            latex: '\\forall x \\in A,\\; \\exists! y \\in B : (x, y) \\in f',
          },
          {
            label: '4 tính chất trên $M_{\\mathcal{R}} = [a_{ij}]$',
            latex:
              '\\text{PX: } a_{ii}=1 \\;|\\; \\text{ĐX: } M_R = M_R^T \\;|\\; \\text{PĐX: } (i\\ne j, a_{ij}=1 \\Rightarrow a_{ji}=0) \\;|\\; \\text{Truyền: } a_{ij}=a_{jk}=1 \\Rightarrow a_{ik}=1',
          },
        ],
        tip: 'Quan hệ tương đương = PX + ĐX + Truyền. Quan hệ thứ tự = PX + PĐX + Truyền. Tính chất nào SAI phải nêu đúng 1 phản ví dụ cụ thể.',
      },
      {
        heading: '2. Quan hệ tương đương & Lớp tương đương $[a]$',
        formulas: [
          {
            label: 'Định nghĩa lớp tương đương',
            latex: '[a] = \\{x \\in S \\mid x\\mathcal{R}a\\}',
          },
          {
            label: 'Mẹo biến đổi dạng lượng giác',
            latex: '\\sin(x+y)\\sin(x-y) = 0 \\iff \\sin^2 x - \\sin^2 y = 0 \\iff |\\sin x| = |\\sin y|',
          },
        ],
        tip: 'Mọi quan hệ viết được về dạng $f(x) = f(y)$ đều tự động là quan hệ tương đương (PX, ĐX, Truyền nhờ tính chất dấu bằng). Khi tìm $[a]$, luôn biện luận các giá trị đặc biệt của tham số $a$.',
      },
      {
        heading: '3. Sơ đồ Hasse cho $(T, \\mid)$ & 4 phần tử đặc biệt',
        formulas: [
          {
            label: 'Trội trực tiếp $x \\to y$ trong $(T, \\mid)$',
            latex: 'x \\mid y,\\; x \\ne y,\\text{ và } \\nexists z \\in T : x \\mid z \\mid y,\\; x \\ne z \\ne y',
          },
          {
            label: 'Phân biệt Tối tiểu/Min và Tối đại/Max',
            latex:
              '\\text{Min duy nhất} \\iff \\text{chỉ có 1 tối tiểu (hữu hạn)};\\quad \\text{Max duy nhất} \\iff \\text{chỉ có 1 tối đại (hữu hạn)}',
          },
        ],
        tip: 'Mẹo kiểm tra cạnh nhanh: tính thương $y/x$ phải là số nguyên và không tách được qua phần tử trung gian trong $T$. Tránh nối nhầm kiểu $2 \\to 3$ hoặc nối thừa $2 \\to 12$ khi đã có $2 \\to 4 \\to 12$.',
      },
    ],
    templateSteps: [
      'Với tập hữu hạn nhỏ: liệt kê đủ cặp $\\mathcal{R}$, viết ma trận $M_{\\mathcal{R}}$ dạng 0/1, kết luận từng tính chất (nếu Không phải chỉ rõ phản ví dụ).',
      'Với Hasse: liệt kê các cặp trội trực tiếp, vẽ các tầng từ dưới lên (phần tử nhỏ ở dưới), nêu rõ bán phần hay toàn phần kèm cặp không so sánh được.',
      'Chốt riêng đủ 4 mục: tối tiểu, min (nhỏ nhất), tối đại, max (lớn nhất). Nếu không có ghi rõ "Không".',
      'Với tương đương có tham số $a$: biến đổi về dạng gọn, xét riêng trường hợp các nghiệm trùng nhau khi biện luận $[a]$.',
    ],
    traps: [
      'Nhầm số quan hệ là $|A|\\cdot|B|$ thay vì $2^{|A|\\cdot|B|}$.',
      'Vẽ thừa cạnh bắc cầu trên sơ đồ Hasse hoặc nối hai số không chia hết.',
      'Nhầm tối tiểu là min khi có nhiều phần tử tối tiểu.',
      'Quên biện luận trường hợp đặc biệt của lớp tương đương $[a]$ (vd $a = k\\pi$, $a = \\frac{\\pi}{2} + k\\pi$).',
    ],
  },
  {
    id: 'ch7',
    tabLabel: 'Ch.7: Karnaugh',
    weight: '2,0 điểm',
    title: 'Hàm Boole & Biểu đồ Karnaugh 4 biến',
    blocks: [
      {
        heading: '1. Cấu trúc bảng $Kar(f)$ 4 biến bắt buộc',
        formulas: [
          {
            label: 'Thứ tự mã Gray cho hàng ($xy$) và cột ($zt$)',
            latex: '\\texttt{00} \\quad \\texttt{01} \\quad \\texttt{11} \\quad \\texttt{10}',
          },
          {
            label: 'Kích thước tế bào hợp lệ (chỉ chứa toàn số 1)',
            latex: '|C| \\in \\{1, 2, 4, 8, 16\\} = 2^k',
          },
        ],
        tip: 'Hai ô kề nhau theo mã Gray chỉ khác đúng 1 bit. Hàng `00` kề hàng `10`, cột `00` kề cột `10`, và 4 ô ở 4 góc bảng tạo thành 1 tế bào cỡ 4 ($\\bar{y}\\bar{t}$).',
      },
      {
        heading: '2. Phân loại tế bào lớn & Đa thức tối tiểu',
        formulas: [
          {
            label: 'Tế bào lớn (Prime Implicant)',
            latex: '\\text{Không nằm gọn trong bất kỳ tế bào hợp lệ nào lớn hơn}',
          },
          {
            label: 'Tế bào lớn bắt buộc (Essential PI)',
            latex: '\\text{Chứa ít nhất 1 ô bằng 1 mà CHỈ RIÊNG nó phủ được}',
          },
        ],
        tip: 'Quy tắc vàng: gom toàn bộ tế bào lớn bắt buộc trước. Nếu còn ô 1 nào chưa được phủ, tìm tất cả các tổ hợp ít tế bào lớn nhất (và ít biến nhất) để phủ nốt.',
      },
    ],
    templateSteps: [
      'Đổi từng hội sơ cấp trong đề thành các ô nhị phân 4 bit $xyzt$ rồi điền số 1 vào bảng 4x4 (kiểm tra kỹ nhãn `00 - 01 - 11 - 10`).',
      'Tìm hết mọi tế bào lớn (từ cỡ $8 \\to 4 \\to 2 \\to 1$), kiểm tra kỹ biên trái-phải, trên-dưới và 4 góc.',
      'Đánh dấu các ô 1 chỉ thuộc duy nhất 1 tế bào để chốt các tế bào lớn bắt buộc (EPI).',
      'Chọn phủ tối tiểu (có thể có nhiều công thức tương đương!) và viết rõ từng đa thức tối tiểu.',
    ],
    traps: [
      'Viết nhầm nhãn `00 - 01 - 10 - 11` thay vì `00 - 01 - 11 - 10`.',
      'Khoanh nhầm nhóm chứa ô 0 khi quấn vòng (ví dụ bẫy $\\bar{y}zt$ gồm `0011 = 0` và `1011 = 1` ở Đề mẫu 01).',
      'Khoanh nhóm 3, 6 ô hoặc dừng sớm khi tế bào vẫn mở rộng được.',
      'Bỏ sót đáp án tối tiểu tương đương khi không có đủ EPI phủ kín toàn bộ bảng.',
    ],
  },
  {
    id: 'extra',
    tabLabel: 'Bấm máy & Bổ sung',
    weight: 'Tăng tốc',
    title: 'Mẹo bấm máy tính, Đổi cơ số & Định lý Fermat nhỏ',
    blocks: [
      {
        heading: '1. Đổi cơ số nhanh giữa Hệ 2, Hệ 8 và Hệ 16',
        formulas: [
          {
            label: '1 chữ số hệ 16 (Hex) = nhóm 4 bit',
            latex: '\\text{A}=1010,\\; \\text{B}=1011,\\; \\text{C}=1100,\\; \\text{D}=1101,\\; \\text{E}=1110,\\; \\text{F}=1111',
          },
          {
            label: '1 chữ số hệ 8 (Oct) = nhóm 3 bit',
            latex: '0=000,\\; 1=001,\\; 2=010,\\; 3=011,\\; 4=100,\\; 5=101,\\; 6=110,\\; 7=111',
          },
        ],
        tip: 'Muốn cộng Hex + Oct: đổi cả 2 sang nhị phân, cộng nhị phân ($1+1=10$ nhớ 1, $1+1+1=11$ nhớ 1), rồi gom lại từng nhóm 4 bit từ phải sang trái để ra Hex.',
      },
      {
        heading: '2. Tìm số dư lũy thừa lớn bằng Định lý Fermat nhỏ',
        formulas: [
          {
            label: 'Nếu $p$ nguyên tố và $(a, p) = 1$',
            latex: 'a^{p-1} \\equiv 1 \\pmod{p}',
          },
          {
            label: 'Cách hạ mũ nhanh hơn khi gặp bậc nhỏ $k \\mid (p-1)$',
            latex: 'a^k \\equiv 1 \\pmod p,\\quad e = kq + r \\implies a^e \\equiv a^r \\pmod p',
          },
        ],
        tip: 'Ví dụ đề thật: với $p = 19$, thử $7^3 = 343 = 18\\cdot 19 + 1 \\equiv 1 \\pmod{19}$, hạ mũ $2027$ chỉ trong 1 dòng!',
      },
      {
        heading: '3. Mẹo bấm máy tính cầm tay (Casio fx-580VN X)',
        formulas: [
          {
            label: 'Chia có dư (chạy Euclide số lớn như `1035767, 321133`)',
            latex: '\\text{Nhập } a \\;\\; \\texttt{ALPHA} + \\texttt{÷R} \\;\\; b \\;\\; = \\implies \\text{hiện ngay } q,\\; R = r',
          },
          {
            label: 'Phân tích thừa số nguyên tố (tìm $A = p_1^{k_1}\\cdots$)',
            latex: '\\text{Nhập } A \\;\\; = \\;\\; \\text{bấm } \\texttt{SHIFT} + \\texttt{FACT}',
          },
          {
            label: 'Tìm ƯCLN (GCD) & BCNN (LCM) để kiểm tra chéo',
            latex: '\\texttt{OPTN} \\to \\text{GCD}(m, n) \\quad / \\quad \\text{LCM}(m, n)',
          },
        ],
        tip: 'Lưu ý với bài tự luận: dùng phím `FACT` để kiểm tra kết quả phân tích, và dùng `÷R` để không bao giờ chia nhầm thương/dư khi số lớn tới 6-7 chữ số.',
      },
    ],
    templateSteps: [
      'Với chia có dư số lớn: luôn kiểm tra lại dòng $a = q\\cdot b + r$ bằng máy tính trước khi chuyển xuống dòng dưới.',
      'Sau khi tìm xong $d = rm + sn$, bấm lại $r\\cdot m + s\\cdot n$ trên máy xem có đúng bằng $d$ không.',
      'Với đệ quy, thay $n = 0, 1, 2$ vào cả công thức truy hồi lẫn đáp án tổng quát để tự kiểm chứng 100%.',
    ],
    traps: [
      'Bấm thiếu số 0 khi nhập số lớn vào `÷R` hoặc `FACT`.',
      'Dùng Fermat nhỏ khi $p$ không nguyên tố hoặc $(a, p) \\ne 1$.',
      'Gom nhóm bit từ trái sang phải thay vì từ phải sang trái khi đổi nhị phân sang Hex/Oct.',
    ],
  },
];

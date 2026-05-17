export const chapters = [
  {
    id: 'chapter1',
    title: 'Chương 1: Tổng quan',
    content: `# Chương 1: Tổng quan về Xử lý Ngôn ngữ Tự nhiên (NLP)

**Biến ngôn ngữ của con người thành dữ liệu mà máy tính có thể hiểu**

## 1. Xử lý Ngôn ngữ Tự nhiên là gì?
Là một lĩnh vực của Trí tuệ Nhân tạo (AI), Khoa học Máy tính, và Ngôn ngữ học, tập trung vào việc cho phép máy tính có khả năng **hiểu, diễn giải, và tạo ra** ngôn ngữ của con người.

- **Mục đích:** Chuyển đổi Âm thanh $\\rightarrow$ Ý nghĩa. Hiểu được nhiều ngôn ngữ. Không chỉ đơn giản là xử lý xâu hoặc so khớp từ khoá.
- Ngôn ngữ con người: Mơ hồ, đầy ngữ cảnh, tinh tế, không có cấu trúc.
- Dữ liệu máy tính: Rõ ràng, chính xác, có cấu trúc.

### Tại sao lại nghiên cứu NLP?
- **Mục tiêu Khoa học (Tìm hiểu trí tuệ con người):** Ngôn ngữ là trung tâm của tư duy và giao tiếp.
- **Mục tiêu Kỹ thuật (Xây dựng các ứng dụng hữu ích):** Công cụ tìm kiếm, Trợ lý ảo (Siri, Google Assistant), Thương mại điện tử (phân tích đánh giá), Y tế (trích xuất thông tin bệnh án).

## 2. Ứng dụng của Xử lý Ngôn ngữ Tự nhiên
- **Gần như đã giải quyết (Mostly Solved):** Phát hiện thư rác (Spam Detection), Gán nhãn từ loại (Part-of-Speech Tagging), Nhận dạng thực thể có tên (NER).
- **Đang có tiến triển tốt (Making Good Progress):** Phân tích quan điểm (Sentiment Analysis), Dịch máy (Machine Translation), Phân tích cú pháp (Parsing).
- **Vẫn còn rất khó (Still Really Hard):** Hỏi đáp (Question Answering - QA), Tóm tắt văn bản (Summarization), Hệ thống hội thoại (Dialogue Systems).

## 3. Các mức phân tích trong NLP
 NLP bao gồm: Cú pháp, Ngữ nghĩa, Diễn ngôn, và Thực chứng.
- **Tri Thức Thế Giới:** Khám phá các tri thức ngầm và kiến thức về thế giới.
- **Thực Chứng:** Phân tích mục đích và cách sử dụng ngôn ngữ trong giao tiếp.
- **Diễn Ngôn:** Nghiên cứu mối quan hệ giữa các ý và các câu.
- **Ngữ Nghĩa:** Khám phá nghĩa của từ và cách chúng được diễn đạt.
- **Cú Pháp:** Phân tích mối quan hệ ngữ pháp giữa các từ và cụm từ.
- **Hình Thái Học:** Nghiên cứu cấu trúc từ và các thành phần của nó.

### Một số bài toán cơ bản:
1. **Phân tích hình thái từ:** Đầu vào là chuỗi ký tự, đầu ra là các cặp (gốc từ, thẻ hình thái từ).
2. **Tách từ:** Đầu vào là chuỗi ký tự, đầu ra là các khả năng tách từ của xâu đầu vào.
3. **Phân tích cú pháp:** Đầu vào là chuỗi các cặp (từ/từ loại), đầu ra là cấu trúc ngữ pháp của câu với các nút được gán nhãn.
4. **Ngữ nghĩa:** Phân tích cấu trúc ngữ pháp của câu ra cấu trúc ngữ nghĩa.

## 4. Tiền xử lý văn bản (Text Pre-processing)
Chất lượng của mô hình cuối cùng phụ thuộc rất nhiều vào bước đầu tiên này (*"Garbage in, garbage out"*). Quy trình chuẩn hóa văn bản (Text Normalization) bao gồm:

### 4.1. Công cụ #1: Biểu thức chính quy (Regular Expression - Regex)
Là một ngôn ngữ/ký hiệu đại số để mô tả và khớp các mẫu chuỗi ký tự trong văn bản.

- Ký tự thông thường: \`[abc]\`, \`[A-Z]\`, \`[0-9]\`
- Số lượng: \`*\` (0 hoặc nhiều), \`+\` (1 hoặc nhiều), \`?\` (0 hoặc 1), \`{n,m}\` (n đến m lần)
- Ký tự định vị (Neo & Ranh giới):
  - \`^\` : Bắt đầu dòng
  - \`$\` : Kết thúc dòng
  - \`\\b\` : Ranh giới của một từ (word boundary)
- Các lớp ký tự đại diện: \`\\d\` (chữ số = \`[0-9]\`), \`\\w\` (ký tự từ = \`[a-zA-Z0-9_]\`), \`\\s\` (khoảng trắng)
- Nhóm và trích mẫu: \`( )\`. Có thể sử dụng lại text đã bắt (\`\\1\`, \`\\2\`).

### 4.2. Công cụ #2: Quy trình chuẩn hóa văn bản
1. **Tách câu (Sentence Segmentation):** Chia một tài liệu thành các câu thành phần. Không đơn giản chỉ là tách chuỗi tại dấu chấm.
2. **Tách từ (Tokenization):** Chia một câu thành các từ hoặc 'token'. Có các mức độ: Word-level, Character-level, Subword-level (BPE).
3. **Chuẩn hóa từ (Word Normalization):** Đưa các từ về một dạng chuẩn:
   - **Viết thường (Lowercasing):** \`The -> the\`
   - **Stemming:** Cắt bỏ hậu tố (heuristic), VD: \`studying -> studyi\`.
   - **Lemmatization:** Dùng từ điển phân tích hình thái để trả về gốc từ (lemma) trọn vẹn, VD: \`studying -> study\`.

#### Subword Tokenization: Byte-Pair Encoding (BPE)
Thay vì coi "từ" là đơn vị nhỏ nhất, ta chia từ thành các đơn vị con (subwords) có ý nghĩa (ví dụ: \`lower -> low + er\`). BPE giải quyết được vấn đề từ vựng OOV (Out of Vocabulary).
**Thuật toán BPE:**
1. Khởi tạo với các ký tự đơn lẻ.
2. Đếm tần suất các cặp ký tự liền kề.
3. Gộp cặp phổ biến nhất thành 1 token mới.
4. Lặp lại k lần.

### 4.3. Công cụ #3: Khoảng cách chỉnh sửa (Edit Distance)
Một phương pháp định lượng mức độ "không giống nhau" giữa hai chuỗi bằng số lượng tối thiểu các thao tác chỉnh sửa (chèn, xóa, thay thế). Thường dùng khoảng cách Levenshtein.

**Công thức truy hồi:**
\`\`\`math
D[i, j] = \\min \\begin{cases} 
D[i-1, j] + 1 & \\text{(Xóa - Deletion)} \\\\
D[i, j-1] + 1 & \\text{(Chèn - Insertion)} \\\\
D[i-1, j-1] + \\begin{cases} 2 & \\text{nếu } S_1[i] \\neq S_2[j] \\text{ (Thay thế - Substitution)} \\\\ 0 & \\text{nếu } S_1[i] = S_2[j] \\end{cases} 
\\end{cases}
\`\`\`
*(Chú ý trong bài toán NLP thường cho chi phí thay thế = 2 vì nó tương đương 1 phép Xóa + 1 phép Chèn).*
`
  },
  {
    id: 'chapter2',
    title: 'Chương 2: Mô hình N-gram',
    content: `# Chương 2: Mô hình Ngôn ngữ N-gram (N-gram Language Models)

Dự đoán tương lai... từng từ một.
**UNIGRAM, BIGRAM, TRIGRAM** - Khả năng dự đoán từ (Predictive Text) là nền tảng của Xử lý Ngôn ngữ Tự nhiên (NLP).

## 1. Bài toán dự đoán từ tiếp theo
Mục tiêu: Tính toán **xác suất của một từ $w$ xuất hiện sau chuỗi lịch sử $h$.**
$$P(w | h)$$
**Mô hình Ngôn ngữ (Language Model - LM):** Mô hình gán xác suất cho một chuỗi các từ hoặc dự đoán từ tiếp theo trong chuỗi ($w_n$) dựa trên lịch sử ($w_{1:n-1}$).

## 2. Quy tắc chuỗi (The Chain Rule)
Làm thế nào để tính xác suất của cả một câu hoàn chỉnh? Sử dụng định lý Bayes (Quy tắc chuỗi):
$$P(w_{1:n}) = \\prod_{k=1}^{n} P(w_k | w_{1:k-1})$$

Tuy nhiên, tính toán $P(w_n | w_{1:n-1})$ không thể thực hiện chính xác cho các chuỗi quá dài vì giới hạn của tập dữ liệu huấn luyện (Data Sparsity).

## 3. Giả định Markov và Mô hình N-gram
**Giả định Markov:** Thay vì tính toán trên toàn bộ lịch sử vô hạn, ta xấp xỉ xác suất bằng cách chỉ xét $N-1$ từ gần nhất.
$$P(w_n | w_{1:n-1}) \\approx P(w_n | w_{n-N+1:n-1})$$

- **Unigram (1-gram):** Không phụ thuộc lịch sử, $P(w)$
- **Bigram (2-gram):** Phụ thuộc 1 từ trước đó, $P(w_n | w_{n-1})$
- **Trigram (3-gram):** Phụ thuộc 2 từ trước đó, $P(w_n | w_{n-2}w_{n-1})$

## 4. Ước lượng hợp lý cực đại (MLE - Maximum Likelihood Estimation)
Để tính các con số xác suất, ta đếm tần suất trong tập dữ liệu (Corpus).
**Ví dụ cho Bigram:**
$$P(w_n | w_{n-1}) = \\frac{C(w_{n-1}w_n)}{C(w_{n-1})}$$
Trong đó:
- $C(w_{n-1}w_n)$: Số lần cặp từ xuất hiện cùng nhau.
- $C(w_{n-1})$: Tổng số lần từ ngữ cảnh xuất hiện.

**Tính Log Probabilities:** Để tránh lỗi Underflow khi nhân nhiều số nhỏ (Máy tính báo lỗi bằng 0), chuyển sang Không gian Log (Cộng):
$$p_1 \\times p_2 \\times p_3 \\dots = \\exp(\\log p_1 + \\log p_2 + \\log p_3 \\dots)$$

## 5. Đánh giá Mô hình Ngôn ngữ
- **Chia tập dữ liệu:** Train (80%), Dev/Valid (10%), Test (10%).
  *Quy tắc vàng: Không bao giờ huấn luyện trên dữ liệu kiểm thử (Test Set).*
- Tránh **Data Contamination (Ô nhiễm dữ liệu):** Mô hình cần được đánh giá khả năng **dự đoán** dữ liệu mới, không phải khả năng **ghi nhớ** dữ liệu cũ.

### Độ đo Perplexity (Chỉ số bối rối)
Perplexity là độ đo tiêu chuẩn cho Mô hình Ngôn ngữ, đo xác suất nghịch đảo được chuẩn hóa theo độ dài chuỗi ($N$).
$$PP(W) = P(w_1 \\dots w_N)^{-\\frac{1}{N}} = \\sqrt[N]{\\frac{1}{P(w_1 \\dots w_N)}}$$

- Sử dụng Log: $PP(W) = \\exp\\left( -\\frac{1}{N} \\sum \\ln P(w_i | \\text{history}) \\right)$
- **Quy tắc:** Xác suất $P(W)$ càng cao $\\rightarrow$ Perplexity càng thấp. **Mô hình tốt hơn = Perplexity thấp hơn.**
- Perplexity đại diện cho Weighted Average Branching Factor (Hệ số rẽ nhánh trung bình).

## 6. Hiện tượng Khái quát hóa và Quá khớp
- **Mạch lạc:** $n$ càng lớn (như Trigram, 4-gram), câu sinh ra càng tự nhiên và mạch lạc.
- **Quá khớp (Overfitting):** Nếu $n$ quá lớn, mô hình chỉ "học vẹt" (sao chép y nguyên cấu trúc từ từ tập huấn luyện).
- Cần giải quyết Unknown Words (từ chưa từng gặp) bằng \`<UNK>\` token và giới hạn bộ từ vựng (Closed Vocabulary).

## 7. Các kỹ thuật Smoothing, Interpolation, và Backoff
Ngôn ngữ là sáng tạo vô hạn. Một số chuỗi sẽ không bao giờ xuất hiện trong tập Training $\\rightarrow$ Zero Count $\\rightarrow$ Perplexity sẽ bằng Vô cực. Giải pháp là thuật toán Làm mịn (Smoothing).

### 7.1. Laplace Smoothing (Add-One)
Giả định mọi thứ đều xảy ra ít nhất 1 lần. Công thức:
$$P_{\\text{Laplace}}(w_n | w_{n-1}) = \\frac{C(w_{n-1}w_n) + 1}{C(w_{n-1}) + V}$$
Trong đó $V$ là tổng kích thước bộ từ vựng (Vocabulary size).
*Khuyết điểm:* "Cướp" quá nhiều xác suất từ các từ phổ biến để chia cho các từ hiếm. Phiên bản cải tiến là **Add-k Smoothing** (cộng một hằng số $k < 1$).

### 7.2. Interpolation (Nội suy tuyến tính)
Kết hợp xác suất của nhiều n-gram có trọng số.
$$\\hat{P}(w_n | w_{n-2}w_{n-1}) = \\lambda_1 P(w_n) + \\lambda_2 P(w_n | w_{n-1}) + \\lambda_3 P(w_n | w_{n-2}w_{n-1})$$
Với điều kiện: $\\lambda_1 + \\lambda_2 + \\lambda_3 = 1$. Giá trị $\\lambda$ được học từ Valid Set bằng thuật toán tối ưu (VD: EM).

### 7.3. Stupid Backoff
Đơn giản, tốc độ và hiệu quả cho dữ liệu Web-scale. Dùng N-gram bậc cao nhất có Count $> 0$, nếu 0 thì lùi bậc và nhân với hệ số phạt $\\alpha$ (thường là $0.4$).
\`\`\`math
S(w_i | w_{i-N+1:i-1}) = \\begin{cases}
\\frac{\\text{count}(w_{i-N+1:i})}{\\text{count}(w_{i-N+1:i-1})} & \\text{khi count} > 0 \\\\
0.4 \\times S(w_i | w_{i-N+2:i-1}) & \\text{ngược lại}
\\end{cases}
\`\`\`
`
  }
];

# Drowsiness-Detection-Systems-for-ITS

## Giới thiệu

Đây là hệ thống phát hiện tình trạng buồn ngủ của tài xế, được thiết kế cho các hệ thống giao thông thông minh (ITS), với mục tiêu tăng cường an toàn giao thông và giảm thiểu tai nạn do mệt mỏi khi lái xe. Dự án sử dụng học liên kết (Federated Learning) để huấn luyện mô hình học sâu (CNN) trên các thiết bị biên như xe hơi, giúp bảo vệ quyền riêng tư của người dùng bằng cách không chia sẻ dữ liệu thô.

Kết quả phát hiện được ghi lại và xử lý thông qua hợp đồng thông minh trên nền tảng blockchain, đảm bảo tính minh bạch, an toàn và khả năng xử phạt tự động đối với những hành vi lái xe nguy hiểm.

## Cài đặt
### 1. Clone the repository  
```bash
git clone https://github.com/Duong-TieuLy/Drowsiness-Detection-Systems-for-ITS.git
cd Drowsiness-Detection-Systems-for-ITS
```
### 2. Tạo và chạy môi trường ảo
```bash
# For Mac/Linux
python3 -m venv venv
source venv/bin/activate

# For Windows
python -m venv venv
venv\Scripts\activate
```
### 3. Tải tài nguyên
```bash
pip install -r requirements.txt
```
### 4. Dữ liệu ảnh và haar cascade
Dataset: https://www.kaggle.com/datasets/serenaraju/yawn-eye-dataset-new

haar cascade: https://github.com/opencv/opencv/tree/master/data/haarcascades

### 5. Chạy model.ipynb trước để có models huấn luyện





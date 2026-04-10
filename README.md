🧠 Deep Learning-based Ultrasound Nerve Segmentation

This project focuses on automatically segmenting nerve regions in ultrasound images using deep learning. It leverages a U-Net architecture with a ResNet34 backbone implemented in PyTorch to accurately detect nerves, even in noisy medical images.

📌 Overview

Ultrasound imaging is widely used in medical diagnostics, but identifying nerve structures manually can be challenging and time-consuming. This project applies computer vision and deep learning techniques to automate this process, improving efficiency and consistency.

🚀 Features
🔍 Automatic nerve segmentation from ultrasound images
🧠 U-Net architecture with ResNet34 encoder
⚖️ Dice Loss to handle class imbalance
📊 Evaluation using Dice Score & IoU
🖼️ Visualization of predictions vs ground truth
🛠️ Tech Stack
Python
PyTorch
OpenCV
NumPy
Matplotlib
📂 Dataset
Medical ultrasound images and corresponding binary masks
Preprocessing applied to improve training quality
Image normalization
Mask alignment
⚙️ Model Details
Architecture: U-Net
Encoder: ResNet34
Loss Function: Dice Loss
Evaluation Metrics:
Dice Score
Intersection over Union (IoU)
📈 Results

The model successfully learns to identify nerve regions even in noisy ultrasound images. Visual comparisons between predicted masks and ground truth demonstrate strong segmentation performance.

▶️ How to Run
# Clone the repository
git clone [https://github.com/Dashy-E/Ultrasound-Nerve-Segmentation]

# Navigate to project directory
cd Ultrasound-Nerve-Segmentation

# Install dependencies
pip install -r requirements.txt

# Run training
python train.py

# Run inference
python predict.py
💡 Learnings
Practical implementation of deep learning in healthcare
Handling class imbalance using Dice Loss
Working with real-world noisy medical data
Model evaluation using segmentation metrics
🔮 Future Improvements
Improve dataset size and diversity
Add real-time segmentation support
Experiment with advanced architectures (Attention U-Net, Transformers)
Deploy as a web or mobile application
🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit a pull request.

📜 License

This project is open-source and available under the MIT License.

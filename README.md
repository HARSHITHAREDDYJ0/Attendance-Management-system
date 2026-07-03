
# 🎓 Attendance Management System Using Face Recognition

[![forthebadge made-with-python](http://ForTheBadge.com/images/badges/made-with-python.svg)](https://www.python.org/)                 
[![Python 3.9](https://img.shields.io/badge/python-3.9-blue.svg)](https://www.python.org/downloads/release/python-390/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)
[![Flask](https://img.shields.io/badge/Flask-Backend-green.svg)](https://flask.palletsprojects.com/)

> An intelligent, automated attendance tracking system powered by facial recognition technology. Built with Python, OpenCV, Flask, and Next.js for seamless student and teacher management.

## 🌟 Features

### 🔐 Core Functionality
- **Real-time Face Detection & Recognition** - Leverages OpenCV and Haar Cascade classifiers for accurate face detection
- **Automated Attendance Marking** - Eliminates manual attendance processes with facial recognition
- **Multi-User Support** - Separate interfaces for students and teachers
- **Subject-wise Tracking** - Organize attendance records by different subjects/courses
- **CSV Export** - Automatic generation of attendance reports in CSV format
- **Student Registration** - Easy onboarding with face capture and training
- **Attendance Visualization** - View and analyze attendance data in tabular format

### 👨‍🎓 Student Features
- Face registration with ID and name
- Demo session participation
- View personal attendance records
- Update student details
- Real-time attendance marking via webcam

### 👨‍🏫 Teacher Features
- Start and manage attendance sessions
- View attendance records for all students
- Subject-wise attendance tracking
- Update teacher details
- Export attendance reports

### 💻 Modern Web Interface
- Built with Next.js 15 and TypeScript
- Responsive design with Tailwind CSS
- Multi-camera support for flexible deployment
- Real-time camera capture and processing
- Clean, intuitive user interface

## 🛠️ Technology Stack

### Backend
- **Python 3.9+** - Core programming language
- **Flask** - RESTful API backend
- **OpenCV** - Computer vision and face detection
- **NumPy** - Numerical computations
- **Pandas** - Data manipulation and CSV handling
- **PIL (Pillow)** - Image processing

### Frontend
- **Next.js 15** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern icon library

### Machine Learning
- **Haar Cascade Classifier** - Face detection algorithm
- **LBPH (Local Binary Patterns Histograms)** - Face recognition
- **OpenCV Recognizer** - Trained model for face identification

## 📋 Prerequisites

- Python 3.9 or higher
- Node.js 16+ and npm/yarn
- Webcam/Camera for face capture
- Windows/Linux/MacOS

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/HARSHITHAREDDYJ0/Attendance-Management-system.git
cd Attendance-Management-system
```

### 2. Backend Setup (Python/Flask)

```bash
# Navigate to backend directory
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Start the Flask server
python app.py
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup (Next.js)

```bash
# Navigate to frontend directory
cd frontend

# Install Node dependencies
npm install
# or
yarn install

# Run the development server
npm run dev
# or
yarn dev
```

The frontend will run on `http://localhost:3000`

### 4. Create Required Folders

```bash
# In the root directory
mkdir TrainingImage
mkdir TrainingImageLabel
mkdir StudentDetails
mkdir Attendance
```

## 📖 Usage Guide

### For Students

1. **Registration**
   - Navigate to the registration page
   - Enter your Student ID and Name
   - Click "Take Image" to capture your face
   - The system will capture 50+ images for training
   - Click "Train Image" to train the recognition model

2. **Mark Attendance**
   - Join the attendance session for your subject
   - Look at the camera for face recognition
   - Attendance will be marked automatically when recognized

3. **View Attendance**
   - Access your dashboard
   - View attendance records by subject
   - Check attendance percentage and history

### For Teachers

1. **Start Session**
   - Create a new attendance session
   - Enter the subject name
   - Start the camera for face recognition
   - Students can join and mark attendance

2. **View Records**
   - Access the teacher dashboard
   - View attendance reports by subject and date
   - Export records as CSV files

3. **Manage Students**
   - View registered students
   - Access individual attendance records
   - Generate attendance reports

## 📁 Project Structure

```
├── backend/
│   ├── app.py                 # Main Flask application
│   ├── recognition.py         # Face recognition logic
│   ├── auth/                  # Authentication routes
│   ├── student/               # Student-related endpoints
│   └── teacher/               # Teacher-related endpoints
├── frontend/
│   ├── app/                   # Next.js app directory
│   │   ├── components/        # React components
│   │   ├── dashboard/         # Dashboard pages
│   │   ├── student/           # Student pages
│   │   └── teacher/           # Teacher pages
│   └── public/                # Static assets
├── TrainingImage/             # Captured face images
├── TrainingImageLabel/        # Trained model files
├── Attendance/                # Attendance CSV files
├── StudentDetails/            # Student information
├── haarcascade_*.xml          # Face detection models
└── requirements.txt           # Python dependencies
```

## 🖼️ Screenshots

### User Interface
<img src='Project Snap/1.PNG' alt='Main UI' width='600'>

### Face Registration
<img src='Project Snap/2.PNG' alt='Registration' width='600'>

### Automatic Attendance
<img src='Project Snap/3.PNG' alt='Attendance' width='600'>

### Attendance Records
<img src='Project Snap/7.PNG' alt='Records' width='600'>

## 🔧 Configuration

### Adjusting Face Capture Count
Edit the image capture limit in `takeImage.py`:
```python
count = 0
while count < 50:  # Change 50 to your desired number
    # Image capture logic
```

### Customizing Recognition Accuracy
Adjust the confidence threshold in `recognition.py`:
```python
confidence_threshold = 50  # Lower = stricter, Higher = more lenient
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🎯 Keywords

`face-recognition` `attendance-system` `opencv` `python` `machine-learning` `flask` `nextjs` `computer-vision` `facial-recognition` `automated-attendance` `student-management` `haar-cascade` `lbph` `deep-learning` `ai` `typescript` `react` `education-technology` `biometric-authentication` `attendance-tracking`

## 🙏 Acknowledgments

- OpenCV community for excellent computer vision tools
- Face recognition algorithms based on LBPH
- Next.js team for the amazing React framework
- All contributors and supporters

## 📧 Contact

For questions or support, please open an issue on GitHub.

---

⭐ **Star this repository if you find it helpful!**

Made with ❤️ by [Harshitha Reddy J](https://github.com/HARSHITHAREDDYJ0)

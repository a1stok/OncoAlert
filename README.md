# OncoAlert

OncoAlert is an AI-powered cancer detection system that utilizes machine learning to analyze medical images and provide accurate cancer type predictions with 96% accuracy. The system supports detection of brain, kidney, breast, and oral cancers through advanced image analysis.

## Installation

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
```bash
# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Start the Flask server:
```bash
python server.py
```

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

## Usage

1. Open your browser and navigate to `http://localhost:3000`
2. Go to the **Test** page
3. Upload a medical image (JPG, PNG, or JPEG format)
4. Click **Upload** to process the image
5. Click **Analyze** to get the AI prediction
6. View the diagnosis result

## Supported Cancer Types

- **Brain Cancer**: Gliomas, meningiomas, medulloblastomas, pituitary tumors
- **Kidney Cancer**: Renal cell carcinoma, transitional cell carcinoma, Wilms' tumor
- **Breast Cancer**: Ductal carcinoma, lobular carcinoma, triple-negative, HER2-positive
- **Oral Cancer**: Squamous cell carcinoma, verrucous carcinoma, salivary gland tumors

## Technology Stack

- **Frontend**: React.js, CSS3, HTML5
- **Backend**: Python Flask
- **Machine Learning**: XGBoost, TensorFlow, Keras, scikit-learn
- **Image Processing**: OpenCV, PIL

<<<<<<< HEAD
## Project Structure

```
OncoAlert/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # React components
│   │   ├── images/        # Static images
│   │   └── ...
├── backend/               # Python backend
│   ├── server.py         # Flask server
│   ├── requirements.txt  # Python dependencies
│   └── ...
└── README.md
```

=======
>>>>>>> origin/main
## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Links

- **Devpost**: https://devpost.com/software/oncoalert

# Text Summarizer Application

A full-stack web application for automatic text summarization using state-of-the-art NLP models. This project provides an intuitive interface to summarize long texts, articles, dialogues, or any textual content using the DistilBART model from Hugging Face.

## 🚀 Features

- **Intelligent Text Summarization**: Powered by DistilBART (sshleifer/distilbart-cnn-12-6) model
- **Modern Web Interface**: Beautiful React-based frontend with dark theme
- **RESTful API**: FastAPI backend with comprehensive endpoints
- **History Management**: Track and manage all your summarizations
- **Export Functionality**: Export summaries as JSON or CSV
- **Statistics Dashboard**: View compression ratios and summary statistics
- **Real-time Processing**: Fast and efficient text summarization

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern, fast web framework for building APIs
- **Transformers**: Hugging Face transformers library for NLP models
- **PyTorch**: Deep learning framework
- **Uvicorn**: ASGI server

### Frontend
- **React**: Modern UI library
- **Vite**: Fast build tool and dev server
- **Axios**: HTTP client for API calls

### Model
- **DistilBART**: Lightweight BART model optimized for summarization tasks

## 📋 Prerequisites

- Python 3.8 or higher
- Node.js 16+ and npm
- pip package manager

## 🔧 Installation & Setup

### Step 1: Clone the Repository

```bash
git clone <your-repository-url>
cd Text_summarizer
```

### Step 2: Backend Setup

1. Create a virtual environment:

```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

2. Install Python dependencies:

```bash
pip install -r requirements.txt
pip install -e .
```

### Step 3: Frontend Setup

1. Navigate to the frontend directory:

```bash
cd frontend
```

2. Install Node.js dependencies:

```bash
npm install
```

## 🚀 Running the Application

### Start the Backend Server

Open a terminal and run:

```bash
cd /home/yasin/personal_project/Text_summarizer
source venv/bin/activate
python app.py
```

The backend will start on **http://localhost:8080**

### Start the Frontend Development Server

Open another terminal and run:

```bash
cd /home/yasin/personal_project/Text_summarizer/frontend
npm run dev
```

The frontend will start on **http://localhost:5173**

## 📡 API Endpoints

### Core Endpoints

- `GET /` - API information and welcome message
- `GET /health` - Health check endpoint
- `POST /predict` - Generate summary for input text

### History Endpoints

- `GET /history` - Get all summarization history (with pagination)
- `GET /history/{id}` - Get specific summary by ID
- `DELETE /history/{id}` - Delete specific summary
- `DELETE /history` - Clear all history

### Utility Endpoints

- `GET /stats` - Get summarization statistics
- `GET /export?format=json|csv` - Export history as JSON or CSV
- `GET /train` - Trigger model training pipeline

### API Documentation

Once the backend is running, visit **http://localhost:8080/docs** for interactive Swagger UI documentation.

## 📖 Usage

1. **Access the Application**: Open your browser and navigate to `http://localhost:5173`

2. **Summarize Text**: 
   - Paste or type your text in the "Summarize Text" panel
   - Click "Generate Summary"
   - View the generated summary instantly

3. **View History**: 
   - All summaries are automatically saved in the History panel
   - View, delete, or export your summarization history

4. **Export Data**: 
   - Use the export feature to download your summaries as JSON or CSV files

## 🏗️ Project Structure

```
Text_summarizer/
├── app.py                 # FastAPI application entry point
├── main.py                # Training pipeline entry point
├── requirements.txt       # Python dependencies
├── config/
│   ├── config.yaml       # Configuration file
│   └── params.yaml       # Model parameters
├── src/
│   └── textSummarizer/
│       ├── components/   # Data processing components
│       ├── config/       # Configuration management
│       ├── constants/    # Constants and paths
│       ├── entity/       # Data models
│       ├── pipeline/     # Training and prediction pipelines
│       └── utils/        # Utility functions
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   └── App.jsx      # Main React component
│   ├── package.json     # Node.js dependencies
│   └── vite.config.js   # Vite configuration
└── artifacts/           # Generated artifacts (models, data)
```

## 🔄 Workflow

1. **Configuration**: Update `config.yaml` and `params.yaml` for your use case
2. **Data Ingestion**: Download and prepare your dataset
3. **Data Validation**: Validate data quality and structure
4. **Data Transformation**: Preprocess and tokenize data
5. **Model Training**: Train the DistilBART model (optional)
6. **Prediction**: Use the trained model for summarization
7. **API Deployment**: Serve predictions via FastAPI

## ⚙️ Configuration

The application uses YAML files for configuration:

- **config.yaml**: Main configuration including paths, model settings, and data paths
- **params.yaml**: Training parameters and hyperparameters

## 🎯 Model Information

This project uses **DistilBART** (sshleifer/distilbart-cnn-12-6), a distilled version of BART optimized for:
- Faster inference
- Lower memory usage
- High-quality summarization
- CNN/DailyMail dataset optimization

## 📝 Example Usage

### Using the API directly:

```bash
curl -X POST http://localhost:8080/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "Your long text here..."}'
```

### Example Response:

```json
{
  "id": 1,
  "original_text": "Your input text...",
  "summary": "Generated summary...",
  "timestamp": "2025-11-25T23:41:10.284014"
}
```

## 🐛 Troubleshooting

### Backend Issues

- **Module not found**: Run `pip install -e .` to install the textSummarizer package
- **Port already in use**: Change the port in `app.py` or kill the existing process
- **Model download slow**: First run downloads the model (~1.2GB), subsequent runs are faster

### Frontend Issues

- **CORS errors**: Ensure backend CORS settings include your frontend URL
- **Connection refused**: Verify backend is running on port 8080
- **Build errors**: Run `npm install` in the frontend directory

## 📦 Deployment

### Docker Deployment

The project includes a Dockerfile for containerized deployment:

```bash
docker build -t text-summarizer .
docker run -p 8080:8080 text-summarizer
```

### AWS Deployment

See the AWS CI/CD section below for cloud deployment instructions.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

**Yasin Ahmed Dema**

Created with ❤️ using FastAPI, React, and DistilBART

---

## 🔗 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [Hugging Face Transformers](https://huggingface.co/docs/transformers)
- [DistilBART Model Card](https://huggingface.co/sshleifer/distilbart-cnn-12-6)

---

## 📧 Support

For issues, questions, or contributions, please open an issue on the repository.

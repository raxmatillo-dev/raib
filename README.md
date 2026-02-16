# EduAI - Advanced Educational AI Platform

A sophisticated, professional-grade educational AI platform featuring smooth animations, dark mode, voice interaction, and a robust backend.

## 🚀 Features

### Frontend
- **Smooth Animations**: GSAP-powered welcoming animations and transitions
- **Dark Mode**: Complete theme switching with smooth transitions
- **Voice Interaction**: Speech-to-text input and text-to-speech output
- **Responsive Design**: Mobile-first design that works on all devices
- **Professional UI**: Senior-level design with modern aesthetics
- **Interactive Elements**: Animated buttons, floating elements, and micro-interactions

### Backend
- **Robust API**: Production-ready Express.js server
- **Security**: Helmet, rate limiting, and input validation
- **AI Integration**: OpenAI GPT-4 integration with fallback mock responses
- **Logging**: Comprehensive request logging and error handling
- **Authentication**: User signup/login system
- **Rate Limiting**: Protection against abuse

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+), GSAP
- **Backend**: Node.js, Express.js
- **AI**: OpenAI GPT-4 API
- **Security**: Helmet, CORS, Rate Limiting
- **Development**: Modern JavaScript, Responsive Design

## 📋 Prerequisites

- Node.js 16+
- npm or yarn
- OpenAI API key (optional - works with mock responses)

## 🚀 Quick Start

1. **Clone and navigate to the project directory**
   ```bash
   cd path/to/rakib-2
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Set up environment variables** (optional)
   ```bash
   # Create .env file in backend directory
   echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
   echo "PORT=3000" >> .env
   echo "FRONTEND_URL=http://localhost:3001" >> .env
   ```

4. **Start the backend server**
   ```bash
   npm start
   # Server will run on http://localhost:3000
   ```

5. **Open the frontend**
   - Open `index.html` in your browser
   - Or serve it with a local server:
   ```bash
   # If you have Python
   python -m http.server 3001

   # Or with Node.js
   npx serve . -p 3001
   ```

## 🎯 Usage

### Asking Questions
- Type your question in the input field
- Click "Ask Now" or press Ctrl/Cmd + Enter
- Use the microphone button for voice input
- Get instant AI-powered responses

### Voice Features
- **Speech-to-Text**: Click the microphone to speak your question
- **Text-to-Speech**: Click the speaker button to hear the answer

### Theme Switching
- Click the moon/sun icon in the top-right corner
- Smooth transition between light and dark modes

### AI Tutor Mode
- Toggle the AI Tutor Mode switch for enhanced responses

## 🔧 Configuration

### Environment Variables
```env
OPENAI_API_KEY=your_openai_api_key
PORT=3000
FRONTEND_URL=http://localhost:3001
```

### Without OpenAI API Key
The application works without an API key using intelligent mock responses that simulate AI tutor behavior.

## 📁 Project Structure

```
rakib-2/
├── index.html          # Main HTML file
├── style.css           # Styles with dark mode support
├── script.js           # Frontend JavaScript with animations
└── backend/
    ├── server.js       # Express.js server
    ├── package.json    # Backend dependencies
    ├── users.json      # User data storage
    └── questions.log   # Request logging
```

## 🔒 Security Features

- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Sanitizes all user inputs
- **CORS Protection**: Configured for frontend origin
- **Helmet Security Headers**: Protects against common vulnerabilities
- **Content Filtering**: Blocks inappropriate content

## 🎨 Design Philosophy

- **Smooth Animations**: Every interaction feels polished and professional
- **Accessibility**: Voice features and keyboard shortcuts
- **Mobile-First**: Responsive design that works everywhere
- **Performance**: Optimized animations and efficient code
- **User Experience**: Intuitive interface with clear feedback

## 🚀 Deployment

### Backend Deployment
```bash
# Production build
npm install --production

# Set environment variables
export OPENAI_API_KEY=your_key
export NODE_ENV=production

# Start server
npm start
```

### Frontend Deployment
- Host `index.html`, `style.css`, and `script.js` on any static hosting
- Update CORS settings in backend for production domain

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues or questions:
- Check the browser console for errors
- Ensure backend is running on port 3000
- Verify OpenAI API key if using AI features

## 🎯 Future Enhancements

- [ ] User authentication with JWT
- [ ] Progress tracking and analytics
- [ ] Multiple AI models support
- [ ] Real-time collaborative learning
- [ ] Mobile app versions
- [ ] Integration with learning management systems

---

Built with ❤️ for curious learners everywhere
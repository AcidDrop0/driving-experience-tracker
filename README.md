# 🚗 Driving Experience Tracker

A comprehensive web application for tracking and visualizing your driving experiences. Record your driving sessions with detailed information about weather conditions, road types, traffic states, and speed limits, then view insightful statistics and charts.

## 🌟 Features

### Data Entry Form
- **Date and Time Tracking**: Record the date, start time, and end time of each driving session
- **Distance Logging**: Track distance traveled in kilometers (supports decimal values)
- **Condition Recording**: Document various driving conditions including:
  - Weather (11 types: sunny, cloudy, windy, rainy, snowy, cold, stormy, foggy, misty, cool, chilly)
  - Road conditions (7 types: dry, wet, muddy, dirt, icy, snow-covered, sand-covered)
  - Traffic states (6 types: free-flow, light, moderate, heavy, stop-and-go, rush hour)
  - Speed limits (5 ranges: 20, 40, 60, 80, 100 km/h)
- **Real-time Total Distance**: See your cumulative distance immediately after each entry

### Summary Dashboard
- **Comprehensive Data Table**: View all your driving experiences in an organized, sortable table
- **Statistical Analysis**: Automatic calculation of condition frequencies
- **Interactive Visualizations**:
  - Pie charts for each condition category
  - Bar charts for detailed comparisons (hidden on mobile for better UX)
  - Responsive design that adapts to screen size
- **Total Distance Summary**: Track your overall driving distance

### Technical Features
- **Local Storage**: All data is stored locally in your browser using localStorage
- **Responsive Design**: Fully functional on desktop, tablet, and mobile devices
- **Data Validation**: Form validation ensures all required fields are completed
- **Dynamic Charts**: Built with Chart.js for interactive data visualization

## 🚀 Live Demo

- **Driving Form**: [https://t-mardiyev.alwaysdata.net/HomeWorkProject/drivingForm.html](https://t-mardiyev.alwaysdata.net/HomeWorkProject/drivingForm.html)
- **Summary Dashboard**: [https://t-mardiyev.alwaysdata.net/HomeWorkProject/drivingSummary.html](https://t-mardiyev.alwaysdata.net/HomeWorkProject/drivingSummary.html)

## 📁 Project Structure

```
driving-experience-tracker/
│
├── drivingForm.html          # Main data entry form
├── drivingForm.css           # Styling for the entry form
├── drivingForm.js            # Form logic and data storage
│
├── drivingSummary.html       # Summary and statistics page
├── summary.css               # Styling for the summary page
├── summary.js                # Chart generation and data visualization
│
└── README.md                 # Project documentation
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with flexbox and responsive design
- **JavaScript (ES6+)**: Dynamic functionality and data management
- **Chart.js v4.1.2**: Interactive charts and data visualization
- **localStorage API**: Client-side data persistence

## 💻 Installation & Usage

### Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/AcidDrop0/driving-experience-tracker.git
   cd driving-experience-tracker
   ```

2. **Open in browser**
   - Simply open `drivingForm.html` in your web browser
   - No build process or dependencies required!

### Using the Application

1. **Recording a Drive**:
   - Navigate to the driving form
   - Fill in all required fields (date, start time, end time, distance)
   - Select appropriate conditions from the dropdown menus
   - Click "Save" to store your entry
   - View your updated total distance

2. **Viewing Statistics**:
   - Click "View Driving Experience Summary" button
   - Explore the comprehensive data table
   - Analyze condition frequency tables
   - Interact with pie and bar charts
   - Navigate back to the form to add more entries

## 🎨 Design Philosophy

- **Clean & Intuitive**: Simple interface focused on ease of use
- **Earth Tones**: Calming color palette with green accents (#6b8e23, #4b6e23)
- **Accessibility**: High contrast ratios and semantic HTML
- **Mobile-First**: Responsive design that works on all devices

## 📊 Data Structure

### Driving Experience Object
```javascript
{
  id_driving_exp: 1,
  date: "2024-11-27",
  start_time: "08:00",
  end_time: "09:30",
  distance: 45.5,
  idWeatherType: 1,        // sunny
  idRoadCond: 1,           // dry road
  idTraffic: 2,            // light
  idSpeedLimit: 3          // 60 km/h
}
```

## 🔒 Data Privacy

All data is stored locally in your browser using localStorage. No information is sent to external servers, ensuring complete privacy and offline functionality.

## 🐛 Known Issues & Limitations

- Data is browser-specific (not synced across devices)
- No data export functionality (planned for future release)
- Charts require JavaScript to be enabled

## 🔮 Future Enhancements

- [ ] Export data to CSV/JSON
- [ ] Import existing driving logs
- [ ] Dark mode support
- [ ] Additional chart types (line charts for trends over time)
- [ ] Advanced filtering and search
- [ ] Multi-language support
- [ ] Data backup and restore functionality
- [ ] Edit/delete existing entries

## 👨‍💻 Author

**Toghrul Mardiyev**
- Email: t.mardiyev@ufaz.az
- LinkedIn: [Toghrul Mardiyev](https://www.linkedin.com/in/toghrul-mardiyev-b6a2112b4/)

## 📄 License

© 2024 Toghrul Mardiyev. All rights reserved.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page or submit a pull request.

## 📝 Changelog

### Version 1.1 (Current)
- Fixed chart container height issues when no data exists
- Added decimal support for distance (step 0.1)
- Made start time required field
- Fixed typo: "Road Contidion" → "Road Condition"
- Improved responsive chart behavior
- Enhanced data validation (negative distance prevention, time validation)
- Real-time input validation for distance field

### Version 1.0
- Initial release
- Basic form functionality
- Summary page with charts
- Local storage implementation

---

**Note**: This project was created as an educational homework project to demonstrate web development skills including HTML, CSS, JavaScript, data persistence, and data visualization.
# Fauxllowers

A simple web application that helps you identify "fauxllowers" on Instagram - people you follow who don't follow you back.

## What it does

Fauxllowers analyzes your Instagram follower and following data to show you:

- Who you follow but doesn't follow you back
- A count of your fauxllowers
- An interactive list where you can check off accounts you've decided to unfollow

## How to use

1. **Download your Instagram data:**
   - Go to your Instagram settings
   - Request a download of your data
   - Wait for Instagram to email you the download link
   - Download and extract the ZIP file

2. **Find the JSON files:**
   - Look for `followers_1.json` (or similar) in the `followers_and_following` folder
   - Look for `following.json` in the same folder

3. **Use the app:**
   - Open `index.html` in your web browser
   - Upload your followers JSON file
   - Upload your following JSON file
   - Click "Analyze"
   - Review your fauxllowers list
   - Check off accounts you want to unfollow

## Important notes

- This app runs entirely in your browser - no data is sent to any server
- Your Instagram data remains private and local
- The analysis is not live - you'll need to re-download your data to see updates
- Always review Instagram's terms before downloading your data

## Files

- `index.html` - Main HTML structure
- `index.js` - JavaScript logic for file processing and analysis
- `styles.css` - Styling with a purple gradient theme
- `README.md` - This file

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- Pico CSS framework for responsive design

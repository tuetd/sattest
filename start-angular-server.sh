#!/bin/bash
echo "Starting Angular AcePrep application..."
cd angular-aceprep
echo "Installing dependencies..."
npm install
echo "Starting development server on port 4200..."
ng serve --host 0.0.0.0 --port 4200 --disable-host-check
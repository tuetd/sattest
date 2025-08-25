#!/bin/bash
echo "Starting Angular AcePrep server..."
echo "This will show you the Angular version of the landing page"
echo "with all the same features as the React version you saw earlier."
echo ""

# Navigate to Angular directory
cd angular-aceprep

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "Installing Angular dependencies..."
    npm install
fi

echo "Starting Angular development server on port 4200..."
echo "The Angular landing page will be available at http://localhost:4200"
echo ""

# Start the Angular development server
ng serve --host 0.0.0.0 --port 4200
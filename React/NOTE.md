To create React File
--------------------------------------------------
MAKE SURE YOU ARE ON THE RIGHT DIRECTORY!!!
--------------------------------------------------
STEP 1: npm create vite@latest <react file name> -- --template react 
STEP 2: New Terminal
STEP 3: cd react file name 
STEP 4: npm install 
STEP 5: npm pkg set scripts.lint="eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0" (Optional: May cause error you can skip this one)
STEP 6: npm pkg set scripts.preview="vite build && vite preview --host"
STEP 7: npm run preview  


TO RUN 
--------------------------------------------------
MAKE SURE YOU ARE ON THE RIGHT DIRECTORY!!!
--------------------------------------------------

npm run preview

# Credit Risk Analysis

A machine learning based application for predicting credit risk from financial and loan-related information.

The project includes data analysis, visualization, model training and a web application that uses the trained model to generate credit risk predictions.

## Project Overview

The main objective of the project is to use machine learning to identify the risk associated with a loan application based on factors such as income, loan amount and other applicant information.

The project includes:

1. Data preprocessing
2. Exploratory data analysis
3. Feature analysis
4. Machine learning model training
5. Model evaluation
6. Credit risk prediction through a web application

## Project Structure

```text
credit_risk_analysis/
│
├── backend/
│   └── ...
│
├── frontend/
│   └── ...
│
├── outputs/
│   └── ...
│
├── credit_risk_dataset.csv
├── credit_risk_model.pkl
│
├── Loan to Income Ratio vs Default.png
├── Top Factors Affecting Credit Risk.png
├── income Distribution by Loan Status.png
│
├── report.doc
└── .gitignore
```

## Dataset

The project uses `credit_risk_dataset.csv` for training and analysis.

The dataset contains financial and loan-related information that can be used to identify patterns associated with credit risk and loan default.

## Machine Learning Model

The trained model is stored in:

```text
credit_risk_model.pkl
```

The model is used by the application to generate predictions based on the input provided by the user.

The complete data analysis and model development process is included in the project files.

## Analysis

The repository contains visualizations used to analyse the relationship between different financial factors and credit risk.

Some of the included analysis includes:

* Loan-to-income ratio vs default
* Income distribution by loan status
* Factors affecting credit risk

The plots are available in the root directory.

## Web Application

The project contains separate frontend and backend components.

```text
Frontend
   |
   v
User Input
   |
   v
Backend
   |
   v
Trained ML Model
   |
   v
Credit Risk Prediction
```

The `backend` directory contains the server-side and prediction logic, while the `frontend` directory contains the user interface.

## Technologies Used

* Python
* Pandas
* NumPy
* Scikit-learn
* Matplotlib
* Seaborn
* Machine Learning
* Frontend web technologies
* Backend API

## Running the Project

Clone the repository:

```bash
git clone https://github.com/Tejeshwar-23/credit_risk_analysis.git
cd credit_risk_analysis
```

Install the required dependencies for the backend and frontend according to the files provided in their respective directories.

Start the backend application and then run the frontend application.

Refer to the `backend` and `frontend` directories for the respective project configuration.

## Results

The project includes analysis and model outputs used to evaluate the credit risk prediction system.

The generated visualizations can be found in the root directory, including:

* `Loan to Income Ratio vs Default.png`
* `Top Factors Affecting Credit Risk.png`
* `income Distribution by Loan Status.png`

## Report

The project report is included as:

```text
report.doc
```

It contains additional details about the project, methodology and analysis.

## Disclaimer

This project is developed for educational purposes. Credit risk predictions should not be used as the sole basis for real-world lending decisions. Actual credit assessment requires additional financial information, regulatory considerations and professional review.

## Author

Tejeshwar

GitHub: https://github.com/Tejeshwar-23

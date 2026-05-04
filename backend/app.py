import os
import joblib
import pandas as pd
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "credit_risk_model.pkl")

# Load model globally for low latency
print(f"Loading model from {MODEL_PATH}...")
model = joblib.load(MODEL_PATH)
try:
    EXPECTED_COLUMNS = list(model.feature_names_in_)
    # Save column names for reference if needed
    joblib.dump(EXPECTED_COLUMNS, os.path.join(os.path.dirname(__file__), "model_columns.pkl"))
except AttributeError:
    # Fallback to the known columns if the model doesn't expose them
    EXPECTED_COLUMNS = [
        'person_age', 'person_income', 'person_emp_length', 'loan_amnt',
        'loan_int_rate', 'loan_percent_income', 'cb_person_cred_hist_length',
        'loan_income_ratio', 'person_home_ownership_OTHER',
        'person_home_ownership_OWN', 'person_home_ownership_RENT',
        'loan_intent_EDUCATION', 'loan_intent_HOMEIMPROVEMENT',
        'loan_intent_MEDICAL', 'loan_intent_PERSONAL', 'loan_intent_VENTURE',
        'loan_grade_B', 'loan_grade_C', 'loan_grade_D', 'loan_grade_E',
        'loan_grade_F', 'loan_grade_G', 'cb_person_default_on_file_Y',
        'emp_length_group_2-5', 'emp_length_group_5-10', 'emp_length_group_10+'
    ]

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"})

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        if not data:
            return jsonify({"error": "No input data provided"}), 400
        
        # Extract inputs from form
        try:
            person_income = float(data.get('income', 0))
            loan_amnt = float(data.get('loanAmount', 0))
            person_emp_length = float(data.get('employmentLength', 0))
            loan_intent = str(data.get('loanPurpose', '')).upper()
        except ValueError:
            return jsonify({"error": "Invalid numeric input"}), 400

        # Validate basic constraints
        if person_income < 0 or loan_amnt < 0 or person_emp_length < 0:
            return jsonify({"error": "Values cannot be negative"}), 400

        # Feature engineering
        loan_income_ratio = loan_amnt / (person_income + 1)
        loan_percent_income = loan_income_ratio
        
        # Initialize a dictionary with zeros for all expected columns
        feature_dict = {col: 0.0 for col in EXPECTED_COLUMNS}
        
        # 1. Fill default numeric inputs
        feature_dict['person_age'] = 30.0 # Default assumption
        feature_dict['person_income'] = person_income
        feature_dict['person_emp_length'] = person_emp_length
        feature_dict['loan_amnt'] = loan_amnt
        feature_dict['loan_int_rate'] = 11.0 # Default median rate
        feature_dict['loan_percent_income'] = loan_percent_income
        feature_dict['cb_person_cred_hist_length'] = 5.0 # Default assumption
        feature_dict['loan_income_ratio'] = loan_income_ratio
        
        # 2. Fill default categoricals (Renters, Grade B, No default history)
        feature_dict['person_home_ownership_RENT'] = 1.0
        feature_dict['loan_grade_B'] = 1.0
        feature_dict['cb_person_default_on_file_Y'] = 0.0
        
        # 3. One-hot encode loan intent
        intent_col = f'loan_intent_{loan_intent}'
        if intent_col in feature_dict:
            feature_dict[intent_col] = 1.0
            
        # 4. Employment length group
        if 2 <= person_emp_length <= 5:
            feature_dict['emp_length_group_2-5'] = 1.0
        elif 5 < person_emp_length <= 10:
            feature_dict['emp_length_group_5-10'] = 1.0
        elif person_emp_length > 10:
            feature_dict['emp_length_group_10+'] = 1.0
            
        # Convert to DataFrame to ensure exact column order
        df = pd.DataFrame([feature_dict])
        df = df[EXPECTED_COLUMNS] # Align strictly
        
        # Predict
        proba = model.predict_proba(df)[0][1] # Probability of default/risk (class 1)
        
        # Logic rules
        if proba > 0.7:
            risk_level = "High"
            decision = "Reject Loan"
        elif proba >= 0.4:
            risk_level = "Medium"
            decision = "Manual Review"
        else:
            risk_level = "Low"
            decision = "Approve Loan"
            
        # Explanations and suggestions
        reasons = []
        suggestions = []
        
        if loan_income_ratio > 0.4:
            reasons.append("High financial burden (loan amount is large compared to income)")
            suggestions.append("Consider reducing the requested loan amount.")
            
        if person_income < 30000:
            reasons.append("Limited repayment capacity due to lower income bracket")
            suggestions.append("Applying with a co-signer might improve approval chances.")
            
        if person_emp_length < 2:
            reasons.append("Low job stability (short employment history)")
            suggestions.append("Providing additional proof of steady income may help.")
            
        if not reasons:
            reasons.append("Applicant profile falls within acceptable parameters.")
            
        if not suggestions and risk_level != "Low":
            suggestions.append("Please provide additional financial documents for further review.")
        elif not suggestions and risk_level == "Low":
            suggestions.append("Proceed with standard onboarding.")

        return jsonify({
            "risk_probability": round(float(proba), 4),
            "risk_level": risk_level,
            "decision": decision,
            "reasons": reasons,
            "suggestions": suggestions
        })
        
    except Exception as e:
        import traceback
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5001, debug=True)

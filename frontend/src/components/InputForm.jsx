import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

const InputForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    income: '',
    loanAmount: '',
    employmentLength: '',
    loanPurpose: 'PERSONAL'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      income: Number(formData.income),
      loanAmount: Number(formData.loanAmount),
      employmentLength: Number(formData.employmentLength),
      loanPurpose: formData.loanPurpose
    });
  };

  return (
    <div className="card">
      <h2 className="card-title">Applicant Details</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="income">Annual Income ($)</label>
          <input
            type="number"
            id="income"
            name="income"
            className="form-control"
            value={formData.income}
            onChange={handleChange}
            min="0"
            required
            placeholder="e.g., 60000"
          />
        </div>

        <div className="form-group">
          <label htmlFor="loanAmount">Loan Amount ($)</label>
          <input
            type="number"
            id="loanAmount"
            name="loanAmount"
            className="form-control"
            value={formData.loanAmount}
            onChange={handleChange}
            min="0"
            required
            placeholder="e.g., 15000"
          />
        </div>

        <div className="form-group">
          <label htmlFor="employmentLength">Employment Length (Years)</label>
          <input
            type="number"
            id="employmentLength"
            name="employmentLength"
            className="form-control"
            value={formData.employmentLength}
            onChange={handleChange}
            min="0"
            step="0.1"
            required
            placeholder="e.g., 3.5"
          />
        </div>

        <div className="form-group">
          <label htmlFor="loanPurpose">Loan Purpose</label>
          <select
            id="loanPurpose"
            name="loanPurpose"
            className="form-control"
            value={formData.loanPurpose}
            onChange={handleChange}
            required
          >
            <option value="PERSONAL">Personal</option>
            <option value="EDUCATION">Education</option>
            <option value="MEDICAL">Medical</option>
            <option value="VENTURE">Venture</option>
            <option value="HOMEIMPROVEMENT">Home Improvement</option>
            <option value="DEBTCONSOLIDATION">Debt Consolidation</option>
          </select>
        </div>

        <button type="submit" className="btn-submit" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="spinner" size={20} />
              Analyzing...
            </>
          ) : (
            'Analyze Credit Risk'
          )}
        </button>
      </form>
    </div>
  );
};

export default InputForm;

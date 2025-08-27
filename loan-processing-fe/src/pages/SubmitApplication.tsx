import { useReducer, useState } from "react";
import { useNavigate } from "react-router-dom";
import type {
  LoanInfo,
  EmploymentDetails,
  User,
} from "../interface/interfaces";
import { submitApplication } from "../api/applicationListApi";

interface ApplicationDetails {
  user: User;
  employmentDetails: EmploymentDetails;
  loanInfo: LoanInfo;
}

type Action =
  | {
      type: "UPDATE_FIELD";
      path: string;
      value: any;
    }
  | {
      type: "RESET_FORM";
    };

const setNestedProperty = (obj: any, path: string, value: any) => {
  const keys = path.split(".");
  const lastKey = keys.pop()!;
  const target = keys.reduce((current, key) => {
    if (!current[key]) current[key] = {};
    return current[key];
  }, obj);
  target[lastKey] = value;
};

const getInitialState = (): ApplicationDetails => ({
  user: {
    id: 0,
    firstName: "",
    middleName: "",
    lastName: "",
    dateOfBirth: "",
    maritalStatus: "",
    ssnNumber: "",
    score: -1,
    address: {
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
    },
    contactInfo: {
      homePhone: "",
      officePhone: "",
      mobile: "",
      email: "",
    },
    applications: null,
    employmentDetails: null,
  },
  loanInfo: {
    id: 0,
    loanAmount: 0,
    loanPurpose: "",
    applicationDate: "",
    description: "",
    status: "PENDING",
    declineReason: "",
  },
  employmentDetails: {
    id: 0,
    employerName: "",
    experienceYears: 0,
    experienceMonths: 0,
    annualSalary: 0,
    designation: "",
    address: {
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
    },
  },
});

const applicationReducer = (
  state: ApplicationDetails | null,
  action: Action
): ApplicationDetails => {
  switch (action.type) {
    case "UPDATE_FIELD": {
      const currentState = state || getInitialState();
      // Create a deep copy
      const clonedState = JSON.parse(JSON.stringify(currentState));
      setNestedProperty(clonedState, action.path, action.value);
      return clonedState;
    }
    case "RESET_FORM": {
      return getInitialState();
    }
    default:
      return state || getInitialState();
  }
};
export const SubmitApplication = () => {
  const [applicationDetails, dispatch] = useReducer(
    applicationReducer,
    null,
    () => getInitialState() // Lazy initial state
  );
  const navigate = useNavigate();
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Submitting:", applicationDetails);
    try {
      await submitApplication(applicationDetails);
      setShowSuccessModal(true);
    } catch (err) {
      console.log("Error submiting application" + err);
      alert("Error submitting application. Please try again later.");
    }
  };

  const handleReset = () => {
    dispatch({ type: "RESET_FORM" });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
    path: string
  ) => {
    const value =
      e.target.type === "number" ? Number(e.target.value) : e.target.value;
    dispatch({ type: "UPDATE_FIELD", path, value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/40 text-center">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
                Loan Application Form
              </h1>
              <p className="text-gray-600 text-lg font-medium">
                Complete your loan application with accurate information
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* User Details Section */}
            {/* User Details Section */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-100 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Personal Details
                  </h3>
                </div>
              </div>
              <div className="p-8">
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      First Name
                    </label>
                    <input
                      type="text"
                      name="user.firstName"
                      value={applicationDetails.user.firstName}
                      onChange={(e) => handleChange(e, "user.firstName")}
                      placeholder="Enter your first name"
                      className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Middle Name
                    </label>
                    <input
                      type="text"
                      name="user.middleName"
                      value={applicationDetails.user.middleName}
                      onChange={(e) => handleChange(e, "user.middleName")}
                      placeholder="Enter your middle name (optional)"
                      className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Last Name
                    </label>
                    <input
                      type="text"
                      name="user.lastName"
                      value={applicationDetails.user.lastName}
                      onChange={(e) => handleChange(e, "user.lastName")}
                      placeholder="Enter your last name"
                      className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Personal Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      name="user.dateOfBirth"
                      value={applicationDetails.user.dateOfBirth}
                      onChange={(e) => handleChange(e, "user.dateOfBirth")}
                      className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Marital Status
                    </label>
                    <select
                      name="user.maritalStatus"
                      value={applicationDetails.user.maritalStatus}
                      onChange={(e) => handleChange(e, "user.maritalStatus")}
                      className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800"
                    >
                      <option value="">Select marital status</option>
                      <option value="SINGLE">Single</option>
                      <option value="MARRIED">Married</option>
                      <option value="DIVORCED">Divorced</option>
                      <option value="WIDOWED">Widowed</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      SSN Number
                    </label>
                    <input
                      type="text"
                      name="user.ssnNumber"
                      value={applicationDetails.user.ssnNumber}
                      onChange={(e) => handleChange(e, "user.ssnNumber")}
                      placeholder="XXX-XX-XXXX"
                      className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                </div>

                {/* Contact Information */}
                <div className="border-t border-blue-100 pt-8 mb-8">
                  <h4 className="block text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    Contact Information
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="user.contactInfo.email"
                        value={applicationDetails.user.contactInfo.email}
                        onChange={(e) =>
                          handleChange(e, "user.contactInfo.email")
                        }
                        placeholder="Enter your email address"
                        className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        name="user.contactInfo.mobile"
                        value={applicationDetails.user.contactInfo.mobile}
                        onChange={(e) =>
                          handleChange(e, "user.contactInfo.mobile")
                        }
                        placeholder="Enter your mobile number"
                        className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Address Information */}
                <div className="border-t border-blue-100 pt-8">
                  <h4 className="block text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-blue-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    Home Address
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Address Line 1
                      </label>
                      <input
                        type="text"
                        name="user.address.addressLine1"
                        value={applicationDetails.user.address.addressLine1}
                        onChange={(e) =>
                          handleChange(e, "user.address.addressLine1")
                        }
                        placeholder="Street address"
                        className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        name="user.address.addressLine2"
                        value={applicationDetails.user.address.addressLine2}
                        onChange={(e) =>
                          handleChange(e, "user.address.addressLine2")
                        }
                        placeholder="Apartment, suite, etc. (optional)"
                        className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        City
                      </label>
                      <input
                        type="text"
                        name="user.address.city"
                        value={applicationDetails.user.address.city}
                        onChange={(e) => handleChange(e, "user.address.city")}
                        placeholder="City"
                        className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        State
                      </label>
                      <input
                        type="text"
                        name="user.address.state"
                        value={applicationDetails.user.address.state}
                        onChange={(e) => handleChange(e, "user.address.state")}
                        placeholder="State"
                        className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="block text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="user.address.postalCode"
                        value={applicationDetails.user.address.postalCode}
                        onChange={(e) =>
                          handleChange(e, "user.address.postalCode")
                        }
                        placeholder="Postal code"
                        className="w-full px-4 py-3 bg-blue-50/50 border border-blue-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Loan Application Section */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-100 overflow-hidden">
              <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Loan Application
                  </h3>
                </div>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Loan Amount
                    </label>
                    <input
                      type="number"
                      name="loanInfo.loanAmount"
                      value={applicationDetails.loanInfo.loanAmount}
                      onChange={(e) => handleChange(e, "loanInfo.loanAmount")}
                      placeholder="Enter loan amount"
                      className="w-full px-4 py-3 bg-purple-50/50 border border-purple-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Loan Purpose
                    </label>
                    <input
                      type="text"
                      name="loanInfo.loanPurpose"
                      value={applicationDetails.loanInfo.loanPurpose}
                      onChange={(e) => handleChange(e, "loanInfo.loanPurpose")}
                      placeholder="Purpose of loan"
                      className="w-full px-4 py-3 bg-purple-50/50 border border-purple-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Description
                    </label>
                    <textarea
                      name="loanInfo.description"
                      value={applicationDetails.loanInfo.description}
                      onChange={(e) => handleChange(e, "loanInfo.description")}
                      placeholder="Provide additional details about your loan request"
                      rows={4}
                      className="w-full px-4 py-3 bg-purple-50/50 border border-purple-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500 resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Employment Details Section */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-pink-100 overflow-hidden">
              <div className="bg-gradient-to-r from-pink-500 to-blue-500 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <svg
                      className="w-5 h-5 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Employment Details
                  </h3>
                </div>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Employer Name
                    </label>
                    <input
                      type="text"
                      name="employmentDetails.employerName"
                      value={applicationDetails.employmentDetails.employerName}
                      onChange={(e) =>
                        handleChange(e, "employmentDetails.employerName")
                      }
                      placeholder="Company name"
                      className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Annual Salary
                    </label>
                    <input
                      type="number"
                      name="employmentDetails.annualSalary"
                      value={applicationDetails.employmentDetails.annualSalary}
                      onChange={(e) =>
                        handleChange(e, "employmentDetails.annualSalary")
                      }
                      placeholder="Annual salary"
                      className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Designation
                    </label>
                    <input
                      type="text"
                      name="employmentDetails.designation"
                      value={applicationDetails.employmentDetails.designation}
                      onChange={(e) =>
                        handleChange(e, "employmentDetails.designation")
                      }
                      placeholder="Job title"
                      className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                      Experience
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        name="employmentDetails.experienceYears"
                        value={
                          applicationDetails.employmentDetails.experienceYears
                        }
                        onChange={(e) =>
                          handleChange(e, "employmentDetails.experienceYears")
                        }
                        placeholder="Years"
                        className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                      <input
                        type="number"
                        name="employmentDetails.experienceMonths"
                        value={
                          applicationDetails.employmentDetails.experienceMonths
                        }
                        onChange={(e) =>
                          handleChange(e, "employmentDetails.experienceMonths")
                        }
                        placeholder="Months"
                        className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Employment Address */}
                <div className="border-t border-pink-100 pt-8">
                  <h4 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <svg
                      className="w-5 h-5 text-pink-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    Employment Address
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Address Line 1
                      </label>
                      <input
                        type="text"
                        name="employmentDetails.address.addressLine1"
                        value={
                          applicationDetails.employmentDetails.address
                            .addressLine1
                        }
                        onChange={(e) =>
                          handleChange(
                            e,
                            "employmentDetails.address.addressLine1"
                          )
                        }
                        placeholder="Street address"
                        className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        name="employmentDetails.address.addressLine2"
                        value={
                          applicationDetails.employmentDetails.address
                            .addressLine2
                        }
                        onChange={(e) =>
                          handleChange(
                            e,
                            "employmentDetails.address.addressLine2"
                          )
                        }
                        placeholder="Apartment, suite, etc. (optional)"
                        className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        City
                      </label>
                      <input
                        type="text"
                        name="employmentDetails.address.city"
                        value={
                          applicationDetails.employmentDetails.address.city
                        }
                        onChange={(e) =>
                          handleChange(e, "employmentDetails.address.city")
                        }
                        placeholder="City"
                        className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        State
                      </label>
                      <input
                        type="text"
                        name="employmentDetails.address.state"
                        value={
                          applicationDetails.employmentDetails.address.state
                        }
                        onChange={(e) =>
                          handleChange(e, "employmentDetails.address.state")
                        }
                        placeholder="State"
                        className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <label className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        name="employmentDetails.address.postalCode"
                        value={
                          applicationDetails.employmentDetails.address
                            .postalCode
                        }
                        onChange={(e) =>
                          handleChange(
                            e,
                            "employmentDetails.address.postalCode"
                          )
                        }
                        placeholder="Postal code"
                        className="w-full px-4 py-3 bg-pink-50/50 border border-pink-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/40">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Submit Application
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-8 py-4 bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-700 font-semibold rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Reset Form
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/home")}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-600 hover:text-gray-700 font-medium rounded-xl shadow-sm hover:shadow-md border border-gray-200 hover:border-gray-300 transition-all duration-200"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                    />
                  </svg>
                  Back to Home
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
      {/* Success Modal - Add this to your submit form page */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/40 max-w-md w-full overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="bg-gradient-to-r from-pink-400 to-blue-400 p-8 text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Application Submitted!
              </h2>
              <p className="text-blue-100">
                Successfully submitted to ScoreWise
              </p>
            </div>

            {/* Content */}
            <div className="p-8">
              <div className="text-center mb-6">
                <p className="text-gray-600 leading-relaxed mb-4">
                  Your application will be reviewed within 24-48 hours. You'll
                  receive an email notification with updates.
                </p>

                <div className="bg-blue-50 rounded-xl p-4 mb-6">
                  <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">
                    Reference Number
                  </p>
                  <p className="text-lg font-bold text-gray-800">
                    SW-{Date.now().toString().slice(-8)}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    navigate("/view-applications");
                  }}
                  className="w-full px-6 py-3 bg-gradient-to-r from-pink-500 to-blue-500 hover:from-pink-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  View All Applications
                </button>

                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full px-6 py-3 bg-white border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-700 font-semibold rounded-xl transition-all duration-300"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

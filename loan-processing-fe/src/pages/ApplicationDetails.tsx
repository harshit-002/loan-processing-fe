import { useEffect, useState } from "react";
import { getApplicationById } from "../api/applicationListApi";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import type {
  LoanInfo,
  EmploymentDetails,
  User,
} from "../interface/interfaces";

export interface ApplicationDetails {
  user: User;
  employmentDetails: EmploymentDetails;
  loanInfo: LoanInfo;
}

export const ApplicationDetails = () => {
  const [applicationDetail, setApplicationDetails] =
    useState<ApplicationDetails | null>(null);
  const { id } = useParams();

  useEffect(() => {
    if (typeof id === "string") {
      getApplicationById(id)
        .then((res) => {
          //   console.log("application id: ", id);
          //   console.log(res);

          const data = res.data.data;
          const userData = data.user as Partial<User> | undefined;
          const applicationData = data.loanInfo as
            | Partial<LoanInfo>
            | undefined;
          const employmentDetailsData = data.employmentDetails as
            | Partial<EmploymentDetails>
            | undefined;

          const user: User = {
            id: userData?.id ?? 0,
            firstName: userData?.firstName ?? "",
            middleName: userData?.middleName ?? "",
            lastName: userData?.lastName ?? "",
            dateOfBirth: userData?.dateOfBirth ?? "",
            maritalStatus: userData?.maritalStatus ?? "",
            ssnNumber: userData?.ssnNumber ?? "",
            score: userData?.score ?? 0,
            address: userData?.address ?? {
              addressLine1: "",
              addressLine2: "",
              city: "",
              state: "",
              postalCode: "",
            },
            contactInfo: userData?.contactInfo ?? {
              homePhone: "",
              officePhone: "",
              mobile: "",
              email: "",
            },
            applications: userData?.applications ?? null,
            employmentDetails: userData?.employmentDetails ?? null,
          };

          const application: LoanInfo = {
            id: applicationData?.id ?? 0,
            loanAmount: applicationData?.loanAmount ?? 0,
            loanPurpose: applicationData?.loanPurpose ?? "",
            applicationDate: applicationData?.applicationDate ?? "",
            description: applicationData?.description ?? "",
            status: applicationData?.status ?? "",
            declineReason: applicationData?.declineReason ?? "",
          };

          const employmentDetails: EmploymentDetails = {
            id: employmentDetailsData?.id ?? 0,
            employerName: employmentDetailsData?.employerName ?? "",
            experienceYears: employmentDetailsData?.experienceYears ?? 0,
            experienceMonths: employmentDetailsData?.experienceMonths ?? 0,
            annualSalary: employmentDetailsData?.annualSalary ?? 0,
            designation: employmentDetailsData?.designation ?? "",
            address: employmentDetailsData?.address ?? {
              addressLine1: "",
              addressLine2: "",
              city: "",
              state: "",
              postalCode: "",
            },
          };

          setApplicationDetails({
            user: user,
            employmentDetails: employmentDetails,
            loanInfo: application,
          });
        })
        .catch((err) => {
          console.log("Error fetching application details: ", err);
        });
    }
  }, [id]);

  const user = applicationDetail?.user;
  const employmentDetails = applicationDetail?.employmentDetails;
  const loanApplication = applicationDetail?.loanInfo;

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-100/30 via-purple-100/30 to-pink-100/30 opacity-50"></div>

      <div className="relative z-10 p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex items-center justify-between mb-12 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-purple-100">
            <button
              onClick={() => navigate("/view-applications")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Applications
            </button>

            <h1 className="text-3xl font-bold text-gray-800">
              Application Details Overview
            </h1>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-12 gap-8">
            {/* Personal Details - Left Column */}
            <div className="col-span-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 h-full">
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-8 pb-4 border-b border-blue-100">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
                      <svg
                        className="w-6 h-6 text-white"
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
                    <h2 className="text-2xl font-bold text-gray-800">
                      Personal Details
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        label: "Full Name",
                        value: `${user?.firstName || "N/A"} ${
                          user?.middleName || ""
                        } ${user?.lastName || ""}`,
                      },
                      {
                        label: "Date of Birth",
                        value: user?.dateOfBirth || "N/A",
                      },
                      {
                        label: "Marital Status",
                        value: user?.maritalStatus || "N/A",
                      },
                      { label: "SSN Number", value: user?.ssnNumber || "N/A" },
                      { label: "Credit Score", value: user?.score ?? "N/A" },
                      {
                        label: "Email",
                        value: user?.contactInfo?.email || "N/A",
                      },
                      {
                        label: "Mobile",
                        value: user?.contactInfo?.mobile || "N/A",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="bg-blue-50/50 rounded-xl p-4 hover:bg-blue-50 transition-all duration-200"
                      >
                        <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">
                          {item.label}
                        </span>
                        <p className="text-gray-800 text-lg font-medium mt-1">
                          {item.value}
                        </p>
                      </div>
                    ))}

                    <div className="bg-blue-50/50 rounded-xl p-4 hover:bg-blue-50 transition-all duration-200">
                      <span className="text-blue-600 text-sm font-semibold uppercase tracking-wide">
                        Address
                      </span>
                      <p className="text-gray-800 text-lg font-medium mt-1">
                        {user?.address?.addressLine1 || ""},{" "}
                        {user?.address?.city || ""},{" "}
                        {user?.address?.state || ""}{" "}
                        {user?.address?.postalCode || ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Loan Details - Center Column */}
            <div className="col-span-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-purple-100 hover:shadow-xl transition-all duration-300 h-full">
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-8 pb-4 border-b border-purple-100">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                      <svg
                        className="w-6 h-6 text-white"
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
                    <h2 className="text-2xl font-bold text-gray-800">
                      Loan Details
                    </h2>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        label: "Loan Amount",
                        value: `$${loanApplication?.loanAmount || "N/A"}`,
                      },
                      {
                        label: "Purpose",
                        value: loanApplication?.loanPurpose || "N/A",
                      },
                      {
                        label: "Application Date",
                        value: loanApplication?.applicationDate || "N/A",
                      },
                      {
                        label: "Status",
                        value: loanApplication?.status || "N/A",
                      },
                      {
                        label: "Decline Reason",
                        value: loanApplication?.declineReason || "N/A",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="bg-purple-50/50 rounded-xl p-4 hover:bg-purple-50 transition-all duration-200"
                      >
                        <span className="text-purple-600 text-sm font-semibold uppercase tracking-wide">
                          {item.label}
                        </span>
                        <p className="text-gray-800 text-lg font-medium mt-1">
                          {item.value}
                        </p>
                      </div>
                    ))}

                    <div className="bg-purple-50/50 rounded-xl p-4 hover:bg-purple-50 transition-all duration-200">
                      <span className="text-purple-600 text-sm font-semibold uppercase tracking-wide">
                        Description
                      </span>
                      <p className="text-gray-800 text-lg font-medium mt-1 leading-relaxed">
                        {loanApplication?.description || "N/A"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Employment Details - Right Column */}
            <div className="col-span-4">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-pink-100 hover:shadow-xl transition-all duration-300 h-full">
                <div className="p-8">
                  <div className="flex items-center gap-4 mb-8 pb-4 border-b border-pink-100">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center shadow-md">
                      <svg
                        className="w-6 h-6 text-white"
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
                    <h2 className="text-2xl font-bold text-gray-800">
                      Employment Details
                    </h2>
                  </div>

                  {employmentDetails ? (
                    <div className="space-y-4">
                      {[
                        {
                          label: "Employer",
                          value: employmentDetails.employerName || "N/A",
                        },
                        {
                          label: "Designation",
                          value: employmentDetails.designation || "N/A",
                        },
                        {
                          label: "Experience",
                          value: `${
                            employmentDetails.experienceYears ?? "0"
                          } years ${
                            employmentDetails.experienceMonths ?? "0"
                          } months`,
                        },
                        {
                          label: "Annual Salary",
                          value: `$${employmentDetails.annualSalary || "N/A"}`,
                        },
                      ].map((item, index) => (
                        <div
                          key={index}
                          className="bg-pink-50/50 rounded-xl p-4 hover:bg-pink-50 transition-all duration-200"
                        >
                          <span className="text-pink-600 text-sm font-semibold uppercase tracking-wide">
                            {item.label}
                          </span>
                          <p className="text-gray-800 text-lg font-medium mt-1">
                            {item.value}
                          </p>
                        </div>
                      ))}

                      <div className="bg-pink-50/50 rounded-xl p-4 hover:bg-pink-50 transition-all duration-200">
                        <span className="text-pink-600 text-sm font-semibold uppercase tracking-wide">
                          Office Address
                        </span>
                        <p className="text-gray-800 text-lg font-medium mt-1 leading-relaxed">
                          {employmentDetails.address?.addressLine1 || ""},{" "}
                          {employmentDetails.address?.city || ""},{" "}
                          {employmentDetails.address?.state || ""}{" "}
                          {employmentDetails.address?.postalCode || ""}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center h-64">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <svg
                            className="w-10 h-10 text-pink-400"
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
                        </div>
                        <p className="text-gray-600 text-lg font-medium">
                          No employment details available
                        </p>
                        <p className="text-gray-400 text-sm mt-2">
                          Information will appear here when provided
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Optional Stats Section at Bottom */}
          <div className="mt-8 bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="grid grid-cols-4 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-xl">
                <div className="text-2xl font-bold text-blue-600">
                  {user?.score ?? "N/A"}
                </div>
                <div className="text-sm text-blue-500 uppercase tracking-wide">
                  Credit Score
                </div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-xl">
                <div className="text-2xl font-bold text-purple-600">
                  ${loanApplication?.loanAmount || "0"}
                </div>
                <div className="text-sm text-purple-500 uppercase tracking-wide">
                  Loan Amount
                </div>
              </div>
              <div className="text-center p-4 bg-pink-50 rounded-xl">
                <div className="text-2xl font-bold text-pink-600">
                  ${employmentDetails?.annualSalary || "0"}
                </div>
                <div className="text-sm text-pink-500 uppercase tracking-wide">
                  Annual Salary
                </div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-xl">
                <div className="text-2xl font-bold text-gray-600">
                  {loanApplication?.status || "N/A"}
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-wide">
                  Status
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export interface QuotationPayload {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export interface QuotationResponse {
  success: boolean;
  message: string;
  data?: { id: string; fullName: string; service: string };
  error?: string;
}

export const submitQuotation = async (
  payload: QuotationPayload
): Promise<QuotationResponse> => {
  const res = await fetch(`${API_BASE_URL}/quotations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }

  return data;
};

export interface LeadPayload {
  fullName: string;
  phone: string;
  email: string;
  interest: string;
}

export const submitLead = async (payload: LeadPayload): Promise<QuotationResponse> => {
  const res = await fetch(`${API_BASE_URL}/leads`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Something went wrong. Please try again.");
  }

  return data;
};

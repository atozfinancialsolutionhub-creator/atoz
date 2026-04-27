// Sub-service slug → image mapping
import lifeHealth from "@/assets/services/life-health-insurance.jpg";
import vehicle from "@/assets/services/vehicle-insurance.jpg";
import propertyFire from "@/assets/services/property-fire-stock-insurance.jpg";
import travel from "@/assets/services/travel-insurance.jpg";
import cargoMarine from "@/assets/services/cargo-marine-transport-insurance.jpg";
import smeEmployer from "@/assets/services/sme-employer-insurance.jpg";
import cropCattle from "@/assets/services/crop-cattle-insurance.jpg";
import groupAccident from "@/assets/services/group-personal-accident.jpg";
import mutualFund from "@/assets/services/mutual-fund-sip-swp-rd.jpg";
import equityUlip from "@/assets/services/equity-ulip.jpg";
import realEstateGold from "@/assets/services/real-estate-gold-bonds.jpg";
import educationMarriage from "@/assets/services/education-marriage-retirement.jpg";
import fixedDeposits from "@/assets/services/fixed-deposits-bonds.jpg";
import npsPpf from "@/assets/services/nps-ppf-sukanya.jpg";
import individualTax from "@/assets/services/individual-tax-filing.jpg";
import companyTax from "@/assets/services/company-tax-filing.jpg";
import gstFiling from "@/assets/services/gst-filing-consultation.jpg";
import portfolioMgmt from "@/assets/services/portfolio-management.jpg";
import personalLoans from "@/assets/services/personal-loans.jpg";
import businessLoans from "@/assets/services/business-loans.jpg";
import homeLoans from "@/assets/services/home-property-loans.jpg";
import goldVehicle from "@/assets/services/gold-vehicle-loans.jpg";

export const serviceImages: Record<string, string> = {
  "life-health-insurance": lifeHealth,
  "vehicle-insurance": vehicle,
  "property-fire-stock-insurance": propertyFire,
  "travel-insurance": travel,
  "cargo-marine-transport-insurance": cargoMarine,
  "sme-employer-insurance": smeEmployer,
  "crop-cattle-insurance": cropCattle,
  "group-personal-accident": groupAccident,
  "mutual-fund-sip-swp-rd": mutualFund,
  "equity-ulip": equityUlip,
  "real-estate-gold-bonds": realEstateGold,
  "education-marriage-retirement": educationMarriage,
  "fixed-deposits-bonds": fixedDeposits,
  "nps-ppf-sukanya": npsPpf,
  "individual-tax-filing": individualTax,
  "company-tax-filing": companyTax,
  "gst-filing-consultation": gstFiling,
  "portfolio-management": portfolioMgmt,
  "personal-loans": personalLoans,
  "business-loans": businessLoans,
  "home-property-loans": homeLoans,
  "gold-vehicle-loans": goldVehicle,
};

import React, { useState } from 'react';
import { Calculator, Wrench, Flame } from 'lucide-react';

// Helper function to convert decimal to fraction (nearest 1/16th inch, reduced to lowest terms)
const decimalToFraction = (decimal) => {
  const inches = Math.floor(decimal);
  const remainder = decimal - inches;
  
  // Round to nearest 16th
  const sixteenths = Math.round(remainder * 16);
  
  if (sixteenths === 0) {
    return inches === 0 ? '0' : `${inches}`;
  }
  
  if (sixteenths === 16) {
    return `${inches + 1}`;
  }
  
  // Reduce fraction to lowest terms
  const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
  const divisor = gcd(sixteenths, 16);
  const numerator = sixteenths / divisor;
  const denominator = 16 / divisor;
  
  const fractionPart = `${numerator}/${denominator}`;
  
  if (inches === 0) {
    return fractionPart;
  }
  
  return `${inches}-${fractionPart}`;
};

// Helper function to convert inches to millimeters
const inchesToMM = (inches) => {
  return (inches * 25.4).toFixed(1);
};

// Helper function to convert decimal minutes to minutes:seconds
const decimalMinToMinSec = (decimalMin) => {
  const minutes = Math.floor(decimalMin);
  const seconds = Math.round((decimalMin - minutes) * 60);
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
};

// Helper function to format dimension based on unit preference
const formatDimension = (decimal, unit) => {
  if (unit === 'fractional') {
    return decimalToFraction(decimal) + '"';
  } else if (unit === 'decimal') {
    return decimal.toFixed(2) + '"';
  } else if (unit === 'metric') {
    return inchesToMM(decimal) + ' mm';
  }
  return decimal;
};

// Victaulic fitting data - Official dimensions from Victaulic catalog 07.01
const victaulicData = {
  'No. 10 (90° Elbow)': {
    sizes: {
      '3/4"': { cToE: 2.25, weight: 0.5 },
      '1"': { cToE: 2.25, weight: 0.6 },
      '1-1/4"': { cToE: 2.75, weight: 0.8 },
      '1-1/2"': { cToE: 2.75, weight: 1.0 },
      '2"': { cToE: 3.25, weight: 1.8 },
      '2-1/2"': { cToE: 3.75, weight: 3.0 },
      '3"': { cToE: 4.25, weight: 4.5 },
      '3-1/2"': { cToE: 4.50, weight: 5.6 },
      '4"': { cToE: 5.00, weight: 6.8 },
      '5"': { cToE: 5.50, weight: 10.1 },
      '6"': { cToE: 6.50, weight: 15.3 },
      '8"': { cToE: 7.75, weight: 27.5 },
      '10"': { cToE: 9.00, weight: 50.0 },
      '12"': { cToE: 10.00, weight: 79.3 },
      '14"': { cToE: 14.00, weight: 146.0 },
      '16"': { cToE: 16.00, weight: 190.0 },
      '18"': { cToE: 18.00, weight: 241.0 },
      '20"': { cToE: 20.00, weight: 296.0 },
      '24"': { cToE: 24.00, weight: 475.0 },
    }
  },
  'No. 11 (45° Elbow)': {
    sizes: {
      '3/4"': { cToE: 1.50, weight: 0.5 },
      '1"': { cToE: 1.75, weight: 0.5 },
      '1-1/4"': { cToE: 1.75, weight: 0.6 },
      '1-1/2"': { cToE: 1.75, weight: 0.8 },
      '2"': { cToE: 2.00, weight: 1.3 },
      '2-1/2"': { cToE: 2.25, weight: 2.1 },
      '3"': { cToE: 2.50, weight: 3.0 },
      '3-1/2"': { cToE: 2.75, weight: 4.0 },
      '4"': { cToE: 3.00, weight: 5.2 },
      '5"': { cToE: 3.25, weight: 7.4 },
      '6"': { cToE: 3.50, weight: 10.2 },
      '8"': { cToE: 4.25, weight: 18.6 },
      '10"': { cToE: 4.75, weight: 37.5 },
      '12"': { cToE: 5.25, weight: 45.0 },
      '14"': { cToE: 5.80, weight: 78.0 },
      '16"': { cToE: 6.63, weight: 88.2 },
      '18"': { cToE: 7.46, weight: 123.0 },
      '20"': { cToE: 8.28, weight: 151.0 },
      '24"': { cToE: 9.94, weight: 240.0 },
    }
  },
  'No. 100 (90° Long Radius)': {
    sizes: {
      '3/4"': { cToE: 2.50, weight: 0.4 },
      '1"': { cToE: 2.88, weight: 0.8 },
      '1-1/4"': { cToE: 3.25, weight: 1.1 },
      '1-1/2"': { cToE: 3.63, weight: 2.2 },
      '2"': { cToE: 4.38, weight: 2.6 },
      '2-1/2"': { cToE: 5.13, weight: 3.4 },
      '3"': { cToE: 5.88, weight: 6.0 },
      '3-1/2"': { cToE: 6.63, weight: 8.7 },
      '4"': { cToE: 7.50, weight: 10.8 },
      '5"': { cToE: 9.25, weight: 18.0 },
      '6"': { cToE: 10.75, weight: 30.4 },
      '8"': { cToE: 14.25, weight: 68.5 },
      '10"': { cToE: 15.00, weight: 81.6 },
      '12"': { cToE: 18.00, weight: 138.0 },
      '14"': { cToE: 21.00, weight: 222.7 },
      '16"': { cToE: 24.00, weight: 302.0 },
      '18"': { cToE: 27.00, weight: 421.8 },
      '20"': { cToE: 30.00, weight: 498.2 },
      '24"': { cToE: 36.00, weight: 765.0 },
    }
  },
  'No. 110 (45° Long Radius)': {
    sizes: {
      '3/4"': { cToE: 1.75, weight: 0.4 },
      '1"': { cToE: 2.25, weight: 0.6 },
      '1-1/4"': { cToE: 2.38, weight: 0.9 },
      '1-1/2"': { cToE: 2.50, weight: 1.1 },
      '2"': { cToE: 2.75, weight: 1.9 },
      '2-1/2"': { cToE: 3.13, weight: 3.0 },
      '3"': { cToE: 3.38, weight: 3.8 },
      '3-1/2"': { cToE: 3.63, weight: 5.6 },
      '4"': { cToE: 4.00, weight: 7.4 },
      '5"': { cToE: 4.25, weight: 14.8 },
      '6"': { cToE: 5.38, weight: 16.7 },
      '8"': { cToE: 7.25, weight: 36.0 },
      '10"': { cToE: 6.25, weight: 40.1 },
      '12"': { cToE: 7.50, weight: 69.6 },
      '14"': { cToE: 8.75, weight: 112.4 },
      '16"': { cToE: 10.00, weight: 158.7 },
      '18"': { cToE: 11.25, weight: 224.9 },
      '20"': { cToE: 12.50, weight: 246.9 },
      '24"': { cToE: 15.00, weight: 370.4 },
    }
  },
  'No. 20 (Tee)': {
    sizes: {
      '3/4"': { cToE: 2.25, weight: 0.8 },
      '1"': { cToE: 2.25, weight: 0.9 },
      '1-1/4"': { cToE: 2.75, weight: 1.5 },
      '1-1/2"': { cToE: 2.75, weight: 1.7 },
      '2"': { cToE: 3.25, weight: 2.8 },
      '2-1/2"': { cToE: 3.75, weight: 4.8 },
      '3"': { cToE: 4.25, weight: 6.4 },
      '3-1/2"': { cToE: 4.50, weight: 7.9 },
      '4"': { cToE: 5.00, weight: 11.3 },
      '5"': { cToE: 5.50, weight: 17.8 },
      '6"': { cToE: 6.50, weight: 25.7 },
      '8"': { cToE: 7.75, weight: 49.5 },
      '10"': { cToE: 9.00, weight: 72.4 },
      '12"': { cToE: 10.00, weight: 107.2 },
      '14"': { cToE: 11.00, weight: 150.0 },
      '16"': { cToE: 12.00, weight: 188.0 },
      '18"': { cToE: 15.50, weight: 200.0 },
      '20"': { cToE: 17.25, weight: 339.0 },
      '24"': { cToE: 20.00, weight: 592.0 },
    }
  },
  'No. 50 (Concentric Reducer)': {
    sizes: {
      '2" x 1-1/2"': { length: 2.50, weight: 1.4 },
      '2" x 1-1/4"': { length: 2.50, weight: 1.3 },
      '2" x 1"': { length: 2.50, weight: 1.2 },
      '2-1/2" x 2"': { length: 2.50, weight: 2.0 },
      '2-1/2" x 1-1/2"': { length: 2.50, weight: 1.9 },
      '2-1/2" x 1-1/4"': { length: 2.50, weight: 1.8 },
      '3" x 2-1/2"': { length: 2.50, weight: 2.9 },
      '3" x 2"': { length: 2.50, weight: 2.8 },
      '3" x 1-1/2"': { length: 2.50, weight: 2.6 },
      '4" x 3"': { length: 3.00, weight: 4.6 },
      '4" x 2-1/2"': { length: 3.00, weight: 4.4 },
      '4" x 2"': { length: 3.00, weight: 4.2 },
      '5" x 4"': { length: 3.50, weight: 7.7 },
      '5" x 3"': { length: 3.50, weight: 7.4 },
      '5" x 2-1/2"': { length: 3.50, weight: 7.1 },
      '6" x 5"': { length: 3.50, weight: 12.5 },
      '6" x 4"': { length: 3.50, weight: 12.0 },
      '6" x 3"': { length: 3.50, weight: 11.5 },
      '8" x 6"': { length: 4.00, weight: 22.5 },
      '8" x 5"': { length: 4.00, weight: 21.8 },
      '8" x 4"': { length: 4.00, weight: 21.0 },
      '10" x 8"': { length: 5.00, weight: 40.0 },
      '10" x 6"': { length: 5.00, weight: 38.5 },
      '10" x 5"': { length: 5.00, weight: 37.0 },
      '12" x 10"': { length: 5.50, weight: 62.0 },
      '12" x 8"': { length: 5.50, weight: 60.0 },
      '12" x 6"': { length: 5.50, weight: 58.0 },
      '14" x 12"': { length: 6.00, weight: 95.0 },
      '14" x 10"': { length: 6.00, weight: 92.0 },
      '14" x 8"': { length: 6.00, weight: 89.0 },
      '16" x 14"': { length: 6.50, weight: 135.0 },
      '16" x 12"': { length: 6.50, weight: 130.0 },
      '16" x 10"': { length: 6.50, weight: 125.0 },
      '18" x 16"': { length: 7.00, weight: 185.0 },
      '18" x 14"': { length: 7.00, weight: 180.0 },
      '18" x 12"': { length: 7.00, weight: 175.0 },
      '20" x 18"': { length: 7.50, weight: 250.0 },
      '20" x 16"': { length: 7.50, weight: 242.0 },
      '20" x 14"': { length: 7.50, weight: 235.0 },
      '24" x 20"': { length: 9.00, weight: 420.0 },
      '24" x 18"': { length: 9.00, weight: 410.0 },
      '24" x 16"': { length: 9.00, weight: 395.0 },
    }
  },
};

// Malleable fitting data - ASME B16.3 + ASME B1.20.1 NPT Thread Engagement
// All dimensions in inches
const malleableFittingsClass150 = {
  '90° Elbow': {
    '1/2"': { centerToEnd: 1.12, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { centerToEnd: 1.31, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { centerToEnd: 1.50, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { centerToEnd: 1.75, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { centerToEnd: 1.94, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { centerToEnd: 2.25, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { centerToEnd: 2.70, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { centerToEnd: 3.08, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
    '4"': { centerToEnd: 3.79, handTight: 0.8210, wrenchMakeup: 0.2500, totalEngagement: 1.0710, handTightTurns: 6.5 },
  },
  '45° Elbow': {
    '1/2"': { centerToEnd: 0.88, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { centerToEnd: 0.98, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { centerToEnd: 1.12, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { centerToEnd: 1.29, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { centerToEnd: 1.43, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { centerToEnd: 1.68, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { centerToEnd: 1.95, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { centerToEnd: 2.17, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
    '4"': { centerToEnd: 2.61, handTight: 0.8210, wrenchMakeup: 0.2500, totalEngagement: 1.0710, handTightTurns: 6.5 },
  },
  'Tee': {
    '1/2"': { centerToEnd: 1.12, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { centerToEnd: 1.31, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { centerToEnd: 1.50, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { centerToEnd: 1.75, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { centerToEnd: 1.94, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { centerToEnd: 2.25, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { centerToEnd: 2.70, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { centerToEnd: 3.08, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
    '4"': { centerToEnd: 3.79, handTight: 0.8210, wrenchMakeup: 0.2500, totalEngagement: 1.0710, handTightTurns: 6.5 },
  },
  'Coupling': {
    '1/2"': { length: 1.34, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { length: 1.52, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { length: 1.67, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { length: 1.93, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { length: 2.15, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { length: 2.53, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { length: 2.88, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { length: 3.18, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
    '4"': { length: 3.69, handTight: 0.8210, wrenchMakeup: 0.2500, totalEngagement: 1.0710, handTightTurns: 6.5 },
  },
};

const malleableFittingsClass300 = {
  '90° Elbow': {
    '1/4"': { centerToEnd: 0.94, handTight: 0.2610, wrenchMakeup: 0.1405, totalEngagement: 0.4015, handTightTurns: 4.3 },
    '3/8"': { centerToEnd: 1.06, handTight: 0.2780, wrenchMakeup: 0.1405, totalEngagement: 0.4185, handTightTurns: 4.4 },
    '1/2"': { centerToEnd: 1.25, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { centerToEnd: 1.44, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { centerToEnd: 1.63, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { centerToEnd: 1.94, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { centerToEnd: 2.13, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { centerToEnd: 2.50, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { centerToEnd: 2.94, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { centerToEnd: 3.38, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
  },
  '45° Elbow': {
    '1/4"': { centerToEnd: 0.81, handTight: 0.2610, wrenchMakeup: 0.1405, totalEngagement: 0.4015, handTightTurns: 4.3 },
    '3/8"': { centerToEnd: 0.88, handTight: 0.2780, wrenchMakeup: 0.1405, totalEngagement: 0.4185, handTightTurns: 4.4 },
    '1/2"': { centerToEnd: 1.00, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { centerToEnd: 1.13, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { centerToEnd: 1.31, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { centerToEnd: 1.50, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { centerToEnd: 1.69, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { centerToEnd: 2.00, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { centerToEnd: 2.25, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { centerToEnd: 2.50, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
  },
  'Tee': {
    '1/4"': { centerToEnd: 0.94, handTight: 0.2610, wrenchMakeup: 0.1405, totalEngagement: 0.4015, handTightTurns: 4.3 },
    '3/8"': { centerToEnd: 1.06, handTight: 0.2780, wrenchMakeup: 0.1405, totalEngagement: 0.4185, handTightTurns: 4.4 },
    '1/2"': { centerToEnd: 1.25, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { centerToEnd: 1.44, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { centerToEnd: 1.63, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { centerToEnd: 1.94, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { centerToEnd: 2.13, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { centerToEnd: 2.50, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { centerToEnd: 2.94, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { centerToEnd: 3.38, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
  },
  'Coupling': {
    '1/4"': { length: 1.37, handTight: 0.2610, wrenchMakeup: 0.1405, totalEngagement: 0.4015, handTightTurns: 4.3 },
    '3/8"': { length: 1.62, handTight: 0.2780, wrenchMakeup: 0.1405, totalEngagement: 0.4185, handTightTurns: 4.4 },
    '1/2"': { length: 1.87, handTight: 0.3200, wrenchMakeup: 0.1615, totalEngagement: 0.4815, handTightTurns: 4.5 },
    '3/4"': { length: 2.12, handTight: 0.3390, wrenchMakeup: 0.1615, totalEngagement: 0.5005, handTightTurns: 4.5 },
    '1"': { length: 2.37, handTight: 0.4000, wrenchMakeup: 0.1615, totalEngagement: 0.5615, handTightTurns: 4.6 },
    '1-1/4"': { length: 2.87, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '1-1/2"': { length: 2.87, handTight: 0.4200, wrenchMakeup: 0.1725, totalEngagement: 0.5925, handTightTurns: 4.7 },
    '2"': { length: 3.62, handTight: 0.4360, wrenchMakeup: 0.1825, totalEngagement: 0.6185, handTightTurns: 4.8 },
    '2-1/2"': { length: 4.12, handTight: 0.6820, wrenchMakeup: 0.2000, totalEngagement: 0.8820, handTightTurns: 5.2 },
    '3"': { length: 4.12, handTight: 0.7660, wrenchMakeup: 0.2000, totalEngagement: 0.9660, handTightTurns: 6.1 },
  },
};

// Victaulic Coupling Bolt Data - Official from catalogs
// Style 07 (Zero-Flex Rigid) and Style 77 (Flexible) use DIFFERENT bolt sizes
// 2H Hex Nuts: Wrench size = (1.5 × bolt diameter) + 1/8"

const victaulicStyle07Bolts = {
  '1"': { boltSize: '3/8"', wrenchSize: '11/16"' },
  '1-1/4"': { boltSize: '3/8"', wrenchSize: '11/16"' },
  '1-1/2"': { boltSize: '3/8"', wrenchSize: '11/16"' },
  '2"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '2-1/2"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '3"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '4"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '5"': { boltSize: '5/8"', wrenchSize: '1-1/16"' },
  '6"': { boltSize: '5/8"', wrenchSize: '1-1/16"' },
  '8"': { boltSize: '3/4"', wrenchSize: '1-1/4"' },
  '10"': { boltSize: '7/8"', wrenchSize: '1-7/16"' },
  '12"': { boltSize: '7/8"', wrenchSize: '1-7/16"' },
};

const victaulicStyle77Bolts = {
  '3/4"': { boltSize: '3/8"', wrenchSize: '11/16"' },
  '1"': { boltSize: '3/8"', wrenchSize: '11/16"' },
  '1-1/4"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '1-1/2"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '2"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '2-1/2"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '3"': { boltSize: '1/2"', wrenchSize: '7/8"' },
  '3-1/2"': { boltSize: '5/8"', wrenchSize: '1-1/16"' },
  '4"': { boltSize: '5/8"', wrenchSize: '1-1/16"' },
  '5"': { boltSize: '3/4"', wrenchSize: '1-1/4"' },
  '6"': { boltSize: '3/4"', wrenchSize: '1-1/4"' },
  '8"': { boltSize: '7/8"', wrenchSize: '1-7/16"' },
  '10"': { boltSize: '1"', wrenchSize: '1-5/8"' },
  '12"': { boltSize: '1"', wrenchSize: '1-5/8"' },
  '14"': { boltSize: '1"', wrenchSize: '1-5/8"' },
  '16"': { boltSize: '1"', wrenchSize: '1-5/8"' },
  '18"': { boltSize: '1-1/8"', wrenchSize: '1-13/16"' },
  '20"': { boltSize: '1-1/8"', wrenchSize: '1-13/16"' },
  '22"': { boltSize: '1-1/8"', wrenchSize: '1-13/16"' },
  '24"': { boltSize: '1-1/8"', wrenchSize: '1-13/16"' },
};

// HDPE Fusion calculator
const calculateFusion = (dr, ips) => {
  // DR = OD / Wall Thickness
  // Wall thickness = OD / DR
  const wallThickness = ips / dr;
  
  const heatTime = wallThickness * 4.5; // 4.5 min per inch
  const fusionTime = wallThickness * 11; // 11 min per inch
  
  return {
    wallThickness: wallThickness.toFixed(3),
    heatTime: heatTime.toFixed(2),
    fusionTime: fusionTime.toFixed(2),
  };
};

const calculatePressure = (pistonArea, wallThickness, pipeDiameter) => {
  // Force = Pressure × Area
  // We want interfacial pressure of 75 psi (optimal)
  // Interfacial area ≈ π × diameter × wall thickness
  const interfacialArea = Math.PI * pipeDiameter * wallThickness;
  
  // Force needed = 75 psi × interfacial area
  const forceNeeded = 75 * interfacialArea;
  
  // Machine pressure = Force / Piston area
  const machinePressure = forceNeeded / pistonArea;
  
  return {
    minPressure: (60 * interfacialArea / pistonArea).toFixed(0),
    optimalPressure: machinePressure.toFixed(0),
    maxPressure: (90 * interfacialArea / pistonArea).toFixed(0),
  };
};

export default function PipefitterApp() {
  const [activeTab, setActiveTab] = useState('victaulic');
  
  // Unit preferences
  const [victaulicUnit, setVictaulicUnit] = useState('fractional');
  const [malleableUnit, setMalleableUnit] = useState('fractional');
  
  // Victaulic state
  const [selectedFitting, setSelectedFitting] = useState('No. 10 (90° Elbow)');
  const [couplingStyle, setCouplingStyle] = useState('77');
  
  // Select the appropriate coupling bolt dataset
  const victaulicCouplingBolts = couplingStyle === '07' ? victaulicStyle07Bolts : victaulicStyle77Bolts;
  
  // Malleable state
  const [selectedMalleableFitting, setSelectedMalleableFitting] = useState('90° Elbow');
  const [malleableClass, setMalleableClass] = useState('150');
  
  // Select the appropriate malleable fittings dataset
  const malleableFittings = malleableClass === '150' ? malleableFittingsClass150 : malleableFittingsClass300;
  
  // Cut length calculator state
  const [cutCalcSize, setCutCalcSize] = useState('1"');
  const [cutCalcCtoC, setCutCalcCtoC] = useState('');
  const [cutCalcFitting1, setCutCalcFitting1] = useState('90° Elbow');
  const [cutCalcFitting2, setCutCalcFitting2] = useState('90° Elbow');
  const [cutLength, setCutLength] = useState(null);
  
  // HDPE state
  const [dr, setDr] = useState('');
  const [ips, setIps] = useState('');
  const [pistonArea, setPistonArea] = useState('');
  const [fusionResults, setFusionResults] = useState(null);
  const [pressureResults, setPressureResults] = useState(null);

  // Calculator state
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcPrevValue, setCalcPrevValue] = useState(null);
  const [calcOperation, setCalcOperation] = useState(null);
  const [calcNewNumber, setCalcNewNumber] = useState(true);
  const [calcUseFractions, setCalcUseFractions] = useState(false);
  const [offsetRise, setOffsetRise] = useState('');
  const [offsetResult, setOffsetResult] = useState(null);

  const handleFusionCalculate = () => {
    if (dr && ips) {
      const results = calculateFusion(parseFloat(dr), parseFloat(ips));
      setFusionResults(results);
    }
  };

  const handleCutLengthCalculate = () => {
    if (cutCalcCtoC && cutCalcSize) {
      const centerToCenter = parseFloat(cutCalcCtoC);
      
      // Get fitting data for the selected size and fittings
      const fitting1Data = malleableFittings[cutCalcFitting1][cutCalcSize];
      const fitting2Data = malleableFittings[cutCalcFitting2][cutCalcSize];
      
      if (fitting1Data && fitting2Data) {
        // Calculate takeoffs for each fitting
        const dimension1 = fitting1Data.centerToEnd || fitting1Data.length;
        const takeoff1 = dimension1 - fitting1Data.totalEngagement;
        
        const dimension2 = fitting2Data.centerToEnd || fitting2Data.length;
        const takeoff2 = dimension2 - fitting2Data.totalEngagement;
        
        // Cut length = C-to-C minus both takeoffs
        const calculatedCutLength = centerToCenter - takeoff1 - takeoff2;
        
        setCutLength({
          cutLength: calculatedCutLength.toFixed(3),
          takeoff1: takeoff1.toFixed(3),
          takeoff2: takeoff2.toFixed(3),
          fitting1: cutCalcFitting1,
          fitting2: cutCalcFitting2
        });
      }
    }
  };

  // Calculator functions
  const formatCalcDisplay = (value) => {
    if (!calcUseFractions) {
      return value;
    }
    
    // Convert to fractional display (nearest 1/16th)
    const numValue = parseFloat(value);
    const inches = Math.floor(numValue);
    const remainder = numValue - inches;
    const sixteenths = Math.round(remainder * 16);
    
    if (sixteenths === 0) {
      return inches === 0 ? '0' : `${inches}`;
    }
    
    if (sixteenths === 16) {
      return `${inches + 1}`;
    }
    
    // Reduce fraction
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const divisor = gcd(sixteenths, 16);
    const numerator = sixteenths / divisor;
    const denominator = 16 / divisor;
    
    const fractionPart = `${numerator}/${denominator}`;
    
    if (inches === 0) {
      return fractionPart;
    }
    
    return `${inches} ${fractionPart}`;
  };

  const handleCalcNumber = (num) => {
    setCalcUseFractions(false); // Switched to decimal mode
    if (calcNewNumber) {
      setCalcDisplay(num);
      setCalcNewNumber(false);
    } else {
      setCalcDisplay(calcDisplay === '0' ? num : calcDisplay + num);
    }
  };

  const handleCalcFraction = (fraction) => {
    setCalcUseFractions(true); // Using fractions
    const currentValue = parseFloat(calcDisplay) || 0;
    const newValue = currentValue + fraction;
    setCalcDisplay(newValue.toString());
    setCalcNewNumber(false);
  };

  const handleCalcOperation = (op) => {
    const current = parseFloat(calcDisplay);
    if (calcPrevValue !== null && calcOperation && !calcNewNumber) {
      handleCalcEquals();
    } else {
      setCalcPrevValue(current);
    }
    setCalcOperation(op);
    setCalcNewNumber(true);
  };

  const handleCalcEquals = () => {
    const current = parseFloat(calcDisplay);
    const prev = calcPrevValue;
    
    if (prev === null || calcOperation === null) return;
    
    let result;
    switch (calcOperation) {
      case '+':
        result = prev + current;
        break;
      case '-':
        result = prev - current;
        break;
      case '×':
        result = prev * current;
        break;
      case '÷':
        result = current !== 0 ? prev / current : 0;
        break;
      default:
        return;
    }
    
    setCalcDisplay(result.toString());
    setCalcPrevValue(null);
    setCalcOperation(null);
    setCalcNewNumber(true);
  };

  const handleCalcClear = () => {
    setCalcDisplay('0');
    setCalcPrevValue(null);
    setCalcOperation(null);
    setCalcNewNumber(true);
    setCalcUseFractions(false);
  };

  const handleCalcDecimal = () => {
    setCalcUseFractions(false); // Switched to decimal mode
    if (calcNewNumber) {
      setCalcDisplay('0.');
      setCalcNewNumber(false);
    } else if (!calcDisplay.includes('.')) {
      setCalcDisplay(calcDisplay + '.');
    }
  };

  const calculate45Offset = () => {
    if (offsetRise) {
      const rise = parseFloat(offsetRise);
      // For 45° offset: run = rise, travel = rise × √2
      const run = rise;
      const travel = rise * Math.sqrt(2);
      setOffsetResult({
        rise: rise.toFixed(3),
        run: run.toFixed(3),
        travel: travel.toFixed(3)
      });
    }
  };

  const handlePressureCalculate = () => {
    if (pistonArea && fusionResults) {
      const results = calculatePressure(
        parseFloat(pistonArea),
        parseFloat(fusionResults.wallThickness),
        parseFloat(ips)
      );
      setPressureResults(results);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white p-4 shadow-lg">
        <h1 className="text-2xl font-bold tracking-tight">Pipefitter Pro</h1>
        <p className="text-orange-100 text-sm mt-1">Your quick reference guide to becoming an excellence award winning pipefitter</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-slate-800 border-b border-slate-700 overflow-x-auto">
        <button
          onClick={() => setActiveTab('victaulic')}
          className={`flex-1 min-w-fit px-4 py-3 font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'victaulic'
              ? 'bg-slate-900 text-orange-400 border-b-2 border-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-750'
          }`}
        >
          <Wrench size={18} />
          <span className="text-sm">Victaulic</span>
        </button>
        <button
          onClick={() => setActiveTab('threaded')}
          className={`flex-1 min-w-fit px-4 py-3 font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'threaded'
              ? 'bg-slate-900 text-orange-400 border-b-2 border-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-750'
          }`}
        >
          <Calculator size={18} />
          <span className="text-sm">Threaded</span>
        </button>
        <button
          onClick={() => setActiveTab('hdpe')}
          className={`flex-1 min-w-fit px-4 py-3 font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'hdpe'
              ? 'bg-slate-900 text-orange-400 border-b-2 border-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-750'
          }`}
        >
          <Flame size={18} />
          <span className="text-sm">HDPE Fusing</span>
        </button>
        <button
          onClick={() => setActiveTab('calculator')}
          className={`flex-1 min-w-fit px-4 py-3 font-semibold transition-all flex items-center justify-center gap-2 ${
            activeTab === 'calculator'
              ? 'bg-slate-900 text-orange-400 border-b-2 border-orange-400'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-750'
          }`}
        >
          <Calculator size={18} />
          <span className="text-sm">Calculator</span>
        </button>
      </div>

      {/* Content */}
      <div className="p-4 pb-20">
        {/* Victaulic Tab */}
        {activeTab === 'victaulic' && (
          <div className="space-y-4">
            {/* Unit Selector */}
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 shadow-lg">
              <label className="block text-slate-300 font-semibold mb-2">Units</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setVictaulicUnit('fractional')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    victaulicUnit === 'fractional'
                      ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Fractional
                </button>
                <button
                  onClick={() => setVictaulicUnit('decimal')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    victaulicUnit === 'decimal'
                      ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Decimal
                </button>
                <button
                  onClick={() => setVictaulicUnit('metric')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    victaulicUnit === 'metric'
                      ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Metric
                </button>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 shadow-lg">
              <label className="block text-slate-300 font-semibold mb-2">Select Fitting Type</label>
              <select
                value={selectedFitting}
                onChange={(e) => setSelectedFitting(e.target.value)}
                className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {Object.keys(victaulicData).map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3">
                <h3 className="text-white font-bold">Dimensions & Takeoffs</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-750 border-b border-slate-700">
                      <th className="px-4 py-3 text-left text-slate-300 font-semibold">Size</th>
                      <th className="px-4 py-3 text-left text-slate-300 font-semibold">
                        {selectedFitting.includes('Reducer') ? 'Length' : 'Center-to-End'}
                      </th>
                      <th className="px-4 py-3 text-left text-slate-300 font-semibold">Weight (lb)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(victaulicData[selectedFitting].sizes).map(([size, dims], idx) => {
                      const dimension = dims.length || dims.cToE;
                      return (
                        <tr 
                          key={size} 
                          className={`border-b border-slate-700 ${idx % 2 === 0 ? 'bg-slate-800' : 'bg-slate-750'} hover:bg-slate-700 transition-colors`}
                        >
                          <td className="px-4 py-3 text-orange-400 font-semibold">{size}</td>
                          <td className="px-4 py-3 text-slate-200">{formatDimension(dimension, victaulicUnit)}</td>
                          <td className="px-4 py-3 text-slate-200">{dims.weight} lb</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Coupling Bolt & Wrench Size Table */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3 flex items-center justify-between">
                <h3 className="text-white font-bold">Coupling Hardware</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCouplingStyle('07')}
                    className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                      couplingStyle === '07'
                        ? 'bg-white text-orange-600'
                        : 'bg-orange-700 text-white hover:bg-orange-600'
                    }`}
                  >
                    Style 07
                  </button>
                  <button
                    onClick={() => setCouplingStyle('77')}
                    className={`px-3 py-1 rounded text-sm font-semibold transition-all ${
                      couplingStyle === '77'
                        ? 'bg-white text-orange-600'
                        : 'bg-orange-700 text-white hover:bg-orange-600'
                    }`}
                  >
                    Style 77
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-750 border-b border-slate-700">
                      <th className="px-4 py-3 text-left text-slate-300 font-semibold">Pipe Size (NPS)</th>
                      <th className="px-4 py-3 text-left text-slate-300 font-semibold">Bolt Size</th>
                      <th className="px-4 py-3 text-left text-slate-300 font-semibold">Wrench/Socket</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(victaulicCouplingBolts).map(([size, data], idx) => (
                      <tr 
                        key={size}
                        className={`border-b border-slate-700 ${idx % 2 === 0 ? 'bg-slate-800' : 'bg-slate-750'} hover:bg-slate-700 transition-colors`}
                      >
                        <td className="px-4 py-3 text-orange-400 font-semibold">{size}</td>
                        <td className="px-4 py-3 text-slate-200">{data.boltSize}</td>
                        <td className="px-4 py-3 text-green-400 font-semibold">{data.wrenchSize}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-slate-800 p-3 border-t border-slate-700">
                <p className="text-slate-400 text-xs mb-1">
                  <span className="font-semibold text-slate-300">Style 07:</span> Zero-Flex Rigid Coupling (1"–12")
                </p>
                <p className="text-slate-400 text-xs mb-1">
                  <span className="font-semibold text-slate-300">Style 77:</span> Standard Flexible Coupling (3/4"–24")
                </p>
                <p className="text-slate-400 text-xs">
                  <span className="font-semibold text-slate-300">Note:</span> Uses 2H Heavy Hex Nuts. Wrench size = (1.5 × Bolt Ø) + 1/8"
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Threaded Tab */}
        {activeTab === 'threaded' && (
          <div className="space-y-4">
            {/* Unit Selector */}
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 shadow-lg">
              <label className="block text-slate-300 font-semibold mb-2">Units</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setMalleableUnit('fractional')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    malleableUnit === 'fractional'
                      ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Fractional
                </button>
                <button
                  onClick={() => setMalleableUnit('decimal')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    malleableUnit === 'decimal'
                      ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Decimal
                </button>
                <button
                  onClick={() => setMalleableUnit('metric')}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all ${
                    malleableUnit === 'metric'
                      ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Metric
                </button>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 shadow-lg space-y-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-2">Pressure Class</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setMalleableClass('150')}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                      malleableClass === '150'
                        ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    Class 150
                  </button>
                  <button
                    onClick={() => setMalleableClass('300')}
                    className={`py-3 px-4 rounded-lg font-semibold transition-all ${
                      malleableClass === '300'
                        ? 'bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                    }`}
                  >
                    Class 300
                  </button>
                </div>
              </div>
              
              <div>
                <label className="block text-slate-300 font-semibold mb-2">Select Fitting Type</label>
                <select
                  value={selectedMalleableFitting}
                  onChange={(e) => setSelectedMalleableFitting(e.target.value)}
                  className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {Object.keys(malleableFittings).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3">
                <h3 className="text-white font-bold">Malleable Threaded Fittings (ASME B16.3 - Class {malleableClass})</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-750 border-b border-slate-700">
                      <th className="px-3 py-3 text-left text-slate-300 font-semibold">Size</th>
                      <th className="px-3 py-3 text-left text-slate-300 font-semibold">{selectedMalleableFitting === 'Coupling' ? 'Length' : 'C-to-E'}</th>
                      <th className="px-3 py-3 text-left text-slate-300 font-semibold">Hand Tight</th>
                      <th className="px-3 py-3 text-left text-slate-300 font-semibold">+Wrench</th>
                      <th className="px-3 py-3 text-left text-slate-300 font-semibold">Takeoff</th>
                      <th className="px-3 py-3 text-left text-slate-300 font-semibold">Turns</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(malleableFittings[selectedMalleableFitting]).map(([size, data], idx) => {
                      const dimension = data.centerToEnd || data.length;
                      const takeoff = dimension - data.totalEngagement;
                      return (
                        <tr 
                          key={size}
                          className={`border-b border-slate-700 ${idx % 2 === 0 ? 'bg-slate-800' : 'bg-slate-750'} hover:bg-slate-700 transition-colors`}
                        >
                          <td className="px-3 py-3 text-orange-400 font-semibold">{size}</td>
                          <td className="px-3 py-3 text-slate-200">{formatDimension(dimension, malleableUnit)}</td>
                          <td className="px-3 py-3 text-slate-200">{formatDimension(data.handTight, malleableUnit)}</td>
                          <td className="px-3 py-3 text-slate-200">{formatDimension(data.wrenchMakeup, malleableUnit)}</td>
                          <td className="px-3 py-3 text-green-400 font-semibold">{formatDimension(takeoff, malleableUnit)}</td>
                          <td className="px-3 py-3 text-slate-200">{data.handTightTurns}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs mb-2">
                <span className="font-semibold text-slate-300">Takeoff Calculation:</span> {selectedMalleableFitting === 'Coupling' ? 'Length' : 'Center-to-End'} minus Total Thread Engagement (Hand Tight + Wrench Makeup)
              </p>
              <p className="text-slate-400 text-xs mb-2">
                <span className="font-semibold text-slate-300">Hand Tight:</span> L1 engagement per ASME B1.20.1 (threads engage by hand)
              </p>
              <p className="text-slate-400 text-xs">
                <span className="font-semibold text-slate-300">Wrench Makeup:</span> Additional engagement with wrench to achieve proper seal
              </p>
            </div>

            {/* Cut Length Calculator */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3">
                <h3 className="text-white font-bold">Cut Length Calculator</h3>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Pipe Size</label>
                  <select
                    value={cutCalcSize}
                    onChange={(e) => setCutCalcSize(e.target.value)}
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    {Object.keys(malleableFittings['90° Elbow']).map(size => (
                      <option key={size} value={size}>{size}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Center-to-Center Measurement</label>
                  <input
                    type="number"
                    step="0.125"
                    value={cutCalcCtoC}
                    onChange={(e) => setCutCalcCtoC(e.target.value)}
                    placeholder="e.g., 24, 36.5"
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-2">First Fitting</label>
                    <select
                      value={cutCalcFitting1}
                      onChange={(e) => setCutCalcFitting1(e.target.value)}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      {Object.keys(malleableFittings).map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-2">Second Fitting</label>
                    <select
                      value={cutCalcFitting2}
                      onChange={(e) => setCutCalcFitting2(e.target.value)}
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    >
                      {Object.keys(malleableFittings).map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleCutLengthCalculate}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-orange-500 hover:to-orange-400 transition-all shadow-lg"
                >
                  Calculate Cut Length
                </button>

                {cutLength && (
                  <div className="bg-slate-750 rounded-lg p-4 border border-slate-600 space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-600">
                      <span className="text-slate-400 text-sm">Center-to-Center:</span>
                      <span className="text-slate-200 font-semibold">{formatDimension(parseFloat(cutCalcCtoC), malleableUnit)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">{cutLength.fitting1} Takeoff:</span>
                      <span className="text-orange-400 font-semibold">- {formatDimension(parseFloat(cutLength.takeoff1), malleableUnit)}</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-slate-600">
                      <span className="text-slate-400 text-sm">{cutLength.fitting2} Takeoff:</span>
                      <span className="text-orange-400 font-semibold">- {formatDimension(parseFloat(cutLength.takeoff2), malleableUnit)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-slate-300 font-bold text-lg">Cut Length:</span>
                      <span className="text-green-400 font-bold text-2xl">{formatDimension(parseFloat(cutLength.cutLength), malleableUnit)}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* HDPE Fusing Tab */}
        {activeTab === 'hdpe' && (
          <div className="space-y-4">
            {/* Fusion Time Calculator */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3">
                <h3 className="text-white font-bold">Fusion Time Calculator</h3>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">IPS (Pipe OD in inches)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={ips}
                    onChange={(e) => setIps(e.target.value)}
                    placeholder="e.g., 4, 6, 8"
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Pipe DR (Dimension Ratio)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={dr}
                    onChange={(e) => setDr(e.target.value)}
                    placeholder="e.g., 11, 13.5, 17"
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <button
                  onClick={handleFusionCalculate}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-orange-500 hover:to-orange-400 transition-all shadow-lg"
                >
                  Calculate Times
                </button>

                {fusionResults && (
                  <div className="bg-slate-750 rounded-lg p-4 border border-slate-600 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Wall Thickness:</span>
                      <span className="text-orange-400 font-bold text-lg">{fusionResults.wallThickness}"</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Heat Time:</span>
                      <span className="text-green-400 font-bold text-lg">{decimalMinToMinSec(parseFloat(fusionResults.heatTime))}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Fusion Time:</span>
                      <span className="text-green-400 font-bold text-lg">{decimalMinToMinSec(parseFloat(fusionResults.fusionTime))}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Pressure Calculator */}
            {fusionResults && (
              <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
                <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3">
                  <h3 className="text-white font-bold">Pressure Calculator</h3>
                </div>
                <div className="p-4 space-y-4">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-2">Piston Area (sq in)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={pistonArea}
                      onChange={(e) => setPistonArea(e.target.value)}
                      placeholder="Machine's effective piston area"
                      className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>

                  <button
                    onClick={handlePressureCalculate}
                    className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-orange-500 hover:to-orange-400 transition-all shadow-lg"
                  >
                    Calculate Pressure
                  </button>

                  {pressureResults && (
                    <div className="bg-slate-750 rounded-lg p-4 border border-slate-600 space-y-2">
                      <div className="text-center mb-2">
                        <p className="text-slate-400 text-sm">Target: 60-90 psi interfacial (75 optimal)</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Min Pressure:</span>
                        <span className="text-yellow-400 font-bold text-lg">{pressureResults.minPressure} psi</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Optimal Pressure:</span>
                        <span className="text-green-400 font-bold text-lg">{pressureResults.optimalPressure} psi</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-400">Max Pressure:</span>
                        <span className="text-red-400 font-bold text-lg">{pressureResults.maxPressure} psi</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
              <p className="text-slate-400 text-xs">
                <span className="font-semibold text-slate-300">Formula:</span> Heat = 4.5 min/inch wall, 
                Fusion = 11 min/inch wall. Pressure calculated for 75 psi interfacial.
              </p>
            </div>
          </div>
        )}

        {/* Calculator Tab */}
        {activeTab === 'calculator' && (
          <div className="space-y-4">
            {/* Digital Calculator */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3">
                <h3 className="text-white font-bold">Calculator</h3>
              </div>
              <div className="p-4 space-y-3">
                {/* Display */}
                <div className="bg-slate-900 rounded-lg p-4 border-2 border-slate-600">
                  <div className="text-right text-green-400 text-3xl font-mono font-bold">
                    {formatCalcDisplay(calcDisplay)}
                  </div>
                  {calcOperation && calcPrevValue !== null && (
                    <div className="text-right text-slate-500 text-sm font-mono mt-1">
                      {formatCalcDisplay(calcPrevValue.toString())} {calcOperation}
                    </div>
                  )}
                </div>

                {/* Fraction Buttons */}
                <div className="bg-slate-750 rounded-lg p-3 border border-slate-600">
                  <p className="text-slate-400 text-xs mb-2 font-semibold">Quick Fractions (inches)</p>
                  <div className="grid grid-cols-5 gap-2">
                    <button onClick={() => handleCalcFraction(1/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">1/16</button>
                    <button onClick={() => handleCalcFraction(1/8)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">1/8</button>
                    <button onClick={() => handleCalcFraction(3/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">3/16</button>
                    <button onClick={() => handleCalcFraction(1/4)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">1/4</button>
                    <button onClick={() => handleCalcFraction(5/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">5/16</button>
                    
                    <button onClick={() => handleCalcFraction(3/8)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">3/8</button>
                    <button onClick={() => handleCalcFraction(7/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">7/16</button>
                    <button onClick={() => handleCalcFraction(1/2)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">1/2</button>
                    <button onClick={() => handleCalcFraction(9/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">9/16</button>
                    <button onClick={() => handleCalcFraction(5/8)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">5/8</button>
                    
                    <button onClick={() => handleCalcFraction(11/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">11/16</button>
                    <button onClick={() => handleCalcFraction(3/4)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">3/4</button>
                    <button onClick={() => handleCalcFraction(13/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">13/16</button>
                    <button onClick={() => handleCalcFraction(7/8)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">7/8</button>
                    <button onClick={() => handleCalcFraction(15/16)} className="bg-slate-700 hover:bg-slate-600 text-orange-400 font-semibold py-2 rounded transition-all">15/16</button>
                  </div>
                </div>

                {/* Number Pad */}
                <div className="grid grid-cols-4 gap-2">
                  <button onClick={() => handleCalcNumber('7')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">7</button>
                  <button onClick={() => handleCalcNumber('8')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">8</button>
                  <button onClick={() => handleCalcNumber('9')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">9</button>
                  <button onClick={() => handleCalcOperation('÷')} className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-xl py-4 rounded transition-all">÷</button>
                  
                  <button onClick={() => handleCalcNumber('4')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">4</button>
                  <button onClick={() => handleCalcNumber('5')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">5</button>
                  <button onClick={() => handleCalcNumber('6')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">6</button>
                  <button onClick={() => handleCalcOperation('×')} className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-xl py-4 rounded transition-all">×</button>
                  
                  <button onClick={() => handleCalcNumber('1')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">1</button>
                  <button onClick={() => handleCalcNumber('2')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">2</button>
                  <button onClick={() => handleCalcNumber('3')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">3</button>
                  <button onClick={() => handleCalcOperation('-')} className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-xl py-4 rounded transition-all">-</button>
                  
                  <button onClick={() => handleCalcNumber('0')} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">0</button>
                  <button onClick={handleCalcDecimal} className="bg-slate-700 hover:bg-slate-600 text-white font-bold text-xl py-4 rounded transition-all">.</button>
                  <button onClick={handleCalcEquals} className="bg-green-600 hover:bg-green-500 text-white font-bold text-xl py-4 rounded transition-all">=</button>
                  <button onClick={() => handleCalcOperation('+')} className="bg-orange-600 hover:bg-orange-500 text-white font-bold text-xl py-4 rounded transition-all">+</button>
                </div>

                <button onClick={handleCalcClear} className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded transition-all">Clear</button>
              </div>
            </div>

            {/* 45° Offset Calculator */}
            <div className="bg-slate-800 rounded-lg border border-slate-700 shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-4 py-3">
                <h3 className="text-white font-bold">45° Offset Calculator</h3>
              </div>
              <div className="p-4 space-y-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-2">Rise (inches)</label>
                  <input
                    type="number"
                    step="0.125"
                    value={offsetRise}
                    onChange={(e) => setOffsetRise(e.target.value)}
                    placeholder="e.g., 12, 18, 24"
                    className="w-full bg-slate-700 text-white border border-slate-600 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                <button
                  onClick={calculate45Offset}
                  className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold py-3 rounded-lg hover:from-orange-500 hover:to-orange-400 transition-all shadow-lg"
                >
                  Calculate 45° Offset
                </button>

                {offsetResult && (
                  <div className="bg-slate-750 rounded-lg p-4 border border-slate-600 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Rise:</span>
                      <span className="text-orange-400 font-bold text-lg">{offsetResult.rise}"</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Run:</span>
                      <span className="text-orange-400 font-bold text-lg">{offsetResult.run}"</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">Travel (center-to-center):</span>
                      <span className="text-green-400 font-bold text-xl">{offsetResult.travel}"</span>
                    </div>
                  </div>
                )}

                <div className="bg-slate-750 rounded-lg p-3 border border-slate-600">
                  <p className="text-slate-400 text-xs">
                    <span className="font-semibold text-slate-300">Formula:</span> For 45° offsets, Run = Rise, Travel = Rise × √2 (1.414)
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

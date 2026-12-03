/* BU-1 tax engine. Canada 2026, employee pay, Alberta.
   Plain functions, no DOM, so it runs in Node for tests.
   Sources: CRA 2026 rates and brackets, alberta.ca personal income tax, 2026 payroll rates (CPP, CPP2, EI).
   It is an estimate: one job, no other income, only the basic credits. */
(function (root) {
  'use strict';
  const Y = {
    year: 2026,
    cpp: { exempt: 3500, ympe: 74600, rate: 0.0595, baseRate: 0.0495 },
    cpp2: { yampe: 85000, rate: 0.04 },
    ei: { mie: 68900, rate: 0.0163 },
    fed: {
      brackets: [[58523, 0.14], [117045, 0.205], [181440, 0.26], [258482, 0.29], [Infinity, 0.33]],
      credit: 0.14, bpaMax: 16452, bpaMin: 14829, cea: 1501
    },
    ab: {
      brackets: [[61200, 0.08], [154259, 0.10], [185111, 0.12], [246813, 0.13], [370220, 0.14], [Infinity, 0.15]],
      credit: 0.08, bpa: 22769
    },
    rrspMax: 33810, tfsa: 7000, fhsa: 8000
  };

  function bracketTax(income, brackets) {
    let tax = 0, low = 0;
    for (const [top, rate] of brackets) {
      if (income <= low) break;
      tax += (Math.min(income, top) - low) * rate;
      low = top;
    }
    return tax;
  }
  function marginal(income, brackets) {
    for (const [top, rate] of brackets) if (income <= top) return rate;
    return brackets[brackets.length - 1][1];
  }
  // Federal basic personal amount shrinks from bpaMax to bpaMin across the 4th bracket.
  function fedBPA(netIncome) {
    const f = Y.fed, lo = f.brackets[2][0], hi = f.brackets[3][0];
    if (netIncome <= lo) return f.bpaMax;
    if (netIncome >= hi) return f.bpaMin;
    return f.bpaMax - (f.bpaMax - f.bpaMin) * (netIncome - lo) / (hi - lo);
  }

  /* gross: yearly employment income. rrsp: yearly RRSP contribution (deducted). */
  function takeHome(gross, rrsp) {
    gross = Math.max(0, +gross || 0);
    rrsp = Math.min(Math.max(0, +rrsp || 0), gross);
    const pensionable = Math.max(0, Math.min(gross, Y.cpp.ympe) - Y.cpp.exempt);
    const cpp = pensionable * Y.cpp.rate;
    const cppBase = pensionable * Y.cpp.baseRate;          // credit part
    const cppEnh = cpp - cppBase;                           // deduction part
    const cpp2 = Math.max(0, Math.min(gross, Y.cpp2.yampe) - Y.cpp.ympe) * Y.cpp2.rate;
    const ei = Math.min(gross, Y.ei.mie) * Y.ei.rate;

    const taxable = Math.max(0, gross - rrsp - cppEnh - cpp2);
    const fedCredits = (fedBPA(taxable) + Math.min(Y.fed.cea, gross) + cppBase + ei) * Y.fed.credit;
    const fed = Math.max(0, bracketTax(taxable, Y.fed.brackets) - fedCredits);
    const abCredits = (Y.ab.bpa + cppBase + ei) * Y.ab.credit;
    const prov = Math.max(0, bracketTax(taxable, Y.ab.brackets) - abCredits);

    const deductions = cpp + cpp2 + ei + fed + prov;
    const net = gross - rrsp - deductions;
    return {
      gross, rrsp, cpp, cpp2, ei, fed, prov, taxable,
      tax: fed + prov, deductions, net,
      avgRate: gross ? (fed + prov) / gross : 0,
      margRate: marginal(taxable, Y.fed.brackets) + marginal(taxable, Y.ab.brackets)
    };
  }

  function toYearly(amount, period, hours) {
    const a = +amount || 0;
    switch (period) {
      case 'hour': return a * (+hours || 40) * 52;
      case 'biweekly': return a * 26;
      case 'month': return a * 12;
      default: return a;
    }
  }

  root.BU = root.BU || {};
  Object.assign(root.BU, { Y, takeHome, toYearly, bracketTax, fedBPA });
})(typeof window !== 'undefined' ? window : globalThis);
